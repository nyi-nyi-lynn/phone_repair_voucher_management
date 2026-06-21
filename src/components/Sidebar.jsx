import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/authContext";

function Sidebar({ isOpen, onClose }) {
  const { role, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    onClose();
  };

  const salesMenuItems = [
    {
      label: "ဘောင်ချာအသစ်ဖွင့်ရန်",
      to: "/sales/create",
    },
    {
      label: "မှတ်တမ်းများကြည့်ရန်",
      to: "/sales/records",
    },
    {
      label: "အကောင့်ထွက်ရန်",
      action: handleLogout,
    },
  ];

  const techMenuItems = [
    {
      label: "ပြုပြင်ရန် တန်းစီဇယား",
      to: "/tech/queue",
    },
    {
      label: "ပြီးစီးခဲ့သော မှတ်တမ်းများ",
      to: "/tech/completed",
    },
    {
      label: "အကောင့်ထွက်ရန် ",
      action: handleLogout,
    },
  ];

  const menuItems = role === "sales" ? salesMenuItems : techMenuItems;

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } md:translate-x-0 md:static md:inset-auto`}
    >
      <div className="flex flex-col h-full">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-blue-600">
            ဖုန်းပြုပြင်ရေးလုပ်ငန်းစဉ် စနစ်
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            {role === "sales" ? "အရောင်းဝန်ထမ်း" : "Service သမား"}
          </p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item, index) =>
            item.to ? (
              <NavLink
                key={index}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <button
                key={index}
                onClick={item.action}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                {item.label}
              </button>
            )
          )}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="md:hidden w-full px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-100 transition-colors"
          >
            ပိတ်ရန် (Close)
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
