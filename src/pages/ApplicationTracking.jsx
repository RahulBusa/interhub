import Sidebar from "../components/Sidebar";

const ApplicationTracking = () => {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 min-h-screen bg-slate-100 p-8">

        <h1 className="text-4xl font-bold mb-8">
          Application Tracking
        </h1>

        <div className="bg-white rounded-xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-6">
            Frontend Developer Intern
          </h2>

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <div className="w-5 h-5 rounded-full bg-green-500"></div>
              <p>Application Submitted</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-5 h-5 rounded-full bg-green-500"></div>
              <p>Under Review</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-5 h-5 rounded-full bg-yellow-500"></div>
              <p>Interview Scheduled</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-5 h-5 rounded-full bg-gray-300"></div>
              <p>Final Selection</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ApplicationTracking;