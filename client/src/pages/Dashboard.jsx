import { useEffect, useMemo, useState } from "react";
import { Mail, Trash2, UserPlus, Users } from "lucide-react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

const initialForm = {
  name: "",
  email: "",
  college: "",
  role: "",
  skills: "",
  status: "Applied",
};

const Dashboard = () => {
  const [interns, setInterns] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const stats = useMemo(() => {
    return {
      total: interns.length,
      selected: interns.filter((i) => i.status === "Selected").length,
      shortlisted: interns.filter((i) => i.status === "Shortlisted").length,
      rejected: interns.filter((i) => i.status === "Rejected").length,
    };
  }, [interns]);

  const fetchInterns = async () => {
    try {
      const { data } = await api.get("/interns");
      setInterns(data);
    } catch {
      setError("Failed to load interns");
    }
  };

  useEffect(() => {
    fetchInterns();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAddIntern = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/interns", formData);
      setFormData(initialForm);
      fetchInterns();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add intern");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/interns/${id}`);
      setInterns((prev) => prev.filter((intern) => intern._id !== id));
    } catch {
      setError("Failed to delete intern");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf9]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-emerald-700">
              Intern Management System
            </p>
            <h1 className="mt-2 text-3xl font-bold text-gray-950">
              Intern Dashboard
            </h1>
            <p className="mt-2 text-gray-600">
              Add, track, and manage intern applications from one place.
            </p>
          </div>

          <div className="rounded-xl bg-gray-950 px-5 py-3 text-sm font-medium text-white">
            Secure JWT Protected Dashboard
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <section className="mt-8 grid gap-4 md:grid-cols-4">
          <StatCard title="Total Interns" value={stats.total} />
          <StatCard title="Selected" value={stats.selected} />
          <StatCard title="Shortlisted" value={stats.shortlisted} />
          <StatCard title="Rejected" value={stats.rejected} />
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[420px_1fr]">
          <form
            onSubmit={handleAddIntern}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
                <UserPlus size={22} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-950">
                  Add Intern
                </h2>
                <p className="text-sm text-gray-500">
                  Fill intern profile details below.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rohan Verma"
              />

              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="rohan@example.com"
              />

              <Input
                label="College"
                name="college"
                value={formData.college}
                onChange={handleChange}
                placeholder="VIT Bhopal"
              />

              <Input
                label="Role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Full Stack Developer Intern"
              />

              <Input
                label="Skills"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="React, Node.js, MongoDB"
              />

              <label className="block">
                <span className="text-sm font-medium text-gray-700">
                  Status
                </span>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-emerald-600"
                >
                  <option>Applied</option>
                  <option>Shortlisted</option>
                  <option>Selected</option>
                  <option>Rejected</option>
                </select>
              </label>

              <Button type="submit" disabled={loading} className="w-full">
                {loading ? "Adding Intern..." : "Add Intern"}
              </Button>
            </div>
          </form>

          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
              <div>
                <h2 className="text-xl font-semibold text-gray-950">
                  Intern Records
                </h2>
                <p className="text-sm text-gray-500">
                  All interns created by your account.
                </p>
              </div>
              <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
                <Users size={22} />
              </div>
            </div>

            {interns.length === 0 ? (
              <div className="p-10 text-center">
                <p className="font-medium text-gray-800">No interns added yet</p>
                <p className="mt-1 text-sm text-gray-500">
                  Add your first intern using the form.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left">
                  <thead className="bg-gray-50 text-sm text-gray-500">
                    <tr>
                      <th className="px-6 py-4">Intern</th>
                      <th className="px-6 py-4">College</th>
                      <th className="px-6 py-4">Role</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {interns.map((intern) => (
                      <tr key={intern._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <p className="font-semibold text-gray-900">
                            {intern.name}
                          </p>
                          <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                            <Mail size={14} />
                            {intern.email}
                          </p>
                          <p className="mt-2 text-xs text-gray-500">
                            {intern.skills?.join(", ")}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-700">
                          {intern.college}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-700">
                          {intern.role}
                        </td>

                        <td className="px-6 py-4">
                          <StatusBadge status={intern.status} />
                        </td>

                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDelete(intern._id)}
                            className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                          >
                            <Trash2 size={15} />
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

const Input = ({ label, ...props }) => (
  <label className="block">
    <span className="text-sm font-medium text-gray-700">{label}</span>
    <input
      required
      className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-emerald-600"
      {...props}
    />
  </label>
);

const StatCard = ({ title, value }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <p className="text-sm text-gray-500">{title}</p>
    <h3 className="mt-2 text-3xl font-bold text-gray-950">{value}</h3>
  </div>
);

const StatusBadge = ({ status }) => {
  const styles = {
    Applied: "bg-blue-50 text-blue-700",
    Shortlisted: "bg-yellow-50 text-yellow-700",
    Selected: "bg-emerald-50 text-emerald-700",
    Rejected: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
};

export default Dashboard;