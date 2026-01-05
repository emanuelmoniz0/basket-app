import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

// NOVA API ATUALIZADA (Base do projeto no Sheety)
const API_BASE = "https://api.sheety.co/93dcd58f62570aa37ef2f79e7fb990fa/sistemaDeGestãoDeQuadras";

export function AppProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [courts, setCourts] = useState([]);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("logged_user");
    return saved ? JSON.parse(saved) : null;
  });

  const fetchAllData = async () => {
    try {
      const [resU, resC, resG] = await Promise.all([
        fetch(`${API_BASE}/users`), 
        fetch(`${API_BASE}/courts`),
        fetch(`${API_BASE}/games`)
      ]);
      const dataU = await resU.json();
      const dataC = await resC.json();
      const dataG = await resG.json();

      setUsers(dataU.users || []); 
      setCourts(dataC.courts || []);
      setGames(dataG.games || []);
    } catch (err) {
      console.error("Erro ao carregar dados:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAllData(); }, []);

  // --- AUTENTICAÇÃO E UTILIZADORES ---
  const login = (email, password) => {
    const u = users.find(u => 
      u.email?.toLowerCase().trim() === email.toLowerCase().trim() && 
      String(u.password) === String(password)
    );
    if (!u) return false;
    const authUser = { ...u, role: String(u.role || "user").toLowerCase().trim() };
    setUser(authUser);
    localStorage.setItem("logged_user", JSON.stringify(authUser));
    return true;
  };

  const logout = () => { setUser(null); localStorage.removeItem("logged_user"); };

  const registerUser = async (userData) => {
    const body = { user: { ...userData, role: "user" } }; 
    try {
      const res = await fetch(`${API_BASE}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (res.ok) await fetchAllData();
    } catch (err) {
      console.error("Erro ao registar utilizador:", err);
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm("Eliminar este utilizador permanentemente?")) return;
    try {
      const res = await fetch(`${API_BASE}/users/${userId}`, { method: "DELETE" });
      if (res.ok) await fetchAllData();
    } catch (err) {
      console.error("Erro ao eliminar utilizador:", err);
    }
  };

  // --- GESTÃO DE QUADRAS ---
  const addCourt = async (newCourt) => {
    const body = { court: newCourt };
    const res = await fetch(`${API_BASE}/courts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (res.ok) await fetchAllData();
  };

  const deleteCourt = async (courtId) => {
    if (!window.confirm("Eliminar esta quadra?")) return;
    const res = await fetch(`${API_BASE}/courts/${courtId}`, { method: "DELETE" });
    if (res.ok) await fetchAllData();
  };

  const updateCourt = async (courtId, updatedData) => {
    const body = { court: updatedData };
    const res = await fetch(`${API_BASE}/courts/${courtId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (res.ok) await fetchAllData();
  };

  // --- GESTÃO DE JOGOS E PRESENÇAS ---
  const addGame = async (gameData) => {
    // Lógica para evitar sobreposição de horários
    const hasConflict = games.some(g => {
      return (
        String(g.courtid) === String(gameData.courtid) &&
        (
          (gameData.start >= g.start && gameData.start < g.end) ||
          (gameData.end > g.start && gameData.end <= g.end) ||
          (gameData.start <= g.start && gameData.end >= g.end)
        )
      );
    });

    if (hasConflict) {
      alert("❌ Este horário já está ocupado nesta quadra!");
      return false;
    }

    const body = { game: gameData };
    try {
      const res = await fetch(`${API_BASE}/games`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        await fetchAllData();
        return true;
      }
    } catch (err) {
      console.error("Erro ao marcar jogo:", err);
      return false;
    }
  };

  const deleteGame = async (gameId) => {
    if (!window.confirm("Deseja cancelar este jogo?")) return;
    const res = await fetch(`${API_BASE}/games/${gameId}`, { method: "DELETE" });
    if (res.ok) await fetchAllData();
  };

  const togglePresence = async (gameId, userId) => {
    const game = games.find(g => String(g.id) === String(gameId));
    if (!game) return;

    let pList = String(game.participants || "").split(',').map(i => i.trim()).filter(i => i !== "");
    const userIdStr = String(userId);

    if (pList.includes(userIdStr)) {
      pList = pList.filter(id => id !== userIdStr);
    } else {
      pList.push(userIdStr);
    }

    const body = { game: { participants: pList.join(',') } };
    const res = await fetch(`${API_BASE}/games/${gameId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (res.ok) await fetchAllData();
  };

  return (
    <AppContext.Provider value={{
      user, users, courts, games, loading, API_BASE,
      login, logout, fetchAllData, 
      registerUser, deleteUser,
      addCourt, deleteCourt, updateCourt,
      addGame, deleteGame, togglePresence
    }}>
      {!loading ? children : (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
          <h2>A carregar sistema...</h2>
        </div>
      )}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);