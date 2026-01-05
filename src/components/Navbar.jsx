import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>🏀 BasketApp</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/quadras">Quadras</Link>
        <Link to="/profile">Perfil</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}
