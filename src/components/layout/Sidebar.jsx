import React from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaStar, FaUser, FaCog, FaPen } from "react-icons/fa";


const Sidebar = ({ isOpen, onClose }) => {
  const navItems = [
    { to: "/", icon: <FaHome />, label: "My Notes" },
    { to: "/featured", icon: <FaStar />, label: "Featured Notes" },
    { to: "/profile", icon: <FaUser />, label: "Profile" },
    { to: "/settings", icon: <FaCog />, label: "Settings" },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-700
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center p-6 border-b border-neutral-200 dark:border-neutral-700">
            <FaPen className="h-7 w-8 text-blue-600 mr-3" />
            <h1 className="text-xl font-semibold text-neutral-900 dark:text-white">
              NotesApp
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navItems.map(({ to, icon, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400"
                      : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-white"
                  }`
                }
              >
                <span className="h-5 w-5 mr-3">{icon}</span>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
