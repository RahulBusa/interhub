import { Link } from "react-router-dom";
import {
  FaHome,
  FaBriefcase,
  FaUser,
  FaClipboardList,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-slate-900 text-white p-6 sticky top-0">

      {/* Logo */}
      <Link to="/">
        <h2 className="text-2xl font-bold mb-10 cursor-pointer hover:text-blue-400 transition">
          InternHub
        </h2>
      </Link>

      {/* Navigation */}
      <div className="flex flex-col gap-6">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/internships"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <FaBriefcase />
          Internships
        </Link>

        <Link
          to="/apply"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <FaBriefcase />
          Apply Internship
        </Link>

        <Link
          to="/tracking"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <FaClipboardList />
          Applications
        </Link>

        <Link
          to="/profile"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <FaUser />
          Profile
        </Link>

        <hr className="border-slate-700 my-2" />

        <Link
          to="/"
          className="flex items-center gap-3 text-red-400 hover:text-red-300 transition"
        >
          <FaSignOutAlt />
          Logout
        </Link>

      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-6 text-sm text-gray-400">
        © 2026 InternHub
      </div>

    </div>
  );
};

export default Sidebar;