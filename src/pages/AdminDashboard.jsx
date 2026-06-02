import Sidebar from "../components/Sidebar";

const AdminDashboard = () => {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-slate-100 min-h-screen p-8">

        <h1 className="text-4xl font-bold mb-8">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <p>Total Students</p>
            <h2 className="text-4xl font-bold">1200</h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <p>Total Recruiters</p>
            <h2 className="text-4xl font-bold">150</h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <p>Internships</p>
            <h2 className="text-4xl font-bold">300</h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <p>Applications</p>
            <h2 className="text-4xl font-bold">4500</h2>
          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;