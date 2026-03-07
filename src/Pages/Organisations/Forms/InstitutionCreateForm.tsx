import { useFormContext } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import FileInputField from "../../../Components/Form/FileInputField";
import InputField from "../../../Components/Form/InputField";
import SelectField from "../../../Components/Form/SelectField";
import type { InstitutionData } from "../Organisation.types";

const InstitutionCreateForm = () => {
  const navigate = useNavigate();
  const {
    register,
    formState: { errors },
    control,
  } = useFormContext<InstitutionData>();

  const plans = [
    { label: "Basic", value: 1 },
    { label: "Premium", value: 2 },
  ];
  const uploadFields = [
    { label: "Registration Certificate", name: "registration_certificate_doc" },
    { label: "PAN Card", name: "pan_card_doc" },
    {
      label: "UDISE / College Code Proof",
      name: "udise_code_college_code_doc",
    },
    { label: "Transport Policy", name: "transport_policy_doc" },
    { label: "Safety SOP", name: "safety_sop_doc" },
    { label: "Insurance Certificate", name: "insurance_certificate_doc" },
    { label: "Vendor Policy", name: "vendor_policy_doc" },
    { label: "Driver Vetting Policy", name: "driver_vetting_policy_doc" },
    { label: "Subscription Agreement", name: "subscription_agreement_doc" },
    { label: "Additional Document", name: "additional_doc" },
  ];

  return (
    <div
      style={{ background: "#f8fafc", minHeight: "100vh", padding: "2rem 0" }}
    >
      <form
        className="form-card"
        style={{
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 2px 8px #e5e7eb",
          padding: "2.5rem",
          maxWidth: "1100px",
          margin: "0 auto",
          border: "1px solid #e2e8f0",
        }}
      >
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
            <span style={{ color: "#3b82f6", fontSize: "1.25rem" }}>🏫</span>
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
            options={[{ label: "Institution", value: "institution" }]}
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
            <b>ONBOARDING NEW INSTITUTION</b> FILL IN ALL REQUIRED FIELDS MARKED
            WITH ASTERISK (*) TO COMPLETE THE ONBOARDING PROCESS
          </span>
        </div>
        {/* Basic Information */}
        <div
          style={{
            background: "#f5f3ff",
            borderRadius: "8px",
            padding: "1.5rem",
            marginBottom: "1.5rem",
            border: "1px solid #e0e7ff",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <span style={{ color: "#6366f1", fontSize: "1.25rem" }}>📄</span>
            <span
              style={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b" }}
            >
              Basic Information
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1rem",
            }}
          >
            <InputField
              label="Institution Name"
              name="institution_name"
              register={register}
              errors={errors}
              required
            />
            <InputField
              label="Institution Type"
              name="institution_type"
              register={register}
              errors={errors}
              required
            />
            <InputField
              label="Affiliation Board / University"
              name="affiliation_board_university"
              register={register}
              errors={errors}
            />
            <InputField
              label="Registration Type"
              name="registration_type"
              register={register}
              errors={errors}
              required
            />
            <InputField
              label="Registration Number"
              name="registration_number"
              register={register}
              errors={errors}
              required
            />
            <InputField
              label="Registration Date"
              name="registration_date"
              type="date"
              register={register}
              errors={errors}
              required
              placeholder="dd-mm-yyyy"
            />
            <InputField
              label="UDISE Code / College Code"
              name="udise_code_college_code"
              register={register}
              errors={errors}
            />
            <InputField
              label="GST Number"
              name="gst_number"
              register={register}
              errors={errors}
            />
            <InputField
              label="PAN Number"
              name="pan_number"
              register={register}
              errors={errors}
            />
            <InputField
              label="Institution Email"
              name="institution_email"
              type="email"
              register={register}
              errors={errors}
              required
            />
            <InputField
              label="Institution Phone Number"
              name="institution_phone"
              register={register}
              errors={errors}
              required
            />
            <InputField
              label="Website Domain"
              name="domain"
              register={register}
              errors={errors}
              placeholder="e.g., greenvalley"
            />
            <SelectField
              label="Subscription Plan"
              name="subscription_plan"
              register={register}
              errors={errors}
              options={plans}
              placeholder="Select Plan"
            />
          </div>
        </div>
        {/* Operational Details */}
        <div
          style={{
            background: "#f5f3ff",
            borderRadius: "8px",
            padding: "1.5rem",
            marginBottom: "1.5rem",
            border: "1px solid #e0e7ff",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <span style={{ color: "#6366f1", fontSize: "1.25rem" }}>🛠️</span>
            <span
              style={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b" }}
            >
              Operational Details
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1rem",
            }}
          >
            <InputField
              label="Number of Students"
              name="number_of_students"
              register={register}
              errors={errors}
            />
            <InputField
              label="Number of Staff"
              name="number_of_staff"
              register={register}
              errors={errors}
            />
            <InputField
              label="Number of Vehicles"
              name="number_of_vehicles"
              register={register}
              errors={errors}
            />
            <InputField
              label="Number of GPS Devices"
              name="number_of_gps_devices"
              register={register}
              errors={errors}
            />
            <InputField
              label="Number of Beacons"
              name="number_of_beacons"
              register={register}
              errors={errors}
            />
            <InputField
              label="Number of Branches"
              name="number_of_branches"
              register={register}
              errors={errors}
            />
          </div>
        </div>
        {/* Address Details */}
        <div
          style={{
            background: "#f5f3ff",
            borderRadius: "8px",
            padding: "1.5rem",
            marginBottom: "1.5rem",
            border: "1px solid #e0e7ff",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <span style={{ color: "#6366f1", fontSize: "1.25rem" }}>🏠</span>
            <span
              style={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b" }}
            >
              Address Details
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1rem",
            }}
          >
            <InputField
              label="Address Line 1"
              name="address_line_1"
              register={register}
              errors={errors}
            />
            <InputField
              label="Address Line 2"
              name="address_line_2"
              register={register}
              errors={errors}
            />
            <InputField
              label="Landmark"
              name="landmark"
              register={register}
              errors={errors}
            />
            <InputField
              label="City"
              name="city"
              register={register}
              errors={errors}
            />
            <InputField
              label="District"
              name="district"
              register={register}
              errors={errors}
            />
            <InputField
              label="State"
              name="state"
              register={register}
              errors={errors}
            />
            <InputField
              label="PIN Code"
              name="pin_code"
              register={register}
              errors={errors}
            />
          </div>
        </div>
        {/* Contact Persons */}
        <div
          style={{
            background: "#f5f3ff",
            borderRadius: "8px",
            padding: "1.5rem",
            marginBottom: "1.5rem",
            border: "1px solid #e0e7ff",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <span style={{ color: "#6366f1", fontSize: "1.25rem" }}>👤</span>
            <span
              style={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b" }}
            >
              Contact Persons
            </span>
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <b>Primary</b>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "1rem",
            }}
          >
            <InputField
              label="Full Name"
              name="primary_full_name"
              register={register}
              errors={errors}
            />
            <InputField
              label="Email Address"
              name="primary_email"
              register={register}
              errors={errors}
            />
            <InputField
              label="Primary Phone"
              name="primary_phone"
              register={register}
              errors={errors}
            />
            <InputField
              label="Secondary Phone"
              name="primary_secondary_phone"
              register={register}
              errors={errors}
            />
          </div>
          <div style={{ margin: "1rem 0 0.5rem 0" }}>
            <b>Secondary</b>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "1rem",
            }}
          >
            <InputField
              label="Full Name"
              name="secondary_full_name"
              register={register}
              errors={errors}
            />
            <InputField
              label="Email Address"
              name="secondary_email"
              register={register}
              errors={errors}
            />
            <InputField
              label="Primary Phone"
              name="secondary_phone"
              register={register}
              errors={errors}
            />
            <InputField
              label="Secondary Phone"
              name="secondary_secondary_phone"
              register={register}
              errors={errors}
            />
          </div>
        </div>
        {/* Login Credentials */}
        <div
          style={{
            background: "#f5f3ff",
            borderRadius: "8px",
            padding: "1.5rem",
            marginBottom: "1.5rem",
            border: "1px solid #e0e7ff",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <span style={{ color: "#6366f1", fontSize: "1.25rem" }}>🔑</span>
            <span
              style={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b" }}
            >
              Login Credentials
            </span>
          </div>
          <InputField
            label="Email (Username)"
            name="login_email"
            register={register}
            errors={errors}
            required
            placeholder="admin@admin.com"
          />
          <InputField
            label="Password"
            name="login_password"
            register={register}
            errors={errors}
            required
            type="password"
            placeholder="••••••••"
          />
          <div
            style={{
              background: "#fef3c7",
              borderRadius: "8px",
              padding: "0.75rem",
              marginTop: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span style={{ color: "#f59e0b", fontSize: "1.25rem" }}>⚠️</span>
            <span style={{ fontSize: "0.9rem", color: "#92400e" }}>
              Ensure the password is strong and shared securely with the
              institution admin.
            </span>
          </div>
        </div>
        {/* Documents Section */}
        <div
          style={{
            background: "#f5f3ff",
            borderRadius: "8px",
            padding: "1.5rem",
            marginBottom: "1.5rem",
            border: "1px solid #e0e7ff",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <span style={{ color: "#6366f1", fontSize: "1.25rem" }}>📁</span>
            <span
              style={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b" }}
            >
              Documents
            </span>
          </div>
          <div
            style={{
              background: "#e0f2fe",
              borderRadius: "6px",
              padding: "0.75rem",
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span style={{ color: "#0ea5e9", fontSize: "1.25rem" }}>ℹ️</span>
            <span style={{ fontSize: "0.9rem", color: "#0369a1" }}>
              <b>Document Upload Guidelines</b> Accepted formats: PDF, JPG, PNG
              (Max 5MB per file). Ensure all documents are clear and readable.
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1rem",
            }}
          >
            {uploadFields.map((field) => (
              <div
                key={field.name}
                style={{
                  border: "2px dashed #cbd5e1",
                  borderRadius: "8px",
                  padding: "1rem",
                  textAlign: "center",
                  background: "#fff",
                }}
              >
                <div
                  style={{
                    color: "#6366f1",
                    fontSize: "1.5rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  ⬆️
                </div>
                <div
                  style={{
                    fontWeight: 600,
                    color: "#374151",
                    marginBottom: "0.25rem",
                  }}
                >
                  {field.label}
                </div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "#6b7280",
                    marginBottom: "0.5rem",
                  }}
                >
                  Click to upload
                </div>
                <FileInputField
                  label=""
                  name={field.name}
                  register={register}
                  errors={errors}
                />
              </div>
            ))}
          </div>
        </div>
        {/* Remarks Section */}
        <div
          style={{
            background: "#f3f4f6",
            borderRadius: "8px",
            padding: "1rem",
            marginBottom: "1.5rem",
            border: "1px solid #e5e7eb",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "0.5rem",
            }}
          >
            <span style={{ color: "#6366f1", fontSize: "1.25rem" }}>📝</span>
            <span
              style={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b" }}
            >
              Remarks / Notes
            </span>
          </div>
          <textarea
            className="form-input"
            name="remarks"
            placeholder="Enter any additional notes, special requirements, or remarks..."
            style={{
              minHeight: "60px",
              resize: "vertical",
              width: "100%",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              padding: "0.75rem",
              fontSize: "1rem",
              background: "#fff",
            }}
            {...register("remarks")}
          />
        </div>
        {/* Submit/Cancel Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "1rem",
            marginTop: "1.5rem",
          }}
        >
          <button
            type="button"
            style={{
              background: "#fff",
              color: "#6366f1",
              border: "2px solid #6366f1",
              padding: "0.75rem 2.5rem",
              borderRadius: "8px",
              fontWeight: 700,
              fontSize: "1rem",
              cursor: "pointer",
            }}
            onClick={() => navigate("/organisations")}
          >
            Cancel
          </button>
          <button
            type="submit"
            style={{
              background: "#22c55e",
              color: "#fff",
              border: "none",
              padding: "0.75rem 2.5rem",
              borderRadius: "8px",
              fontWeight: 700,
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default InstitutionCreateForm;
