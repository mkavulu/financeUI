import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/dashboard">Smart Expense</Link>
        <div>
          <Link className="btn btn-outline-light mx-2" to="/dashboard">Dashboard</Link>
          <Link className="btn btn-outline-light mx-2" to="/transactions">Transactions</Link>
          <button className="btn btn-danger" onClick={logout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}
