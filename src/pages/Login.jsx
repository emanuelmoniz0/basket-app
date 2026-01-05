import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  const { login, loading } = useApp(); 
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (loading) {
      alert("A base de dados ainda está a carregar...");
      return;
    }

    setIsLoggingIn(true);

    // O login(email, password) vai procurar no array 'users' que veio da API
    const success = await login(email, password); 

    if (success) {
      navigate("/");
    } else {
      alert("Email ou Password incorretos!");
    }
    
    setIsLoggingIn(false);
  };

  return (
    <div className="auth-wrapper center-layout">
      <div className="auth-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>Email</label>
          <input 
            type="email" 
            placeholder="exemplo@email.com" 
            value={email}
            onChange={e => setEmail(e.target.value)} 
            className="input-profile" 
            required 
          />
          <label>Password</label>
          <input 
            type="password" 
            placeholder="Sua senha" 
            value={password}
            onChange={e => setPassword(e.target.value)} 
            className="input-profile" 
            required 
          />
          <button 
            type="submit" 
            className="btn-auth-profile full-width"
            disabled={isLoggingIn || loading}
            style={{ marginTop: "15px" }}
          >
            {isLoggingIn ? "A autenticar..." : "Entrar"}
          </button>
        </form>
        
        <p className="auth-footer-text" style={{ marginTop: "20px", textAlign: "center" }}>
          Ainda não tem conta? <Link to="/register" style={{ color: "#007bff", fontWeight: "bold" }}>Crie uma aqui</Link>
        </p>
      </div>
    </div>
  );
}