
import { FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <header className="topbar">
      <div>
        <h5>Admin Dashboard</h5>
        <small>Welcome back to MediCare</small>
      </div>

      <div className="profile">
        <FaBell size={20} />
        <FaUserCircle size={32} />
        <span>Admin</span>
      </div>
    </header>
  );
}

export default Navbar;
