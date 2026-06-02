import Sidebar from "../components/Sidebar";

const StudentDashboard = () => {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-slate-100 min-h-screen p-8">

        <h1 className="text-4xl font-bold mb-8">
          Welcome Rahul 👋
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <p className="text-gray-500">
              Applications
            </p>
            <h2 className="text-4xl font-bold">
              12
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <p className="text-gray-500">
              Accepted
            </p>
            <h2 className="text-4xl font-bold text-green-600">
              4
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <p className="text-gray-500">
              Pending
            </p>
            <h2 className="text-4xl font-bold text-orange-500">
              5
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <p className="text-gray-500">
              Rejected
            </p>
            <h2 className="text-4xl font-bold text-red-500">
              3
            </h2>
          </div>

        </div>

      </div>

    </div>
  );
};

export default StudentDashboard;