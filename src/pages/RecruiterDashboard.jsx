import Sidebar from "../components/Sidebar";

const RecruiterDashboard = () => {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-slate-100 min-h-screen p-8">

        <h1 className="text-4xl font-bold mb-8">
          Recruiter Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <p className="text-gray-500">Internships Posted</p>
            <h2 className="text-4xl font-bold text-blue-600">
              12
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <p className="text-gray-500">Applications Received</p>
            <h2 className="text-4xl font-bold text-green-600">
              150
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <p className="text-gray-500">Shortlisted</p>
            <h2 className="text-4xl font-bold text-orange-500">
              35
            </h2>
          </div>

        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg mt-8">

          <h2 className="text-2xl font-bold mb-4">
            Recent Applications
          </h2>

          <table className="w-full">

            <thead>
              <tr className="border-b">
                <th className="text-left py-3">Student</th>
                <th className="text-left py-3">Role</th>
                <th className="text-left py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="py-3">Rahul</td>
                <td>Frontend Intern</td>
                <td className="text-green-600">Shortlisted</td>
              </tr>
            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default RecruiterDashboard;