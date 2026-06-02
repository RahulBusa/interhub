const Register = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-100">

      <div className="bg-white p-8 rounded-xl shadow-xl w-96">

        <h2 className="text-3xl font-bold mb-6">
          Register
        </h2>

        <input
          placeholder="Full Name"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-4"
        />

        <button className="w-full bg-green-600 text-white py-3 rounded-lg">
          Register
        </button>

      </div>

    </div>
  );
};

export default Register;