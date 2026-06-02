import { useState } from "react";
import Sidebar from "../components/Sidebar";

const ApplyInternship = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);

    setTimeout(() => {
      window.location.href = "/tracking";
    }, 1500);
  };

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-slate-100 min-h-screen p-8">

        <div className="bg-white p-8 rounded-xl shadow-lg max-w-3xl">

          <h1 className="text-3xl font-bold mb-2">
            Apply for Internship
          </h1>

          <p className="text-gray-600 mb-6">
            Complete the form below to submit your application.
          </p>

          <div className="space-y-5">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="College Name"
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="Skills (React, Java, Python...)"
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              placeholder="Why should we hire you?"
              rows="5"
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div>
              <label className="font-semibold block mb-2">
                Upload Resume
              </label>

              <input
                type="file"
                className="w-full border p-2 rounded-lg"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Submit Application
            </button>

            {submitted && (
              <div className="mt-4 p-4 bg-green-100 border border-green-300 rounded-lg">
                <p className="text-green-700 font-semibold">
                  ✅ Application Submitted Successfully!
                </p>

                <p className="text-sm text-green-600 mt-1">
                  Redirecting to Application Tracking...
                </p>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default ApplyInternship;