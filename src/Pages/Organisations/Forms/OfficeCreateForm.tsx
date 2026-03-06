// src/components/organisations/forms/OfficeCreateForm.tsx
import { useState, useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";

// Icons
import {
  FaBuilding,
  FaFileAlt,
  FaMapMarkerAlt,
  FaUserTie,
  FaCogs,
  FaLock,
  FaStickyNote,
  FaCheck
} from "react-icons/fa";
import { MdWarning } from "react-icons/md";

// Components
import InputField from "../../../Components/Form/InputField";
import FileInputField from "../../../Components/Form/FileInputField";
import SelectField from "../../../Components/Form/SelectField";
import LoadingSpinner from "../../../Components/UI/LoadingSpinner";

// Services & Context
import adminApi from "../../../Services/ApiService";
import { useAlert } from "../../../Context/AlertContext";

// Types
import type { OfficeData } from "../Organisation.types";
import type { Plan } from "../../Plans/Plan.types";
import type { FormDropdown, StateDistrict } from "../../../Types/Index";
import DaysCheckboxGroup from "../../../Components/Form/DaysCheckboxGroup";

const OfficeCreateForm = () => {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<OfficeData>();

  const { showAlert } = useAlert();

  // Data State
  const [plans, setPlans] = useState<Plan[]>([]);
  const [organisationTypes, setOrganisationTypes] = useState<FormDropdown[]>([]);
  const [registrationTypes, setRegistrationTypes] = useState<FormDropdown[]>([]);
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
        const [
          plansRes,
          orgTypesRes,
          regTypesRes,
          statesRes,
        ] = await Promise.all([
          adminApi.get("/plans-by-type?type=office"),
          adminApi.get(`/masters/forms/dropdowns/fields?type=office&field=organisation_type`),
          adminApi.get(`/masters/forms/dropdowns/fields?type=office&field=registration_type`),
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
        setValue('district', '');
        return;
      }

      try {
        const response = await adminApi.get(`/masters/forms/dropdowns/districts/${selectedState}`);
        setDistricts(response.data || []);
        setValue('district', ''); // Reset district when state changes
      } catch (err) {
        console.error("Error loading districts", err);
        setDistricts([]);
      }
    };

    fetchDistricts();
  }, [selectedState, setValue]);

  if (loading) return <div className="p-10 flex justify-center"><LoadingSpinner /></div>;

  return (
    <div className="space-y-4">
      <div className="bg-linear-to-r from-amber-50 to-amber-50 border-l-4 border-amber-500 p-2 mt-2 rounded-r-lg shadow-sm">
        <div className="flex gap-2">
          <FaCheck className="text-blue-700" size={16} />
          <div>
            <p className="text-xs uppercase font-semibold text-blue-800">Add Organisation Details</p>
            <p className="text-xs uppercase text-blue-800 mt-1">
              compulsory fill required (*) fields
            </p>
          </div>
        </div>
      </div>

      {/* 1. Basic Information */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-blue-50 px-6 py-4 border-b border-blue-100 flex items-center gap-3">
          <div className="p-2 bg-white text-blue-600 rounded-lg shadow-sm border border-blue-100">
            <FaBuilding size={16} />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-sm">Basic Information</h3>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
            options={organisationTypes.map(d => ({ label: d.value, value: d.value }))}
          />

          <SelectField
            label="Registration Type"
            name="registration_type"
            register={register}
            errors={errors}
            options={registrationTypes.map(d => ({ label: d.value, value: d.value }))}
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
            label="organisation Email"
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
            options={plans.map(p => ({ label: p.name, value: p.id }))}
            required
          />
        </div>
      </div>

      {/* 2. Operational Details */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2 bg-white text-slate-600 rounded-lg shadow-sm border border-slate-200">
            <FaCogs size={16} />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-sm">Operational Metrics</h3>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <InputField label="Total Employees" name="number_of_employees" type="number" register={register} errors={errors} />
          <InputField label="Total Vehicles" name="number_of_vehicles" type="number" register={register} errors={errors} />
          {/* <InputField label="Total Travellers" name="number_of_travellers" type="number" register={register} errors={errors} /> */}
          <InputField label="GPS Devices" name="number_of_gps" type="number" register={register} errors={errors} />
          <InputField label="Beacons Devices" name="number_of_beacons" type="number" register={register} errors={errors} />
          <InputField label="Shifts" name="shifts" type="number" register={register} errors={errors} />
          <InputField label="Branches" name="units_branches" type="number" register={register} errors={errors} />
          <InputField label="Working Hours" name="working_hours" type="number" register={register} errors={errors} />
          <div className="col-span-4">
            <DaysCheckboxGroup
              name="working_days"
              control={control}
              errors={errors}
              label="Working Days"
            />
          </div>
        </div>
      </div>

      {/* 3. Address Details */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2 bg-white text-red-500 rounded-lg shadow-sm border border-slate-200">
            <FaMapMarkerAlt size={16} />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-sm">Address Details</h3>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="">
            <InputField label="Address Line 1" name="address_line_1" register={register} errors={errors} required />
          </div>
          <InputField label="Address Line 2" name="address_line_2" register={register} errors={errors} />

          <SelectField
            label="State"
            name="state"
            register={register}
            errors={errors}
            options={states.map(s => ({ label: s.state, value: s.state }))}
            required
          />

          <SelectField
            label="District"
            name="district"
            register={register}
            errors={errors}
            options={districts.map(d => ({ label: d.district, value: d.district }))}
            disabled={!selectedState}
            required
          />

          <InputField label="City" name="city" register={register} errors={errors} required />
          <InputField label="Pincode" name="pin_code" register={register} errors={errors} required />
          <InputField label="Landmark" name="landmark" register={register} errors={errors} />
        </div>
      </div>

      {/* 4. Contact Persons */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2 bg-white text-indigo-500 rounded-lg shadow-sm border border-slate-200">
            <FaUserTie size={16} />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-sm">Contact Persons</h3>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Primary */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-blue-600 uppercase border-b border-blue-100 pb-2">Primary Contact</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label="Full Name" name="primary_person_name" register={register} errors={errors} required />
              <InputField label="Email" name="primary_person_email" type="email" register={register} errors={errors} required />
              <InputField label="Phone 1" name="primary_person_phone_1" register={register} errors={errors} required />
              <InputField label="Phone 2" name="primary_person_phone_2" register={register} errors={errors} />
            </div>
          </div>

          {/* Secondary */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-green-600 uppercase border-b border-green-100 pb-2">Secondary Contact</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label="Full Name" name="secondary_person_name" register={register} errors={errors} />
              <InputField label="Email" name="secondary_person_email" type="email" register={register} errors={errors} />
              <InputField label="Phone 1" name="secondary_person_phone_1" register={register} errors={errors} />
              <InputField label="Phone 2" name="secondary_person_phone_2" register={register} errors={errors} />
            </div>
          </div>
        </div>
      </div>

      {/* 5. Login Credentials */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2 bg-white text-amber-500 rounded-lg shadow-sm border border-slate-200">
            <FaLock size={16} />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-sm">Login Credentials</h3>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Admin Email (Username)" name="email" type="email" register={register} errors={errors} required />
            <InputField label="Password" name="password" type="password" register={register} errors={errors} required />
          </div>

          <div className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-lg flex items-center gap-2 text-amber-800">
            <MdWarning className="shrink-0" />
            <p className="text-xs font-semibold uppercase">Ensure the password is strong and shared securely with the organization admin.</p>
          </div>
        </div>
      </div>

      <div className="bg-linear-to-r from-blue-50 to-blue-50 border-l-4 border-blue-500 p-2  rounded-r-lg shadow-sm">
        <div className="flex gap-2">
          <FaCheck className="text-blue-700" size={16} />
          <div>
            <p className="text-xs uppercase font-semibold text-blue-800">Document Guidelines</p>
            <p className="text-[10px] text-blue-600 mt-1 uppercase">compulsory upload required (*) documents</p>

          </div>
        </div>
      </div>
      {/* 6. Document Uploads */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2 bg-white text-purple-500 rounded-lg shadow-sm border border-slate-200">
            <FaFileAlt size={16} />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-sm">Documents</h3>
        </div>

        <div className="p-6">


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
            <FileInputField label="Registration Certificate" name="registration_certificate_doc" register={register} errors={errors} />
            <FileInputField label="GST Certificate" name="gst_certificate_doc" register={register} errors={errors} />
            <FileInputField label="PAN Card" name="pan_card_doc" register={register} errors={errors} />
            <FileInputField label="UDYAM / MSME Certificate" name="udyam_msme_certificate_doc" register={register} errors={errors} />
            <FileInputField label="Transport Policy" name="transport_policy_doc" register={register} errors={errors} />
            <FileInputField label="Safety SOP" name="safety_sop_doc" register={register} errors={errors} />
            <FileInputField label="Vendor Policy" name="vendor_policy_doc" register={register} errors={errors} />
            <FileInputField label="Driver Vetting Policy" name="driver_vetting_policy_doc" register={register} errors={errors} />
            <FileInputField label="Insurance Certificate" name="insurance_certificate_doc" register={register} errors={errors} />
            <FileInputField label="Subscription Agreement" name="subscription_agreement_doc" register={register} errors={errors} />
            <FileInputField label="Additional Doc" name="additional_doc" register={register} errors={errors} />
          </div>
        </div>
      </div>

      {/* 7. Remarks */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2 bg-white text-slate-500 rounded-lg shadow-sm border border-slate-200">
            <FaStickyNote size={16} />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-sm">Notes</h3>
        </div>
        <div className="p-6">
          <textarea
            {...register("remarks")}
            className="w-1/2 px-4 py-3 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all placeholder:text-slate-400"
            rows={3}
            placeholder="Enter any additional remarks..."
          />
        </div>
      </div>

    </div>
  );
};

export default OfficeCreateForm;