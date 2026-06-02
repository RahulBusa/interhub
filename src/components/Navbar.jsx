import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-3xl font-bold text-blue-600 cursor-pointer">
            InternHub
          </h1>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">

          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Home
          </Link>

          <Link
            to="/internships"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Internships
          </Link>

          <Link
            to="/dashboard"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Dashboard
          </Link>

          <Link
            to="/register"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Register
          </Link>

          <Link to="/login">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition duration-300">
              Login
            </button>
          </Link>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;