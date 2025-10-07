import {
  FiHome,
  FiBriefcase,
  FiMail,
  FiFileText,
  FiSettings,
  FiLifeBuoy,
  FiBell,
  FiSearch,
  FiSend,
  FiX,
  FiChevronDown
} from "react-icons/fi";

function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-white p-6 flex flex-col border-r">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-10">
        <img src="/EaseJob-logo1.jpg" alt="EaseJob Logo" className="w-12 h-auto" />
        <h1 className="text-xl font-semibold text-green-700">EaseJob</h1>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-3 mb-10">
        <img src="https://i.pravatar.cc/60" alt="profile" className="w-12 h-12 rounded-full" />
        <div>
          <p className="font-semibold">Nelson Odoh</p>
          <p className="text-sm text-gray-500">UI/UX Designer</p>
          <button className="text-xs text-green-600 underline">Edit Profile</button>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 flex flex-col gap-3 text-gray-700">
        <a href="#" className="flex items-center gap-3 p-2 rounded hover:bg-gray-100"><FiHome /> Dashboard</a>
        <a href="#" className="flex items-center gap-3 p-2 rounded hover:bg-gray-100"><FiBriefcase /> Browse Jobs</a>
        <a href="#" className="flex items-center gap-3 p-2 rounded hover:bg-gray-100"><FiMail /> Messages</a>
        <a href="#" className="flex items-center gap-3 p-2 rounded hover:bg-gray-100"><FiFileText /> Applications</a>
      </div>

      {/* Bottom items */}
      <div className="mt-auto flex flex-col gap-3">
        <a href="#" className="flex items-center gap-3 p-2 rounded bg-green-50 text-green-700 font-medium"><FiSettings /> Settings</a>
        <a href="#" className="flex items-center gap-3 p-2 rounded hover:bg-gray-100"><FiLifeBuoy /> Support</a>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-white border-b">
      <h2 className="text-xl font-semibold">Settings</h2>
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="pl-10 pr-4 py-2 rounded-full border border-gray-200 text-sm focus:ring-green-500 focus:border-green-500 outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <FiBell className="text-gray-600 cursor-pointer" size={20} />
          <FiChevronDown className="text-gray-500 cursor-pointer" size={18} />
        </div>
      </div>
    </header>
  );
}

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen font-sans text-gray-700">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-gray-50">
        <Header />

        <div className="p-6 space-y-6 max-w-5xl mx-auto">
          {/* Email Update */}
          <div className="bg-white p-6 rounded-lg border shadow-sm">
            <h3 className="font-semibold mb-4">Email Update</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="email" placeholder="Old Email" className="border border-gray-300 rounded-md p-3 focus:ring-green-500 focus:border-green-500" />
              <input type="email" placeholder="New Email" className="border border-gray-300 rounded-md p-3 focus:ring-green-500 focus:border-green-500"/>
            </div>
          </div>

          {/* Change Password */}
          <div className="bg-white p-6 rounded-lg border shadow-sm">
            <h3 className="font-semibold mb-4">Change Password</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input type="password" placeholder="Old Password" className="border border-gray-300 rounded-md p-3 focus:ring-green-500 focus:border-green-500" />
              <input type="password" placeholder="New Password" className="border border-gray-300 rounded-md p-3 focus:ring-green-500 focus:border-green-500" />
              <input type="password" placeholder="Confirm Password" className="border border-gray-300 rounded-md p-3 focus:ring-green-500 focus:border-green-500" />
            </div>
          </div>

          {/* Job Categories */}
          <div className="bg-white p-6 rounded-lg border shadow-sm">
            <h3 className="font-semibold mb-4">Job Categories</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select className="border border-gray-300 rounded-md p-3 focus:ring-green-500 focus:border-green-500">
                <option>Full Time</option>
                <option>Part Time</option>
              </select>
              <input type="text" placeholder="Salary Range Visibility" className="border border-gray-300 rounded-md p-3 focus:ring-green-500 focus:border-green-500" />
              <input type="text" placeholder="Application Auto Save" className="border border-gray-300 rounded-md p-3 focus:ring-green-500 focus:border-green-500" />
              <input type="text" placeholder="Two Factor Authentication" className="border border-gray-300 rounded-md p-3 focus:ring-green-500 focus:border-green-500" />
            </div>
          </div>

          {/* Notification */}
          <div className="bg-white p-6 rounded-lg border shadow-sm">
            <h3 className="font-semibold mb-4">Notification</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Email Alert" className="border border-gray-300 rounded-md p-3 focus:ring-green-500 focus:border-green-500" />
              <input type="text" placeholder="Push Email" className="border border-gray-300 rounded-md p-3 focus:ring-green-500 focus:border-green-500" />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 pt-4">
            <button className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
              Send <FiSend />
            </button>
            <button className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
              Cancel <FiX />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
