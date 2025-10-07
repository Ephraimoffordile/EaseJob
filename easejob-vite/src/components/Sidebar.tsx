// import React from "react";
// import { NavLink } from "react-router-dom";

// export default function Sidebar() {
//   const linkClass = (isActive: boolean) =>
//     `flex items-center gap-3 p-3 rounded-md ${isActive ? "bg-green-50 text-green-700" : "text-gray-700 hover:bg-gray-100"}`;

//   return (
//     <aside className="w-72 bg-white border-r hidden lg:block">
//       <div className="p-6">
//         <div className="text-2xl font-bold text-green-600">EaseJob</div>
//       </div>
//       <nav className="p-4 space-y-1">
//         <NavLink to="/dashboard" className={({ isActive }) => linkClass(isActive)}>Dashboard</NavLink>
//         <NavLink to="/jobs" className={({ isActive }) => linkClass(isActive)}>Browse Jobs</NavLink>
//         <NavLink to="/messages" className={({ isActive }) => linkClass(isActive)}>Messages</NavLink>
//         <NavLink to="/applications" className={({ isActive }) => linkClass(isActive)}>Applications</NavLink>
//         <NavLink to="/settings" className={({ isActive }) => linkClass(isActive)}>Settings</NavLink>
//         <NavLink to="/support" className={({ isActive }) => linkClass(isActive)}>Support</NavLink>
//       </nav>
//     </aside>
//   );
// }
