import "./ReturnStats.css";
import {
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiPackage,
} from "react-icons/fi";

const ReturnStats = ({ returns = [] }) => {
  const pending = returns.filter((r) => r.status === "Pending").length;
  const approved = returns.filter((r) => r.status === "Approved").length;
  const rejected = returns.filter((r) => r.status === "Rejected").length;
  const restockedUnits = returns
    .filter((r) => r.status === "Approved")
    .reduce((sum, r) => sum + Number(r.qty || 0), 0);

  const stats = [
    {
      id: 1,
      title: "Pending Requests",
      value: String(pending),
      icon: <FiClock />,
      className: "pending",
    },
    {
      id: 2,
      title: "Approved Requests",
      value: String(approved),
      icon: <FiCheckCircle />,
      className: "approved",
    },
    {
      id: 3,
      title: "Rejected Requests",
      value: String(rejected),
      icon: <FiXCircle />,
      className: "rejected",
    },
    {
      id: 4,
      title: "Units Restocked",
      value: String(restockedUnits),
      icon: <FiPackage />,
      className: "units",
    },
  ];

  return (
    <section className="return-stats">
      {stats.map((stat) => (
        <div className="return-stat-card" key={stat.id}>
          <div className={`return-stat-icon ${stat.className}`}>
            {stat.icon}
          </div>

          <div className="return-stat-content">
            <h5>{stat.title}</h5>
            <h2>{stat.value}</h2>
          </div>
        </div>
      ))}
    </section>
  );
};

export default ReturnStats;
