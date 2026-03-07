import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import InputField from "../../../Components/Form/InputField";
import SelectField from "../../../Components/Form/SelectField";
import { useAlert } from "../../../Context/AlertContext";
import type { Plan } from "../../Plans/Plan.types";
import type { MotorDrivingSchoolData } from "../Organisation.types";
const MotorDrivingSchoolCreateForm = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<MotorDrivingSchoolData>();

  const [plans, setPlans] = useState<Plan[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(true);
  const { showAlert } = useAlert();

  // Fetch plans from backend
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoadingPlans(true);
        const response = await adminApi.get(
          "/plans-by-type?type=motor_driving_school",
        );
        setPlans(response.data.data || []);
      } catch (error) {
        console.error("Error fetching plans:", error);
        showAlert("Failed to load subscription plans", "error");
      } finally {
        setLoadingPlans(false);
      }
    };

    fetchPlans();
  }, [showAlert]);

  // Reusable Section Header Component
  const SectionHeader = ({
    icon,
    title,
  }: {
    icon: React.ReactNode;
    title: string;
  }) => (
    <div className="mb-6 bg-purple-50 rounded-md p-2">
      <div className="flex items-center gap-3">
        <div className="p-1 bg-blue-100 rounded-lg text-blue-700 shadow-sm">
          {icon}
        </div>
        <div>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
            {title}
          </h2>
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{ background: "#f8fafc", minHeight: "100vh", padding: "2rem 0" }}
    >
      <form className="form-card">
        {/* Select Type */}
        <div style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "0.5rem",
            }}
          >
            <span style={{ color: "#3b82f6", fontSize: "1.25rem" }}>🚗</span>
            <span
              style={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b" }}
            >
              Select Type
            </span>
          </div>
          <SelectField
            label=""
            name="type"
            register={register}
            errors={errors}
            options={[
              { label: "Motor Driving School", value: "motor_driving_school" },
            ]}
            style={{ minWidth: "180px", maxWidth: "180px" }}
          />
        </div>
        {/* Onboarding Info Banner */}
        <div
          style={{
            background: "#e0f2fe",
            borderRadius: "8px",
            padding: "0.75rem",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span style={{ color: "#0ea5e9", fontSize: "1.25rem" }}>ℹ️</span>
          <span style={{ fontSize: "0.9rem", color: "#0369a1" }}>
            <b>ONBOARDING NEW MOTOR DRIVING SCHOOL</b> FILL IN ALL REQUIRED
            FIELDS MARKED WITH ASTERISK (*) TO COMPLETE THE ONBOARDING PROCESS
          </span>
        </div>

        {/* Basic Information Section */}
        <div className="form-section">
          <div className="form-section-header">
            <span className="form-section-icon">🚗</span>
            <div>
              <h3 className="form-section-title">Basic Information</h3>
              <p className="form-section-description">
                Enter the driving school's core details
              </p>
            </div>
          </div>
          <div className="form-grid">
            <InputField
              label="Driving School Name"
              name="driving_school_name"
              register={register}
              errors={errors}
            />
            <InputField
              label="Driving School Email"
              name="driving_school_email"
              type="email"
              register={register}
              errors={errors}
            />
            <InputField
              label="Driving School Phone"
              name="driving_school_phone"
              register={register}
              errors={errors}
            />
            <InputField
              label="Address"
              name="address"
              register={register}
              errors={errors}
            />
          </div>
        </div>

        {/* Additional sections can be added here similarly */}
      </form>
    </div>
  );
};

export default MotorDrivingSchoolCreateForm;
