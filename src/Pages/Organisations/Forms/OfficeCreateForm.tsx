import { useEffect, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { useNavigate } from "react-router-dom";

// Components
import DaysCheckboxGroup from "../../../Components/Form/DaysCheckboxGroup";
import FileInputField from "../../../Components/Form/FileInputField";
import InputField from "../../../Components/Form/InputField";
import SelectField from "../../../Components/Form/SelectField";

// Services & Context
import { useAlert } from "../../../Context/AlertContext";

// Types
import type { FormDropdown, StateDistrict } from "../../../Types/Index";
import type { Plan } from "../../Plans/Plan.types";
import type { OfficeData } from "../Organisation.types";

const OfficeCreateForm = () => {
  const navigate = useNavigate();
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<OfficeData>();

  const { showAlert } = useAlert();

  // Data State
  const [plans, setPlans] = useState<Plan[]>([]);
  const [organisationTypes, setOrganisationTypes] = useState<FormDropdown[]>(
    [],
  );
  const [registrationTypes, setRegistrationTypes] = useState<FormDropdown[]>(
    [],
  );
  const [states, setStates] = useState<StateDistrict[]>([]);
  const [districts, setDistricts] = useState<StateDistrict[]>([]);
  const [loading, setLoading] = useState(true);

  // Watch State Selection
  const selectedState = useWatch({ control, name: "state" });

  // 1. Fetch Initial Data
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const [plansRes, orgTypesRes, regTypesRes, statesRes] =
          await Promise.all([
            adminApi.get("/plans-by-type?type=office"),
            adminApi.get(
              `/masters/forms/dropdowns/fields?type=office&field=organisation_type`,
            ),
            adminApi.get(
              `/masters/forms/dropdowns/fields?type=office&field=registration_type`,
            ),
            adminApi.get(`/masters/forms/dropdowns/states`),
          ]);

        setPlans(plansRes.data.data || []);
        setOrganisationTypes(orgTypesRes.data || []);
        setRegistrationTypes(regTypesRes.data || []);
        setStates(statesRes.data || []);
      } catch (error) {
        console.error("Error fetching form data:", error);
        showAlert("Failed to load form data.", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, [showAlert]);

  // 2. Fetch Districts on State Change
  useEffect(() => {
    const fetchDistricts = async () => {
      if (!selectedState) {
        setDistricts([]);
        setValue("district", "");
        return;
      }

      try {
        const response = await adminApi.get(
          `/masters/forms/dropdowns/districts/${selectedState}`,
        );
        setDistricts(response.data || []);
        setValue("district", "");
      } catch (err) {
        console.error("Error loading districts", err);
        setDistricts([]);
      }
    };

    fetchDistricts();
  }, [selectedState, setValue]);

  if (loading)
    return (
      <div className="p-10 flex justify-center">
        <div>Loading...</div>
      </div>
    );

  const uploadFields = [
    { label: "Registration Certificate", name: "registration_certificate_doc" },
    { label: "GST Certificate", name: "gst_certificate_doc" },
    { label: "PAN Card", name: "pan_card_doc" },
    { label: "UDYAM / MSME Certificate", name: "udyam_msme_certificate_doc" },
    { label: "Transport Policy", name: "transport_policy_doc" },
    { label: "Safety SOP", name: "safety_sop_doc" },
    { label: "Vendor Policy", name: "vendor_policy_doc" },
    { label: "Driver Vetting Policy", name: "driver_vetting_policy_doc" },
    { label: "Insurance Certificate", name: "insurance_certificate_doc" },
    { label: "Subscription Agreement", name: "subscription_agreement_doc" },
    { label: "Additional Doc", name: "additional_doc" },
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
            <span style={{ color: "#3b82f6", fontSize: "1.25rem" }}>🏢</span>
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
            options={[{ label: "Office", value: "office" }]}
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
            <b>ONBOARDING NEW OFFICE</b> FILL IN ALL REQUIRED FIELDS MARKED WITH
            ASTERISK (*) TO COMPLETE THE ONBOARDING PROCESS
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
              label="Organisation Name"
              name="organisation_name"
              register={register}
              errors={errors}
              required
            />
            <SelectField
              label="Organisation Type"
              name="organisation_type"
              register={register}
              errors={errors}
              options={organisationTypes.map((d) => ({
                label: d.value,
                value: d.value,
              }))}
            />
            <SelectField
              label="Registration Type"
              name="registration_type"
              register={register}
              errors={errors}
              options={registrationTypes.map((d) => ({
                label: d.value,
                value: d.value,
              }))}
            />
            <InputField
              label="Registration No."
              name="registration_number"
              register={register}
              errors={errors}
            />
            <InputField
              label="Registration Date"
              name="registration_date"
              type="date"
              register={register}
              errors={errors}
            />
            <InputField
              label="UDYAM / MSME No."
              name="udyam_msme_registration_no"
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
              label="Tan Number"
              name="tan_number"
              register={register}
              errors={errors}
            />
            <InputField
              label="Organisation Email"
              name="organisation_email"
              type="email"
              register={register}
              errors={errors}
            />
            <InputField
              label="Organisation Phone"
              name="organisation_phone"
              register={register}
              errors={errors}
            />
            <InputField
              label="Website / Domain"
              name="domain"
              register={register}
              errors={errors}
              placeholder="e.g. company-name"
            />
            <SelectField
              label="Subscription Plan"
              name="subscription_plan"
              register={register}
              errors={errors}
              options={plans.map((p) => ({ label: p.name, value: p.id }))}
              required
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
              label="Total Employees"
              name="number_of_employees"
              type="number"
              register={register}
              errors={errors}
            />
            <InputField
              label="Total Vehicles"
              name="number_of_vehicles"
              type="number"
              register={register}
              errors={errors}
            />
            <InputField
              label="GPS Devices"
              name="number_of_gps"
              type="number"
              register={register}
              errors={errors}
            />
            <InputField
              label="Beacons Devices"
              name="number_of_beacons"
              type="number"
              register={register}
              errors={errors}
            />
            <InputField
              label="Shifts"
              name="shifts"
              type="number"
              register={register}
              errors={errors}
            />
            <InputField
              label="Branches"
              name="units_branches"
              type="number"
              register={register}
              errors={errors}
            />
            <InputField
              label="Working Hours"
              name="working_hours"
              type="number"
              register={register}
              errors={errors}
            />
            <div style={{ gridColumn: "span 3" }}>
              <DaysCheckboxGroup
                name="working_days"
                control={control}
                errors={errors}
                label="Working Days"
              />
            </div>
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
              required
            />
            <InputField
              label="Address Line 2"
              name="address_line_2"
              register={register}
              errors={errors}
            />
            <SelectField
              label="State"
              name="state"
              register={register}
              errors={errors}
              options={states.map((s) => ({ label: s.state, value: s.state }))}
              required
            />
            <SelectField
              label="District"
              name="district"
              register={register}
              errors={errors}
              options={districts.map((d) => ({
                label: d.district,
                value: d.district,
              }))}
              disabled={!selectedState}
              required
            />
            <InputField
              label="City"
              name="city"
              register={register}
              errors={errors}
              required
            />
            <InputField
              label="Pincode"
              name="pin_code"
              register={register}
              errors={errors}
              required
            />
            <InputField
              label="Landmark"
              name="landmark"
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
              name="primary_person_name"
              register={register}
              errors={errors}
              required
            />
            <InputField
              label="Email"
              name="primary_person_email"
              type="email"
              register={register}
              errors={errors}
              required
            />
            <InputField
              label="Phone 1"
              name="primary_person_phone_1"
              register={register}
              errors={errors}
              required
            />
            <InputField
              label="Phone 2"
              name="primary_person_phone_2"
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
              name="secondary_person_name"
              register={register}
              errors={errors}
            />
            <InputField
              label="Email"
              name="secondary_person_email"
              type="email"
              register={register}
              errors={errors}
            />
            <InputField
              label="Phone 1"
              name="secondary_person_phone_1"
              register={register}
              errors={errors}
            />
            <InputField
              label="Phone 2"
              name="secondary_person_phone_2"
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
            label="Admin Email (Username)"
            name="email"
            type="email"
            register={register}
            errors={errors}
            required
          />
          <InputField
            label="Password"
            name="password"
            type="password"
            register={register}
            errors={errors}
            required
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
              organization admin.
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

export default OfficeCreateForm;
