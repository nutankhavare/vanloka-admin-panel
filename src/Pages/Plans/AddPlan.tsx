import React, { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "../RolesPermissions/RolesPermissions.css";

// Import organisation forms
import InstitutionCreateForm from "../Organisations/Forms/InstitutionCreateForm";
import MotorDrivingSchoolCreateForm from "../Organisations/Forms/MotorDrivingSchoolCreateForm";
import OfficeCreateForm from "../Organisations/Forms/OfficeCreateForm";

interface Feature {
  name: string;
  description: string;
}

interface PlanForm {
  name: string;
  priceMonthly: string;
  priceYearly: string;
  type: string;
  status: string;
  trialDays: string;
  description: string;
}

const FEATURE_DESCRIPTIONS: { [key: string]: string } = {
  basic: "reports, alerts",
  advance: "advanced analytics, custom integrations",
  premium: "unlimited access, priority support",
};

const AddPlan: React.FC = () => {
  const navigate = useNavigate();
  const methods = useForm();

  const [form, setForm] = useState<PlanForm>({
    name: "",
    priceMonthly: "",
    priceYearly: "",
    type: "",
    status: "Active",
    trialDays: "",
    description: "",
  });

  const [features, setFeatures] = useState<Feature[]>([
    { name: "", description: "" },
  ]);

  const [error, setError] = useState("");

  const [showOrganisationForm, setShowOrganisationForm] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setError("");

    // If type is selected, show organisation form
    if (name === "type" && value) {
      setShowOrganisationForm(true);
    }
  };

  const handleFeatureChange = (
    index: number,
    field: keyof Feature,
    value: string,
  ) => {
    const updated = [...features];
    updated[index][field] = value;
    if (field === "name") {
      // Auto-fill description based on name
      updated[index].description = FEATURE_DESCRIPTIONS[value] || "";
    }
    setFeatures(updated);
  };

  const addFeature = () => {
    // Only add a new feature if the last one has a name
    const lastFeature = features[features.length - 1];
    if (lastFeature && lastFeature.name.trim() === "") {
      setError("Please select a feature name before adding another");
      return;
    }
    setFeatures([...features, { name: "", description: "" }]);
    setError("");
  };

  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    // Validate required fields
    if (!form.name.trim()) {
      setError("Plan name is required");
      return;
    }

    if (!form.type) {
      setError("Plan type is required");
      return;
    }

    // Validate features
    const validFeatures = features.filter(
      (feature) => feature.name.trim() !== "",
    );
    if (validFeatures.length === 0) {
      setError("At least one feature is required");
      return;
    }

    // Validate pricing
    if (!form.priceMonthly && !form.priceYearly) {
      setError("At least one pricing option (monthly or yearly) is required");
      return;
    }

    console.log({
      ...form,
      features: validFeatures,
    });

    // Here you would typically make an API call to save the plan
    // For now, we'll just navigate back
    navigate("/plans");
  };

  // Render organisation form based on selected type
  const renderOrganisationForm = () => {
    const formComponent = (() => {
      switch (form.type) {
        case "office":
          return <OfficeCreateForm />;
        case "institution":
          return <InstitutionCreateForm />;
        case "driving":
          return <MotorDrivingSchoolCreateForm />;
        default:
          return null;
      }
    })();

    return <FormProvider {...methods}>{formComponent}</FormProvider>;
  };

  return (
    <div>
      {!showOrganisationForm ? (
        <>
          {/* BACK BUTTON */}
          <div className="rp-back-bar">
            <button className="rp-back-btn" onClick={() => navigate("/plans")}>
              ← BACK
            </button>
          </div>

          <div className="rp-form-wrapper">
            <div className="rp-form-card">
              {/* HEADER */}
              <div className="rp-form-header">
                <span className="rp-form-icon">💳</span>
                <span>ADD NEW PLAN</span>
              </div>

              {/* PRICING */}
              <div className="rp-section">
                <div className="rp-section-title">
                  <span
                    className="rp-section-icon"
                    style={{ color: "#10b981" }}
                  >
                    ₹
                  </span>
                  PRICING STRATEGY
                </div>

                <div className="rp-section-body">
                  <div className="form-group">
                    <label className="form-label">MONTHLY PRICE (₹)</label>
                    <input
                      className="form-input"
                      type="number"
                      name="priceMonthly"
                      value={form.priceMonthly}
                      onChange={handleChange}
                      placeholder="0"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">YEARLY PRICE (₹)</label>
                    <input
                      className="form-input"
                      type="number"
                      name="priceYearly"
                      value={form.priceYearly}
                      onChange={handleChange}
                      placeholder="0"
                    />
                  </div>
                </div>
              </div>

              {/* PLAN DETAILS */}
              <div className="rp-section">
                <div className="rp-section-title">
                  <span
                    className="rp-section-icon"
                    style={{ color: "#ef4444" }}
                  >
                    📄
                  </span>
                  PLAN DETAILS
                </div>

                <div className="rp-section-body">
                  <div className="form-group">
                    <label className="form-label">
                      PLAN NAME <span style={{ color: "#ef4444" }}>*</span>
                    </label>

                    <input
                      className={`form-input ${error ? "input-error" : ""}`}
                      placeholder="e.g. Pro, Enterprise"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                    />

                    {error && <div className="input-error-msg">{error}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      TYPE <span style={{ color: "#ef4444" }}>*</span>
                    </label>

                    <select
                      className="form-input"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                    >
                      <option value="">Select</option>
                      <option value="office">Office</option>
                      <option value="institution">Institution</option>
                      <option value="driving">Driving School</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">STATUS</label>

                    <select
                      className="form-input"
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                    >
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">TRIAL PERIOD (DAYS)</label>

                    <input
                      className="form-input"
                      type="number"
                      name="trialDays"
                      value={form.trialDays}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">DESCRIPTION</label>

                    <textarea
                      className="form-input"
                      rows={3}
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {/* FEATURES */}
              <div className="rp-section">
                <div className="rp-section-title">
                  <span
                    className="rp-section-icon"
                    style={{ color: "#f59e0b" }}
                  >
                    ⭐
                  </span>
                  PLAN FEATURES
                </div>

                <div className="rp-section-body">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 2fr auto",
                        gap: "10px",
                        marginBottom: "10px",
                      }}
                    >
                      <select
                        className="form-input"
                        value={feature.name}
                        onChange={(e) =>
                          handleFeatureChange(index, "name", e.target.value)
                        }
                      >
                        <option value="">Select Feature</option>
                        <option value="basic">Basic</option>
                        <option value="advance">Advance</option>
                        <option value="premium">Premium</option>
                      </select>

                      <input
                        className="form-input"
                        placeholder="Description"
                        value={feature.description}
                        onChange={(e) =>
                          handleFeatureChange(
                            index,
                            "description",
                            e.target.value,
                          )
                        }
                      />

                      <button
                        className="btn btn--danger"
                        type="button"
                        onClick={() => removeFeature(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}

                  <button className="rp-select-all-btn" onClick={addFeature}>
                    + ADD FEATURE
                  </button>
                </div>
              </div>

              {/* FOOTER */}
              <div className="plan-actions pt-4 border-t">
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => navigate("/plans")}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => {
                    setForm({
                      name: "",
                      priceMonthly: "",
                      priceYearly: "",
                      type: "",
                      status: "Active",
                      trialDays: "",
                      description: "",
                    });

                    setFeatures([{ name: "", description: "" }]);

                    setError("");
                    setShowOrganisationForm(false);
                  }}
                >
                  Reset
                </button>

                <button className="btn btn--primary" onClick={handleSave}>
                  Save Plan
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        renderOrganisationForm()
      )}
    </div>
  );
};
export default AddPlan;
