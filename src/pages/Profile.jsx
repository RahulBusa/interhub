import Sidebar from "../components/Sidebar";

const Profile = () => {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-8 bg-slate-100 min-h-screen">

        <div className="bg-white rounded-xl shadow-lg p-8 max-w-3xl">

          <h1 className="text-3xl font-bold mb-6">
            My Profile
          </h1>

          <div className="space-y-4">

            <input
              className="w-full border p-3 rounded"
              value="Rahul"
              readOnly
            />

            <input
              className="w-full border p-3 rounded"
              value="rahul@email.com"
              readOnly
            />

            <input
              className="w-full border p-3 rounded"
              value="Computer Science"
              readOnly
            />

          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;