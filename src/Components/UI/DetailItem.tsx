import React from "react";

interface DetailItemProps {
  label: string;
  value: string | number | undefined | null;
  className?: string;
}

const DetailItem: React.FC<DetailItemProps> = ({
  label,
  value,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:justify-between py-2 ${className}`}
    >
      <span className="text-sm font-medium text-gray-500">{label}:</span>
      <span className="text-sm text-gray-900 mt-1 sm:mt-0">
        {value || "Not provided"}
      </span>
    </div>
  );
};

export default DetailItem;
