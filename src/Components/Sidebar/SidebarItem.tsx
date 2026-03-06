import type { ReactNode } from "react";

interface Props {
  icon: ReactNode;
  label: string;
  active?: boolean;
}

const SidebarItem = ({ icon, label, active }: Props) => {
  return (
    <div
      className={`flex items-center gap-3 px-5 py-3 cursor-pointer text-sm
      ${
        active
          ? "bg-purple-600 text-white rounded-r-lg"
          : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      {icon}
      {label}
    </div>
  );
};

export default SidebarItem;
