import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const initials = user?.name
    ? user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="nav-logo">TenantTrails</Link>
      <div className="nav-right">
        {user && (
          <>
            <Link to="/profile" className="nav-profile">
              <div className="avatar">{initials}</div>
              <span className="nav-username">{user.name.split(" ")[0]}</span>
            </Link>
            <button className="btn-ghost" onClick={handleLogout}>Sign out</button>
          </>
        )}
      </div>
    </nav>
  );
}
