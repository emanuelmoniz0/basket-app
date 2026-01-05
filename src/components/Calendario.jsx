import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useApp } from "../contexts/AppContext";

export default function Calendario({ courtId, onSelectSlot }) {
  const { games, user, togglePresence } = useApp();

  // 1. Filtrar e formatar os eventos (Importante: usar courtid em minúsculo)
  const eventos = games
    .filter(g => String(g.courtid) === String(courtId))
    .map(g => ({
      id: String(g.id),
      title: g.title || "Jogo Ocupado",
      start: g.start,
      end: g.end,
      backgroundColor: "#1d4ed8", // Azul para horários ocupados
      borderColor: "#1d4ed8",
      textColor: "white"
    }));

  const handleSelect = (info) => {
    const agora = new Date();
    const dataSelecionada = new Date(info.startStr);

    // Validação: Impedir marcações no passado
    if (dataSelecionada < agora) {
      alert("Não é possível marcar jogos em horários que já passaram.");
      info.view.calendar.unselect();
      return;
    }

    // Validação: Impedir sobreposição (Overlap)
    const conflito = games.some(g => {
      if (String(g.courtid) !== String(courtId)) return false;
      
      const gStart = new Date(g.start);
      const gEnd = new Date(g.end);
      const selStart = new Date(info.startStr);
      const selEnd = new Date(info.endStr);

      return selStart < gEnd && selEnd > gStart;
    });

    if (conflito) {
      alert("Este horário já está ocupado por outro jogo.");
      info.view.calendar.unselect();
      return;
    }

    // Enviar dados formatados para o CourtDetails
    onSelectSlot({
      date: info.startStr.split("T")[0],
      start: info.startStr.split("T")[1].substring(0, 5),
      end: info.endStr.split("T")[1].substring(0, 5),
      fullStart: info.startStr,
      fullEnd: info.endStr
    });
  };

  return (
    <div style={{ background: "white", padding: "10px", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}>
      <FullCalendar
        plugins={[timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'timeGridWeek,timeGridDay'
        }}
        selectable={true}
        selectMirror={true}
        unselectAuto={true}
        
        // Bloqueia visualmente a seleção onde já existem eventos
        selectOverlap={false} 
        
        // Datas permitidas (de hoje em diante)
        validRange={{
          start: new Date().toISOString().split("T")[0]
        }}

        select={handleSelect}
        events={eventos}
        height="650px"
        locale="pt"
        allDaySlot={false}
        slotMinTime="08:00:00"
        slotMaxTime="23:59:00"
        
        // Estilo dos eventos
        eventDisplay="block"
        eventClick={(info) => {
          // Opcional: avisar que o horário está ocupado
          alert(`Este jogo é: ${info.event.title}`);
        }}
      />
      <div style={{ marginTop: "10px", fontSize: "0.8rem", color: "#666" }}>
        <span style={{ display: "inline-block", width: "12px", height: "12px", backgroundColor: "#1d4ed8", marginRight: "5px" }}></span>
        Horário Ocupado (Não selecionável)
      </div>
    </div>
  );
}