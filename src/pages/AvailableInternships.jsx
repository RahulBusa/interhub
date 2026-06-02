import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const internships = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Developer Intern",
    stipend: "₹25,000/month",
    location: "Remote",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "AI/ML Intern",
    stipend: "₹30,000/month",
    location: "Hyderabad",
  },
  {
    id: 3,
    company: "Amazon",
    role: "Backend Intern",
    stipend: "₹20,000/month",
    location: "Bangalore",
  },
  {
    id: 4,
    company: "Infosys",
    role: "Software Developer Intern",
    stipend: "₹15,000/month",
    location: "Pune",
  },
  {
    id: 5,
    company: "TCS",
    role: "Java Developer Intern",
    stipend: "₹18,000/month",
    location: "Mumbai",
  },
  {
    id: 6,
    company: "Wipro",
    role: "Cloud Computing Intern",
    stipend: "₹22,000/month",
    location: "Chennai",
  },
];

const AvailableInternships = () => {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 min-h-screen bg-slate-100 p-8">

        <h1 className="text-4xl font-bold mb-2">
          Available Internships
        </h1>

        <p className="text-gray-600 mb-8">
          Explore and apply for internship opportunities.
        </p>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search internships..."
            className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Internship Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {internships.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300"
            >
              <h2 className="text-xl font-bold mb-2">
                {item.role}
              </h2>

              <p className="text-blue-600 font-semibold mb-3">
                {item.company}
              </p>

              <p className="mb-2">
                📍 {item.location}
              </p>

              <p className="text-green-600 font-bold mb-4">
                💰 {item.stipend}
              </p>

              <Link to="/apply">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
                  Apply Now
                </button>
              </Link>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default AvailableInternships;