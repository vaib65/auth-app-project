import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return (
    <>
      <header className="w-full bg-white shadow-sm px-6 py-3 flex justify-between items-center">
        <Link
          to="/"
          className="text-lg font-semibold text-indigo-600 cursor-pointer"
        >
          AuthApp
        </Link>

        <div className="flex items-center gap-4">
          {isAuthenticated && user ? (
            <>
              <span className="text-sm text-slate-700">
                Hello, <span className="font-semibold">{user.name}</span>
              </span>
              <button
                onClick={handleLogout}
                className="px-3 py-1 rounded-md text-xs bg-red-500 text-white hover:bg-red-600 transition cursor-pointer "
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-indigo-500 hover:underline"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-sm text-indigo-500 hover:underline"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
