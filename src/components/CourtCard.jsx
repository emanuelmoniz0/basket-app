export default function CourtCard({ court }) {
  return (
    <div className="court-card">
      <img src={court.image} alt={court.name} />
      <h3>{court.name}</h3>
      <p>{court.city}</p>
      <button>Ver Jogos</button>
    </div>
  );
}
