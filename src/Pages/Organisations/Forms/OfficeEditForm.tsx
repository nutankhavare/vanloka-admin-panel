// src/components/organisations/forms/OfficeEditForm.tsx
import { useState, useEffect, useRef } from "react";
import { useFormContext, useWatch } from "react-hook-form";

// Icons
import {
  FaBuilding,
  FaFileAlt,
  FaMapMarkerAlt,
  FaUserTie,
  FaCogs,
  FaStickyNote,
  FaInfoCircle
} from "react-icons/fa";

// Components
import InputField from "../../../Components/Form/InputField";
import SelectField from "../../../Components/Form/SelectField";
import LoadingSpinner from "../../../Components/UI/LoadingSpinner";

// Services & Context
import adminApi from "../../../Services/ApiService";
import { useAlert } from "../../../Context/AlertContext";

// Types
import type { OfficeData } from "../Organisation.types";
import type { Plan } from "../../Plans/Plan.types";
import type { FormDropdown, StateDistrict } from "../../../Types/Index";
import FileInputField from "../../../Components/Form/FileInputField";
import DaysCheckboxGroup from "../../../Components/Form/DaysCheckboxGroup";

interface OfficeEditFormProps {
  organisationData: OfficeData;
}

const OfficeEditForm = ({ organisationData }: OfficeEditFormProps) => {
  const {
    register,
    control,
    setValue,
    watch,
    getValues,
    reset,
    formState: { errors, isDirty }
  } = useFormContext<OfficeData>();

  const { showAlert } = useAlert();

  // Data State
  const [plans, setPlans] = useState<Plan[]>([]);
  const [organisationTypes, setOrganisationTypes] = useState<FormDropdown[]>([]);
  const [registrationTypes, setRegistrationTypes] = useState<FormDropdown[]>([]);
  const [states, setStates] = useState<StateDistrict[]>([]);
  const [statuses, setStatus] = useState<FormDropdown[]>([]);
  const [districts, setDistricts] = useState<StateDistrict[]>([]);
  const [loading, setLoading] = useState(true);
  const [optionsLoaded, setOptionsLoaded] = useState(false);

  // Refs
  const initialDistrictLoadedRef = useRef(false);

  // Watch for existing document paths
  const existingDocs = {
    pan_card_doc: watch("pan_card_doc"),
    gst_certificate_doc: watch("gst_certificate_doc"),
    registration_certificate_doc: watch("registration_certificate_doc"),
    udyam_msme_certificate_doc: watch("udyam_msme_certificate_doc"),
    transport_policy_doc: watch("transport_policy_doc"),
    safety_sop_doc: watch("safety_sop_doc"),
    vendor_policy_doc: watch("vendor_policy_doc"),
    driver_vetting_policy_doc: watch("driver_vetting_policy_doc"),
    insurance_certificate_doc: watch("insurance_certificate_doc"),
    subscription_agreement_doc: watch("subscription_agreement_doc"),
    additional_doc: watch("additional_doc"),
  };

  // 1. Fetch Dropdown Options
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const [
          plansRes,
          orgTypesRes,
          regTypesRes,
          statesRes,
          statusesRes
        ] = await Promise.all([
          adminApi.get("/plans-by-type?type=office"),
          adminApi.get(`/masters/forms/dropdowns/fields?type=office&field=organisation_type`),
          adminApi.get(`/masters/forms/dropdowns/fields?type=office&field=registration_type`),
          adminApi.get(`/masters/forms/dropdowns/states`),
          adminApi.get(`/masters/forms/dropdowns/fields?type=common&field=status`),

        ]);

        setPlans(plansRes.data.data || []);
        setOrganisationTypes(orgTypesRes.data || []);
        setRegistrationTypes(regTypesRes.data || []);
        setStates(statesRes.data || []);
        setStatus(statusesRes.data || []);

        setOptionsLoaded(true);
      } catch (error) {
        console.error("Error fetching form data:", error);
        showAlert("Failed to load form data", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, [showAlert]);

  // 2. Reset Form
  useEffect(() => {
    if (optionsLoaded && organisationData) {
      reset(organisationData);
    }
  }, [optionsLoaded, organisationData, reset]);

  // 3. Initial District Load

  useEffect(() => {
    const initializeForm = async () => {
      if (!optionsLoaded || !organisationData) return;

      const existingState = organisationData.state;

      // Load districts first if state exists
      if (existingState) {
        try {
          const response = await adminApi.get(`/masters/forms/dropdowns/districts/${existingState}`);
          setDistricts(response.data || []);
          initialDistrictLoadedRef.current = true;
        } catch (err) {
          showAlert("Failed to load districts", "error");
        }
      }

      // Then reset form with all data (including district)
      reset(organisationData);
    };

    initializeForm();
  }, [optionsLoaded, organisationData, reset, showAlert]);

  console.log('Organisation Data:', organisationData);

  // 4. District Cascade on Change
  const selectedState = useWatch({ control, name: "state" });

  useEffect(() => {
    const fetchDistricts = async () => {
      if (!selectedState) {
        setDistricts([]);
        setValue('district', "");
        return;
      }

      try {
        const response = await adminApi.get(`/masters/forms/dropdowns/districts/${selectedState}`);
        setDistricts(response.data || []);

        if (initialDistrictLoadedRef.current) {
          const currentDistrict = getValues("district");
          const districtExists = response.data?.some(
            (d: StateDistrict) => d.district === currentDistrict
          );
          if (!districtExists) {
            setValue('district', '');
          }
        }
      } catch (err) {
        setDistricts([]);
      }
    };

    if (optionsLoaded && selectedState) {
      fetchDistricts();
    }
  }, [selectedState, optionsLoaded, setValue, getValues]);

  if (loading) return <div className="p-10 flex justify-center"><LoadingSpinner /></div>;

  return (
    <div className="space-y-6">

      {/* 0. Info & Dirty State */}
      <div className="flex flex-col gap-2">
        {/* Static Info Banner */}
        <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-3 items-start">
          <FaInfoCircle className="text-blue-600 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-blue-800 uppercase">Editing Office Details</p>
            <p className="text-xs uppercase text-blue-600">Update fields as needed. Leave document uploads empty to keep existing files.</p>
          </div>
        </div>

        {/* Unsaved Changes Warning */}
        {isDirty && (
          <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-center gap-2 animate-pulse">
            <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
            <span className="text-xs font-bold text-amber-800 uppercase">You have unsaved changes</span>
          </div>
        )}
      </div>

      {/* 1. Basic Information */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2 bg-white text-blue-600 rounded-lg shadow-sm border border-slate-200">
            <FaBuilding size={16} />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-sm">Basic Information</h3>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <InputField label="Organisation Name" name="organisation_name" register={register} errors={errors} />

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

          <InputField label="Registration No." name="registration_number" register={register} errors={errors} />
          <InputField label="Registration Date" name="registration_date" type="date" register={register} errors={errors} />
          <InputField label="UDYAM / MSME No." name="udyam_msme_registration_no" register={register} errors={errors} />
          <InputField label="GST Number" name="gst_number" register={register} errors={errors} />
          <InputField label="PAN Number" name="pan_number" register={register} errors={errors} />
          <InputField label="TAN Number" name="tan_number" register={register} errors={errors} />
          <InputField label="Email Address" name="organisation_email" register={register} errors={errors} />
          <InputField label="Phone Number" name="organisation_phone" register={register} errors={errors} />
          <InputField label="Website Domain" name="domain" register={register} errors={errors} placeholder="e.g. company-name" />

          <SelectField
            label="Subscription Plan"
            name="subscription_plan"
            register={register}
            errors={errors}
            options={plans.map(p => ({ label: p.name, value: p.id }))}
          />

          <SelectField
            label="status"
            name="status"
            register={register}
            errors={errors}
            options={statuses.map(p => ({ label: p.value, value: p.value }))}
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
          <InputField label="Employees" name="number_of_employees" type="number" register={register} errors={errors} />
          <InputField label="Vehicles" name="number_of_vehicles" type="number" register={register} errors={errors} />
          {/* <InputField label="Travellers" name="number_of_travellers" type="number" register={register} errors={errors} /> */}
          <InputField label="GPS Devices" name="number_of_gps" type="number" register={register} errors={errors} />
          <InputField label="Beacons" name="number_of_beacons" type="number" register={register} errors={errors} />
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

          <InputField label="Address Line 1" name="address_line_1" register={register} errors={errors} />
          <InputField label="Address Line 2" name="address_line_2" register={register} errors={errors} />

          <SelectField
            label="State"
            name="state"
            register={register}
            errors={errors}
            options={states.map(s => ({ label: s.state, value: s.state }))}
          />

          <SelectField
            label="District"
            name="district"
            register={register}
            errors={errors}
            options={districts.map(d => ({ label: d.district, value: d.district }))}
            disabled={!selectedState}
          />

          <InputField label="City" name="city" register={register} errors={errors} />
          <InputField label="Pincode" name="pin_code" register={register} errors={errors} />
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
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-blue-600 uppercase border-b border-blue-100 pb-2">Primary Contact</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label="Full Name" name="primary_person_name" register={register} errors={errors} />
              <InputField label="Email" name="primary_person_email" type="email" register={register} errors={errors} />
              <InputField label="Phone 1" name="primary_person_phone_1" register={register} errors={errors} />
              <InputField label="Phone 2" name="primary_person_phone_2" register={register} errors={errors} />
            </div>
          </div>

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

      {/* 5. Documents */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2 bg-white text-purple-500 rounded-lg shadow-sm border border-slate-200">
            <FaFileAlt size={16} />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-sm">Update Documents</h3>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6">
          <FileInputField label="Registration Certificate" name="registration_certificate_doc" register={register} errors={errors} existingFile={existingDocs.registration_certificate_doc} />
          <FileInputField label="GST Certificate" name="gst_certificate_doc" register={register} errors={errors} existingFile={existingDocs.gst_certificate_doc} />
          <FileInputField label="PAN Card" name="pan_card_doc" register={register} errors={errors} existingFile={existingDocs.pan_card_doc} />
          <FileInputField label="UDYAM / MSME Certificate" name="udyam_msme_certificate_doc" register={register} errors={errors} existingFile={existingDocs.udyam_msme_certificate_doc} />
          <FileInputField label="Transport Policy" name="transport_policy_doc" register={register} errors={errors} existingFile={existingDocs.transport_policy_doc} />
          <FileInputField label="Safety SOP" name="safety_sop_doc" register={register} errors={errors} existingFile={existingDocs.safety_sop_doc} />
          <FileInputField label="Vendor Policy" name="vendor_policy_doc" register={register} errors={errors} existingFile={existingDocs.vendor_policy_doc} />
          <FileInputField label="Driver Vetting" name="driver_vetting_policy_doc" register={register} errors={errors} existingFile={existingDocs.driver_vetting_policy_doc} />
          <FileInputField label="Insurance Certificate" name="insurance_certificate_doc" register={register} errors={errors} existingFile={existingDocs.insurance_certificate_doc} />
          <FileInputField label="Sub. Agreement" name="subscription_agreement_doc" register={register} errors={errors} existingFile={existingDocs.subscription_agreement_doc} />
          <FileInputField label="Additional Doc" name="additional_doc" register={register} errors={errors} existingFile={existingDocs.additional_doc} />
        </div>
      </div>

      {/* 6. Remarks */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2 bg-white text-slate-500 rounded-lg shadow-sm border border-slate-200">
            <FaStickyNote size={16} />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-sm">Remarks</h3>
        </div>
        <div className="p-6">
          <textarea
            {...register("remarks")}
            className="w-full md:w-2/3 px-4 py-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
            rows={2}
            placeholder="Add any internal notes..."
          />
        </div>
      </div>

    </div>
  );
};

export default OfficeEditForm;