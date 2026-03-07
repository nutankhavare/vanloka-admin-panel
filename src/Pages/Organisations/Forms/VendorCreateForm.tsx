import React from "react";
import { useFormContext } from "react-hook-form";
import InputField from "../../../Components/Form/InputField";
import type { OfficeData } from "../Organisation.types";

const VendorCreateForm: React.FC = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<OfficeData>();

  return (
    <div className="space-y-6">
      <div className="bg-linear-to-r from-purple-50 to-purple-50 border-l-4 border-purple-500 p-2 mt-2 rounded-r-lg shadow-sm">
        <div className="flex gap-2">
          <div className="text-purple-700 text-lg">🏪</div>
          <div>
            <p className="text-xs uppercase font-semibold text-purple-800">
              Vendor Onboarding
            </p>
            <p className="text-xs uppercase text-purple-800 mt-1">
              Fill in all required fields marked with asterisk (*) to complete
              the vendor onboarding process
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <InputField
          label="Vendor Name"
          name="organisation_name"
          register={register}
          errors={errors}
          required
        />

        <InputField
          label="Vendor Email"
          name="organisation_email"
          type="email"
          register={register}
          errors={errors}
          required
        />

        <InputField
          label="Vendor Phone"
          name="organisation_phone"
          register={register}
          errors={errors}
          required
        />

        <InputField
          label="Vendor Address"
          name="address"
          register={register}
          errors={errors}
          required
        />

        <InputField
          label="Domain"
          name="domain"
          register={register}
          errors={errors}
          placeholder="e.g. vendorname"
          required
        />
      </div>
    </div>
  );
};

export default VendorCreateForm;
