import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../contexts/AppContext";

export default function Courts() {
  // Puxamos 'courts' e 'loading' do AppContext
  const { courts, loading } = useApp(); 
  
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const courtsPerPage = 6;

  // 1. Lógica de Pesquisa usando a coluna 'name'
  const filteredCourts = courts.filter((court) =>
    court.name?.toLowerCase().includes(search.toLowerCase())
  );

  // 2. Lógica de Paginação
  const indexOfLastCourt = currentPage * courtsPerPage;
  const indexOfFirstCourt = indexOfLastCourt - courtsPerPage;
  const currentCourts = filteredCourts.slice(indexOfFirstCourt, indexOfLastCourt);
  const totalPages = Math.ceil(filteredCourts.length / courtsPerPage);

  // 3. Feedback visual enquanto os dados vêm da Google Sheet
  if (loading) {
    return (
      <div className="container" style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>A carregar as quadras disponíveis...</h2>
        <div className="loader"></div> {/* Se tiveres um CSS de loading */}
      </div>
    );
  }

  return (
    <div className="container">
      <h2 style={{ margin: "20px 0" }}>Escolha a sua Quadra</h2>

      {/* Input de Pesquisa */}
      <div style={{ marginBottom: "30px" }}>
        <input 
          type="text" 
          placeholder="Pesquisar por nome da quadra..." 
          className="input-profile" 
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1); 
          }}
        />
      </div>

      {/* Grid de Quadras vindas da API */}
      <div className="courts-grid">
        {currentCourts.length > 0 ? (
          currentCourts.map((court) => (
            // court.id é gerado automaticamente pelo Sheety (número da linha)
            <Link to={`/courts/${court.id}`} key={court.id} className="court-card">
              <div className="court-image">
                <img 
                  src={court.image || "https://images.unsplash.com/photo-1544911845-1f34a3eb46b1?q=80&w=500"} 
                  alt={court.name} 
                />
              </div>
              <div className="court-content">
                <h3>{court.name}</h3>
                <p>📍 {court.location || "Localização não definida"}</p>
                <span className="court-link">Ver Horários e Reservar →</span>
              </div>
            </Link>
          ))
        ) : (
          <div style={{ textAlign: 'center', gridColumn: '1/-1', padding: '40px' }}>
            <p style={{ color: '#666', fontSize: '1.2rem' }}>
              Nenhuma quadra encontrada com o nome "<strong>{search}</strong>".
            </p>
          </div>
        )}
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="pagination-container" style={{ marginTop: '40px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <button 
            disabled={currentPage === 1} 
            onClick={() => setCurrentPage(prev => prev - 1)}
            className="btn-footer-auth"
          >
            Anterior
          </button>
          
          {[...Array(totalPages)].map((_, i) => (
            <button 
              key={i + 1} 
              onClick={() => setCurrentPage(i + 1)}
              className={currentPage === i + 1 ? "btn-auth-profile" : "btn-footer-auth"}
            >
              {i + 1}
            </button>
          ))}

          <button 
            disabled={currentPage === totalPages} 
            onClick={() => setCurrentPage(prev => prev + 1)}
            className="btn-footer-auth"
          >
            Próxima
          </button>
        </div>
      )}
    </div>
  );
}