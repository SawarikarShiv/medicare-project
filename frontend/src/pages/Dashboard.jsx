
import {
  ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis,
  Tooltip, CartesianGrid
} from "recharts";

const salesData = [
  { month: "Jan", sales: 12000 },
  { month: "Feb", sales: 18000 },
  { month: "Mar", sales: 15000 },
  { month: "Apr", sales: 22000 },
  { month: "May", sales: 19000 },
  { month: "Jun", sales: 28000 }
];

function Dashboard() {
  const cards = [
    { title: "Total Medicines", value: "1,250", icon: "💊" },
    { title: "Total Customers", value: "850", icon: "👥" },
    { title: "Total Orders", value: "320", icon: "🛒" },
    { title: "Low Stock", value: "18", icon: "📦" }
  ];

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>
      <p className="text-muted">Monitor your pharmacy operations.</p>

      <div className="stats-grid">
        {cards.map((card) => (
          <div className="stat-card" key={card.title}>
            <div>
              <p>{card.title}</p>
              <h2>{card.value}</h2>
            </div>
            <span className="stat-icon">{card.icon}</span>
          </div>
        ))}
      </div>

      <div className="chart-card">
        <h4>Monthly Sales Overview</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="sales" fill="#159b78" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Dashboard;
