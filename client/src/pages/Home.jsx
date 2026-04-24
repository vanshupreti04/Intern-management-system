import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Database, Users } from "lucide-react";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#f8faf9]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-20">
        <section className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
              Full Stack Intern Management System
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-gray-950 md:text-5xl">
              Manage interns, applications, and status in one clean dashboard.
            </h1>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              InternHub helps teams store intern details, track application
              status, and manage records securely using authentication and a
              proper backend system.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-700"
              >
                Get Started <ArrowRight size={18} />
              </Link>

              <Link
                to="/login"
                className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-800 hover:bg-white"
              >
                Login
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="rounded-2xl bg-gray-950 p-6 text-white">
              <p className="text-sm text-emerald-400">Dashboard Preview</p>
              <h2 className="mt-2 text-2xl font-semibold">Intern Records</h2>

              <div className="mt-6 space-y-4">
                {["Aarav Sharma", "Priya Mehta", "Rohan Verma"].map(
                  (name, index) => (
                    <div
                      key={name}
                      className="flex items-center justify-between rounded-xl bg-white/10 p-4"
                    >
                      <div>
                        <p className="font-medium">{name}</p>
                        <p className="text-sm text-gray-300">
                          Full Stack Developer Intern
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-300">
                        {index === 0 ? "Selected" : "Shortlisted"}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20 grid gap-6 md:grid-cols-3">
          <Feature icon={<ShieldCheck />} title="Secure Auth" />
          <Feature icon={<Database />} title="Database Records" />
          <Feature icon={<Users />} title="Intern Tracking" />
        </section>
      </main>
    </div>
  );
};

const Feature = ({ icon, title }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
    <div className="mb-4 inline-flex rounded-xl bg-emerald-100 p-3 text-emerald-700">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
    <p className="mt-2 text-sm leading-6 text-gray-600">
      Built with a clean full-stack architecture suitable for real project
      submission.
    </p>
  </div>
);

export default Home;