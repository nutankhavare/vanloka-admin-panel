import { useFormContext } from "react-hook-form";
import InputField from "../../../Components/Form/InputField";
import { useAlert } from "../../../Context/AlertContext";
import { useEffect, useState } from "react";
import type { Plan } from "../../Plans/Plan.types";
import adminApi from "../../../Services/ApiService";
import type { InstitutionData } from "../Organisation.types";
import {
  FaFileAlt,
  FaMapMarkerAlt,
  FaUserTie,
  FaCogs,
  FaStickyNote,
  FaGraduationCap
} from "react-icons/fa";
import { FaCircleInfo } from "react-icons/fa6";
import FileInputField from "../../../Components/Form/FileInputField";

const InstitutionEditForm = () => {
  const {
    register,
    formState: { errors, isDirty },
    watch,
  } = useFormContext<InstitutionData>();

  const { showAlert } = useAlert();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(true);

  // Watch for existing document paths to show current files
  const existingDocs = {
    pan_card_doc: watch("pan_card_doc"),
    registration_certificate_doc: watch("registration_certificate_doc"),
    udise_college_code_proof_doc: watch("udise_college_code_proof_doc"),
    transport_policy_doc: watch("transport_policy_doc"),
    safety_sop_doc: watch("safety_sop_doc"),
    insurance_certificate_doc: watch("insurance_certificate_doc"),
    vendor_policy_doc: watch("vendor_policy_doc"),
    driver_vetting_policy_doc: watch("driver_vetting_policy_doc"),
    subscription_agreement_doc: watch("subscription_agreement_doc"),
    additional_doc: watch("additional_doc"),
  };

  // Fetch plans from backend
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoadingPlans(true);
        const response = await adminApi.get("/plans-by-type?type=institution");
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
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="bg-linear-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-2 rounded-r-lg shadow-sm">
        <div className="flex gap-2">
          <FaCircleInfo className="text-blue-700" size={16} />
          <div>
            <p className="text-xs uppercase font-semibold text-blue-800">Editing Institution</p>
            <p className="text-xs uppercase text-blue-800 mt-1">
              Update the required information. Leave document fields empty to keep existing files.
            </p>
          </div>
        </div>
      </div>
      {/* Unsaved Changes Indicator */}
      {isDirty && (
        <div className="sticky top-0 z-10 bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded-r-lg shadow-md">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-yellow-700 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-semibold text-yellow-800 uppercase">
              You have unsaved changes
            </span>
          </div>
        </div>
      )}

      {/* Basic Information Section */}
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <SectionHeader
          icon={<FaGraduationCap size={20} />}
          title="Basic Information"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6">
          <div>
            <InputField
              label="Institution Name"
              name="institution_name"
              register={register}
              errors={errors}
            />
          </div>

          <InputField
            label="Institution Type"
            name="institution_type"
            register={register}
            errors={errors}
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
          />

          <InputField
            label="Registration Number"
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
            register={register}
            errors={errors}
          />

          <InputField
            label="Institution Phone Number"
            name="institution_phone"
            register={register}
            errors={errors}
          />

          <InputField
            label="Website Domain"
            name="domain"
            register={register}
            errors={errors}
            placeholder="e.g., greenvalley"
          />

          {/* Subscription Plan Dropdown */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2 uppercase">
              Subscription Plan
            </label>
            {loadingPlans ? (
              <div className="flex items-center justify-center h-12 border border-gray-300 rounded-lg bg-gray-50">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
                <span className="text-sm text-gray-700 ml-2">Loading plans...</span>
              </div>
            ) : (
              <select
                {...register("subscription_plan")}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase text-sm transition-all"
              >
                <option value="">Select Plan</option>
                {plans.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.name}
                  </option>
                ))}
              </select>
            )}
            {errors.subscription_plan && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.subscription_plan.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Operational Details Section */}
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <SectionHeader
          icon={<FaCogs size={20} />}
          title="Operational Details"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6">
          <InputField
            label="Number of Students"
            name="number_of_students"
            type="number"
            register={register}
            errors={errors}
          />
          <InputField
            label="Number of Staff"
            name="number_of_staff"
            type="number"
            register={register}
            errors={errors}
          />
          <InputField
            label="Number of Vehicles"
            name="number_of_vehicles"
            type="number"
            register={register}
            errors={errors}
          />
          <InputField
            label="Number of GPS Devices"
            name="number_of_gps"
            type="number"
            register={register}
            errors={errors}
          />
          <InputField
            label="Number of Beacons"
            name="number_of_beacons"
            type="number"
            register={register}
            errors={errors}
          />
          <InputField
            label="Number of Branches"
            name="units_branches"
            type="number"
            register={register}
            errors={errors}
          />
        </div>
      </div>

      {/* Address Details Section */}
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <SectionHeader
          icon={<FaMapMarkerAlt size={20} />}
          title="Address Details"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6">
          <div>
            <InputField
              label="Address Line 1"
              name="address_line_1"
              register={register}
              errors={errors}
            />
          </div>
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

      {/* Contact Persons Section */}
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <SectionHeader
          icon={<FaUserTie size={20} />}
          title="Contact Persons"
        />

        {/* Primary Contact */}
        <div className="mb-4">
          <h3 className="text-sm font-bold text-blue-700 uppercase mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            Primary
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-6">
            <InputField
              label="Full Name"
              name="primary_person_name"
              register={register}
              errors={errors}
            />
            <InputField
              label="Email Address"
              name="primary_person_email"
              type="email"
              register={register}
              errors={errors}
            />
            <InputField
              label="Primary Phone"
              name="primary_person_phone_1"
              register={register}
              errors={errors}
            />
            <InputField
              label="Secondary Phone"
              name="primary_person_phone_2"
              register={register}
              errors={errors}
            />
          </div>
        </div>

        {/* Secondary Contact */}
        <div>
          <h3 className="text-sm font-bold text-green-700 uppercase mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Secondary
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-6">
            <InputField
              label="Full Name"
              name="secondary_person_name"
              register={register}
              errors={errors}
            />
            <InputField
              label="Email Address"
              name="secondary_person_email"
              type="email"
              register={register}
              errors={errors}
            />
            <InputField
              label="Primary Phone"
              name="secondary_person_phone_1"
              register={register}
              errors={errors}
            />
            <InputField
              label="Secondary Phone"
              name="secondary_person_phone_2"
              register={register}
              errors={errors}
            />
          </div>
        </div>
      </div>

      {/* Document Uploads Section */}
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <SectionHeader
          icon={<FaFileAlt size={20} />}
          title="Documents"
        />

        {/* Info Banner */}
        <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
          <div className="flex items-start gap-2">
            <FaCircleInfo className="text-blue-700" size={16} />
            <div>
              <p className="text-xs uppercase font-semibold text-blue-800">Document Upload Guidelines</p>
              <p className="text-xs uppercase text-blue-700 mt-1">
                Upload new files only to replace existing documents. Accepted formats: PDF, JPG, PNG (Max 5MB)
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6">
          <FileInputField
            label="Registration Certificate"
            name="registration_certificate_doc"
            register={register}
            errors={errors}
            existingFile={(existingDocs.registration_certificate_doc)}
          />
          <FileInputField
            label="PAN Card"
            name="pan_card_doc"
            register={register}
            errors={errors}
            existingFile={(existingDocs.pan_card_doc)}
          />
          <FileInputField
            label="UDISE / College Code Proof"
            name="udise_college_code_proof_doc"
            register={register}
            errors={errors}
            existingFile={(existingDocs.udise_college_code_proof_doc)}
          />
          <FileInputField
            label="Transport Policy"
            name="transport_policy_doc"
            register={register}
            errors={errors}
            existingFile={(existingDocs.transport_policy_doc)}
          />
          <FileInputField
            label="Safety SOP"
            name="safety_sop_doc"
            register={register}
            errors={errors}
            existingFile={(existingDocs.safety_sop_doc)}
          />
          <FileInputField
            label="Insurance Certificate"
            name="insurance_certificate_doc"
            register={register}
            errors={errors}
            existingFile={(existingDocs.insurance_certificate_doc)}
          />
          <FileInputField
            label="Vendor Policy"
            name="vendor_policy_doc"
            register={register}
            errors={errors}
            existingFile={(existingDocs.vendor_policy_doc)}
          />
          <FileInputField
            label="Driver Vetting Policy"
            name="driver_vetting_policy_doc"
            register={register}
            errors={errors}
            existingFile={(existingDocs.driver_vetting_policy_doc)}
          />
          <FileInputField
            label="Subscription Agreement"
            name="subscription_agreement_doc"
            register={register}
            errors={errors}
            existingFile={(existingDocs.subscription_agreement_doc)}
          />
          <FileInputField
            label="Additional Document"
            name="additional_doc"
            register={register}
            errors={errors}
            existingFile={(existingDocs.additional_doc)}
          />
        </div>
      </div>

      {/* Remarks Section */}
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <SectionHeader
          icon={<FaStickyNote size={20} />}
          title="Remarks / Notes"
        />

        <textarea
          {...register("remarks")}
          className="w-1/2 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
          rows={2}
          placeholder="Enter any additional notes, special requirements, or remarks..."
        />
      </div>
    </div>
  );
};

export default InstitutionEditForm;
