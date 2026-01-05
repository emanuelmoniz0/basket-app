import { useApp } from "../contexts/AppContext"

export default function ListaJogos() {
  const { jogos, userAtual, marcarPresenca, cancelarPresenca } = useApp()

  return (
    <div>
      <h3>Jogos Agendados</h3>

      {jogos.map(jogo => {
        const presente = jogo.presencas.includes(userAtual.id)

        return (
          <div key={jogo.id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
            <p><strong>{jogo.title}</strong></p>
            <p>{new Date(jogo.start).toLocaleString()}</p>
            <p>Presenças: {jogo.presencas.length}</p>

            <button onClick={() =>
              presente ? cancelarPresenca(jogo.id) : marcarPresenca(jogo.id)
            }>
              {presente ? "Cancelar presença" : "Confirmar presença"}
            </button>
          </div>
        )
      })}
    </div>
  )
}