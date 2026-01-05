import { useState } from "react";
import { useApp } from "../contexts/AppContext";

export default function Admin() {
  const { user, courts, users, addCourt, deleteCourt, updateCourt, deleteUser } = useApp();
  const [searchCourt, setSearchCourt] = useState("");
  const [searchUser, setSearchUser] = useState(""); // Novo estado para pesquisa de users
  
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState(""); 
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!user || user.role !== "admin") {
    return (
      <div className="center-layout">
        <div className="auth-card">
          <h2>Acesso negado. Inicie sessão como administrador.</h2>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const finalImage = imageUrl || "https://images.unsplash.com/photo-1544911845-1f34a3eb46b1?q=80&w=500";
    const courtData = { name, location, image: finalImage };

    try {
      if (editingId) {
        await updateCourt(editingId, courtData);
        setEditingId(null);
        alert("Quadra atualizada!");
      } else {
        await addCourt(courtData);
        alert("Nova quadra adicionada!");
      }
      setName(""); setLocation(""); setImageUrl("");
    } catch (err) {
      alert("Erro ao comunicar com a API.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEdit = (court) => {
    setEditingId(court.id);
    setName(court.name);
    setLocation(court.location);
    setImageUrl(court.image);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filtro de utilizadores
  const filteredUsers = users.filter(u => 
    u.nome?.toLowerCase().includes(searchUser.toLowerCase()) || 
    u.email?.toLowerCase().includes(searchUser.toLowerCase())
  );

  return (
    <div className="container" style={{ paddingBottom: "50px" }}>
      <h1>Painel de Controlo</h1>

      {/* FORMULÁRIO DE QUADRAS */}
      <div className="auth-card" style={{ maxWidth: "100%", marginBottom: "30px", border: editingId ? "2px solid #1d4ed8" : "1px solid #eee" }}>
        <h3>{editingId ? "📝 Editar Quadra" : "➕ Nova Quadra"}</h3>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group-row" style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
            <input type="text" className="input-profile" placeholder="Nome da Quadra" value={name} onChange={e => setName(e.target.value)} required />
            <input type="text" className="input-profile" placeholder="Localidade" value={location} onChange={e => setLocation(e.target.value)} required />
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontSize: "0.8rem", color: "#666" }}>URL da Imagem:</label>
            <input type="text" className="input-profile" placeholder="https://..." value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
          </div>
          <div className="input-group-row" style={{ display: "flex", gap: "10px" }}>
            <button type="submit" className="btn-auth-profile" style={{ flex: 2 }} disabled={isSubmitting}>
              {isSubmitting ? "A guardar..." : editingId ? "Atualizar" : "Publicar"}
            </button>
            {editingId && (
              <button type="button" className="btn-delete-profile" style={{ flex: 1 }} onClick={() => { setEditingId(null); setName(""); setLocation(""); setImageUrl(""); }}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {/* GESTÃO DE UTILIZADORES COM PESQUISA */}
      <div style={{ marginBottom: "40px", padding: "20px", background: "#f9f9f9", borderRadius: "8px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px", flexWrap: "wrap", gap: "10px" }}>
          <h3>Utilizadores ({filteredUsers.length})</h3>
          <input 
            type="text" 
            className="input-profile" 
            style={{ maxWidth: "250px", marginBottom: 0 }} 
            placeholder="🔎 Pesquisar nome ou email..." 
            value={searchUser}
            onChange={e => setSearchUser(e.target.value)}
          />
        </div>
        
        <div style={{ maxHeight: "300px", overflowY: "auto" }}>
          {filteredUsers.length > 0 ? (
            <table style={{ width: "100%", textAlign: "left", fontSize: "0.9rem", borderCollapse: "collapse" }}>
              <thead style={{ position: "sticky", top: 0, background: "#f9f9f9", zIndex: 1 }}>
                <tr style={{ borderBottom: "2px solid #ccc" }}>
                  <th style={{ padding: "10px 0" }}>Nome</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(u => (
                  <tr key={u.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "12px 0" }}>{u.nome}</td>
                    <td>{u.email}</td>
                    <td>
                      <span style={{ padding: "2px 8px", borderRadius: "4px", background: u.role === 'admin' ? '#dcfce7' : '#f3f4f6', color: u.role === 'admin' ? '#166534' : '#374151', fontSize: "0.75rem" }}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      {u.id !== user.id && (
                        <button 
                          onClick={() => deleteUser(u.id)} 
                          style={{ color: "#ef4444", border: "none", background: "none", cursor: "pointer", fontWeight: "600" }}
                        >
                          Eliminar
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <p style={{ textAlign: "center", padding: "20px" }}>Nenhum utilizador encontrado para esta pesquisa.</p>}
        </div>
      </div>

      {/* LISTA DE QUADRAS */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h3>Quadras Ativas ({courts.length})</h3>
        <input type="text" className="input-profile" style={{ maxWidth: "300px" }} placeholder="🔎 Pesquisar quadra..." onChange={e => setSearchCourt(e.target.value)} />
      </div>

      <div className="courts-grid">
        {courts.filter(c => c.name?.toLowerCase().includes(searchCourt.toLowerCase())).map(c => (
          <div key={c.id} className="court-card" style={{ padding: "10px" }}>
            <img src={c.image} alt={c.name} style={{ width: "100%", height: "140px", objectFit: "cover", borderRadius: "4px" }} />
            <div className="court-content" style={{ padding: "10px 0" }}>
              <h4>{c.name}</h4>
              <p style={{ fontSize: "0.8rem", color: "#666" }}>{c.location}</p>
              <div style={{ display: "flex", gap: "5px", marginTop: "10px" }}>
                <button className="btn-auth-profile" style={{ flex: 1, padding: "5px" }} onClick={() => startEdit(c)}>Editar</button>
                <button className="btn-delete-profile" style={{ flex: 1, padding: "5px" }} onClick={() => deleteCourt(c.id)}>Eliminar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}