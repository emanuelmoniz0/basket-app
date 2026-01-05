import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [nome, setNome] = useState(""); // Alterado de 'name' para 'nome' para clareza
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { users, registerUser } = useApp();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 1. Validar se o utilizador já existe
    const userExists = users.find((u) => u.email === email);
    if (userExists) {
      alert("Este email já está registado!");
      setIsSubmitting(false);
      return;
    }

    // 2. Criar o objeto com a chave exata da folha de cálculo ('nome')
    const newUser = { 
      nome: nome, // Aqui estava o erro: deve ser 'nome' e não 'name'
      email: email, 
      password: password,
      role: "user" 
    };

    try {
      // 3. Enviar para o registerUser no AppContext
      await registerUser(newUser);

      alert("Conta criada com sucesso!");
      navigate("/login");
    } catch (error) {
      console.error("Erro no registo:", error);
      alert("Erro ao gravar na API.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper center-layout">
      <div className="auth-card">
        <h2>Criar Conta</h2>
        <form onSubmit={handleRegister} className="auth-form">
          <div className="profile-section">
            <label>Nome Completo</label>
            <input 
              type="text" 
              placeholder="Ex: João Silva" 
              value={nome}
              onChange={e => setNome(e.target.value)} 
              className="input-profile" 
              required 
            />
          </div>

          <div className="profile-section">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="exemplo@email.com" 
              value={email}
              onChange={e => setEmail(e.target.value)} 
              className="input-profile" 
              required 
            />
          </div>

          <div className="profile-section">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Mínimo 6 caracteres" 
              value={password}
              onChange={e => setPassword(e.target.value)} 
              className="input-profile" 
              required 
            />
          </div>

          <button 
            type="submit" 
            className="btn-auth-profile full-width" 
            style={{ marginTop: "10px", opacity: isSubmitting ? 0.6 : 1 }}
            disabled={isSubmitting}
          >
            {isSubmitting ? "A gravar na API..." : "Registar Conta"}
          </button>
        </form>

        <p className="auth-footer-text" style={{ marginTop: "20px", textAlign: "center" }}>
          Já tem uma conta? <Link to="/login" style={{ color: "#007bff", fontWeight: "bold" }}>Inicie sessão aqui</Link>
        </p>
      </div>
    </div>
  );
}