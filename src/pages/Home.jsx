export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <h1>Organiza Jogos de Basquetebol</h1>
        <p>
          Encontra quadras, agenda jogos e confirma presença de forma simples.
        </p>
      </section>

      <section className="features">
        <div className="card">
          <h3>📍 Localização</h3>
          <p>Visualiza as quadras no Google Maps</p>
        </div>
        <div className="card">
          <h3>🗓️ Agendamentos</h3>
          <p>Marca jogos por data e hora</p>
        </div>
        <div className="card">
          <h3>👥 Presenças</h3>
          <p>Confirma quem vai jogar</p>
        </div>
      </section>
    </div>
  );
}
