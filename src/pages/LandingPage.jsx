import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <>
      <Navbar />

      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white min-h-[80vh]">

        <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center justify-between gap-12">

          <div>
            <h1 className="text-6xl font-bold mb-6">
              Find Your Dream Internship
            </h1>

            <p className="text-xl mb-8">
              Connect with top companies and launch your career.
            </p>

            <Link
              to="/internships"
              className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-slate-100 transition"
            >
              Browse Internships
            </Link>

          </div>

          <div className="text-[180px]">
            💼
          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default LandingPage;