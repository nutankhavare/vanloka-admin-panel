import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Plan {
  id: number;
  name: string;
  price: number;
  billing: "Monthly" | "Yearly";
  users: number;
  features: string[];
  status: "Active" | "Inactive";
  subscribers: number;
}

const initialPlans: Plan[] = [
  {
    id: 1,
    name: "Starter",
    price: 999,
    billing: "Monthly",
    users: 25,
    features: ["Basic Tracking", "Email Support", "5 GPS Devices", "Basic Reports"],
    status: "Active",
    subscribers: 142,
  },
  {
    id: 2,
    name: "Pro",
    price: 2499,
    billing: "Monthly",
    users: 100,
    features: ["Advanced Tracking", "Priority Support", "25 GPS Devices", "Advanced Reports", "API Access"],
    status: "Active",
    subscribers: 89,
  },
  {
    id: 3,
    name: "Enterprise",
    price: 7999,
    billing: "Monthly",
    users: 500,
    features: ["Unlimited Tracking", "24/7 Support", "Unlimited Devices", "Custom Reports", "API Access", "White Label"],
    status: "Active",
    subscribers: 34,
  },
  {
    id: 4,
    name: "Trial",
    price: 0,
    billing: "Monthly",
    users: 5,
    features: ["Basic Tracking", "Community Support", "1 GPS Device"],
    status: "Active",
    subscribers: 210,
  },
];

const planGradients = [
  "linear-gradient(135deg, #667eea, #764ba2)",
  "linear-gradient(135deg, #7c3aed, #4f46e5)",
  "linear-gradient(135deg, #0ea5e9, #0284c7)",
  "linear-gradient(135deg, #10b981, #059669)",
];

const Plans: React.FC = () => {
  const [view, setView] = useState<"cards" | "table">("cards");
  const [plans, setPlans] = useState<Plan[]>(initialPlans);

  const navigate = useNavigate();

  const deletePlan = (id: number) => {
    setPlans(plans.filter((p) => p.id !== id));
  };

  const toggleStatus = (id: number) => {
    setPlans(
      plans.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "Active" ? "Inactive" : "Active" }
          : p
      )
    );
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Plan Management</h1>
          <p className="page-subtitle">Manage subscription plans and pricing</p>
        </div>

        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            className={`btn ${view === "cards" ? "btn--primary" : "btn--outline"}`}
            onClick={() => setView("cards")}
          >
            Cards
          </button>

          <button
            className={`btn ${view === "table" ? "btn--primary" : "btn--outline"}`}
            onClick={() => setView("table")}
          >
            Table
          </button>

          <button
            className="btn btn--primary"
            onClick={() => navigate("/plans/add")}
          >
            + Add Plan
          </button>
        </div>
      </div>

      {/* CARD VIEW */}
      {view === "cards" ? (
        <div className="plans-grid">
          {plans.map((plan, i) => (
            <div key={plan.id} className="plan-card">
              <div
                className="plan-card-header"
                style={{ background: planGradients[i % planGradients.length] }}
              >
                <div className="plan-name">{plan.name}</div>

                <div className="plan-price">
                  {plan.price === 0 ? (
                    "Free"
                  ) : (
                    <>
                      ₹{plan.price.toLocaleString()}
                      <span>/mo</span>
                    </>
                  )}
                </div>

                <div className="plan-users">Up to {plan.users} users</div>
              </div>

              <div className="plan-card-body">
                <div className="plan-subscribers">
                  <strong>{plan.subscribers}</strong> active subscribers
                </div>

                <ul className="plan-features">
                  {plan.features.map((f) => (
                    <li key={f}>
                      <span className="check">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="plan-actions">
                  <button
                    className="btn btn--outline btn--sm"
                    onClick={() => navigate(`/plans/edit/${plan.id}`)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn--outline btn--sm"
                    onClick={() => navigate(`/plans/${plan.id}`)}
                  >
                    View
                  </button>

                  <button
                    className="btn btn--danger btn--sm"
                    onClick={() => deletePlan(plan.id)}
                  >
                    Delete
                  </button>

                  <button
                    className="btn btn--secondary btn--sm"
                    onClick={() => toggleStatus(plan.id)}
                  >
                    {plan.status === "Active" ? "Disable" : "Enable"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Plan</th>
                <th>Price</th>
                <th>Users</th>
                <th>Subscribers</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {plans.map((plan) => (
                <tr key={plan.id}>
                  <td>
                    <strong>{plan.name}</strong>
                  </td>

                  <td>
                    {plan.price === 0 ? "Free" : `₹${plan.price}/mo`}
                  </td>

                  <td>Up to {plan.users}</td>

                  <td>{plan.subscribers}</td>

                  <td>
                    <span
                      className="status-badge"
                      style={{
                        background: "#10b98120",
                        color: "#10b981",
                      }}
                    >
                      {plan.status}
                    </span>
                  </td>

                  <td>
                    <div className="table-actions">
                      <button
                        className="action-btn action-btn--view"
                        onClick={() => navigate(`/plans/${plan.id}`)}
                      >
                        View
                      </button>

                      <button
                        className="action-btn action-btn--edit"
                        onClick={() => navigate(`/plans/edit/${plan.id}`)}
                      >
                        Edit
                      </button>

                      <button
                        className="action-btn action-btn--delete"
                        onClick={() => deletePlan(plan.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Plans;