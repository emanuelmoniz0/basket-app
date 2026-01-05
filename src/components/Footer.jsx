import React from 'react';
import '../App.css'; 
import { useApp } from "../contexts/AppContext"; 
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const { user, logout } = useApp(); 
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/"); // Redireciona para a home após sair
  };

  return (
    <footer className="footer-opacity">
      <div className="footer-main">
        <h2>BasketApp</h2>
        
        {user ? (
          <div className="footer-user-session">
            <span className="user-name-display">
              {/* AJUSTE AQUI: Mudamos de .name para .nome */}
              Olá, {user.nome} 
            </span>
            <button 
              onClick={handleLogout} 
              className="btn-footer-auth"
            >
              Sair
            </button>
          </div>
        ) : (
          <div className="footer-user-session">
            <span className="user-name-display" style={{ color: "#666" }}>
              Sessão não iniciada
            </span>
            <button 
              onClick={() => navigate("/login")} 
              className="btn-footer-auth"
            >
              Iniciar Sessão
            </button>
          </div>
        )}

        <p className="footer-description">
          A plataforma ideal para organizar os teus jogos, marcar presenças 
          e encontrar os teus parceiros de equipa em poucos cliques.
        </p>
      </div>
    </footer>
  );
}