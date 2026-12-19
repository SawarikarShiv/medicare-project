
import { NavLink } from "react-router-dom";
import {
  FaHome, FaCapsules, FaBoxes, FaUsers,
  FaTruck, FaFilePrescription, FaShoppingCart,
  FaChartBar, FaTags
} from "react-icons/fa";

function Sidebar() {
  const links = [
    { name: "Dashboard", path: "/", icon: <FaHome /> },
    { name: "Medicines", path: "/medicines", icon: <FaCapsules /> },
    { name: "Categories", path: "/categories", icon: <FaTags /> },
    { name: "Inventory", path: "/inventory", icon: <FaBoxes /> },
    { name: "Customers", path: "/customers", icon: <FaUsers /> },
    { name: "Suppliers", path: "/suppliers", icon: <FaTruck /> },
    { name: "Prescriptions", path: "/prescriptions", icon: <FaFilePrescription /> },
    { name: "Orders", path: "/orders", icon: <FaShoppingCart /> },
    { name: "Reports", path: "/reports", icon: <FaChartBar /> }
  ];

  return (
    <aside className="sidebar">
      <h3 className="brand">💊 MediCare</h3>
      <p className="menu-title">MAIN MENU</p>

      {links.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          end={link.path === "/"}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          {link.icon}
          <span>{link.name}</span>
        </NavLink>
      ))}
    </aside>
  );
}

export default Sidebar;
