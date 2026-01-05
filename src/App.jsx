import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Courts from "./pages/Courts";
import Admin from "./pages/Admin";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CourtDetails from "./pages/CourtDetails";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Importação para testar novas API´s/
import ApiTest from "./pages/API_URL"; 

// Componente principal da aplicação
function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Navbar aparece no topo em todas as páginas */}
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quadras" element={<Courts />} />
          <Route path="/courts/:id" element={<CourtDetails />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* 2. Rota de teste configurada */}
          <Route path="/test-api" element={<ApiTest />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;