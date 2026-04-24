import { Link, useNavigate } from "react-router-dom";
import { Users } from "lucide-react";
import Button from "./Button";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-gray-900">
          <span className="rounded-lg bg-emerald-600 p-2 text-white">
            <Users size={20} />
          </span>
          InternHub
        </Link>

        <div className="flex items-center gap-4">
          {token ? (
            <>
              <Link to="/dashboard" className="text-sm font-medium text-gray-700">
                Dashboard
              </Link>
              <Button onClick={handleLogout}>Logout</Button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-gray-700">
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;