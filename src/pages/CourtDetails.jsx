import { useParams } from "react-router-dom";
import { useApp } from "../contexts/AppContext";
import { useState } from "react";
import Calendario from "../components/Calendario";

export default function CourtDetails() {
  const { id } = useParams();
  const { courts, games, user, addGame, togglePresence, deleteGame, users } = useApp();
  const [selection, setSelection] = useState(null);

  const court = courts.find(c => String(c.id) === String(id));
  const courtGames = (games || []).filter(g => String(g.courtid) === String(id));

  if (!court) return <div className="container"><h2>Quadra não encontrada</h2></div>;

  const handleConfirmGame = async () => {
    if (!user) return alert("Inicie sessão para marcar!");
    
    const novoJogo = {
      title: `Jogo de ${user.nome}`,
      courtid: Number(court.id),
      userid: Number(user.id),
      start: selection.fullStart, // Formato ISO: "2026-01-06T10:00:00Z"
      end: selection.fullEnd,
      participants: String(user.id)
    };

    const success = await addGame(novoJogo);
    if (success) {
      setSelection(null);
      alert("Jogo agendado com sucesso!");
    }
  };

  const formatarData = (isoString) => {
    const data = new Date(isoString);
    return data.toLocaleDateString('pt-PT', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long' 
    });
  };

  const getParticipantNames = (participantsData) => {
    const list = String(participantsData || "").split(',').map(i => i.trim()).filter(i => i);
    return list.map(pid => users.find(u => String(u.id) === String(pid))?.nome || "Jogador").join(", ");
  };

  return (
    <div className="container" style={{ paddingBottom: "50px" }}>
      <h1>{court.name}</h1>
      <p style={{ color: "#666" }}>📍 {court.location}</p>
      
      <Calendario courtId={court.id} onSelectSlot={setSelection} />

      {selection && (
        <div className="modal-confirm" style={{ background: '#e0f2fe', padding: '20px', borderRadius: '12px', border: '2px solid #0369a1', margin: '20px 0', textAlign: 'center' }}>
          <h3>Confirmar Marcação?</h3>
          <p>📅 <strong>{selection.date}</strong></p>
          <p>🕒 Das {selection.start} às {selection.end}</p>
          <div style={{ marginTop: '15px' }}>
            <button className="btn-auth-profile" onClick={handleConfirmGame}>Confirmar</button>
            <button className="btn-delete-profile" style={{ marginLeft: '10px' }} onClick={() => setSelection(null)}>Cancelar</button>
          </div>
        </div>
      )}

      <h3 style={{ marginTop: '40px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>📋 Agenda da Quadra</h3>
      
      <div className="games-list">
        {courtGames.length > 0 ? courtGames.sort((a,b) => new Date(a.start) - new Date(b.start)).map(g => {
          const creator = users.find(u => String(u.id) === String(g.userid));
          const pList = String(g.participants || "").split(',').map(i => i.trim()).filter(i => i);
          const isOwner = user && String(g.userid) === String(user.id);
          const isParticipating = user && pList.includes(String(user.id));

          return (
            <div key={g.id} className="game-card" style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px', marginBottom: '15px', background: isOwner ? '#f0f9ff' : 'white' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <h4 style={{ color: '#0369a1', margin: '0 0 5px 0' }}>{g.title}</h4>
                  <p style={{ fontWeight: 'bold', margin: '5px 0' }}>📅 {formatarData(g.start)}</p>
                  <p style={{ margin: '5px 0' }}>🕒 {g.start.split('T')[1].substring(0,5)} - {g.end.split('T')[1].substring(0,5)}</p>
                  <p style={{ fontSize: '0.9rem' }}>👤 <strong>Organizador:</strong> {creator?.nome || "Desconhecido"}</p>
                  <p style={{ fontSize: '0.9rem' }}>👥 <strong>Jogadores:</strong> {getParticipantNames(g.participants)}</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {user && (
                    isOwner ? (
                      <button className="btn-delete-profile" onClick={() => deleteGame(g.id)}>🗑️ Cancelar</button>
                    ) : (
                      <button 
                        className={isParticipating ? "btn-delete-profile" : "btn-auth-profile"} 
                        onClick={() => togglePresence(g.id, user.id)}
                      >
                        {isParticipating ? "🏃 Sair" : "⚽ Jogar"}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          );
        }) : <p>Não existem jogos marcados.</p>}
      </div>
    </div>
  );
}