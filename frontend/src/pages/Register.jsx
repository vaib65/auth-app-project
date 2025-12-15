import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import InputField from "../components/InputField";
import Button from "../components/Button";
import api from "../api/client";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated} = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/register", {
        name,
        email,
        password,
      });
      if (!response.data?.success) {
        setError(response.data?.message || "Registration failed");
        return;
      }

      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please check your details and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md  w-full max-w-sm space-y-4"
      >
        <h1 className="text-xl font-semibold text-center">Create Account</h1>
        {error && <p className="text-sm text-red-500 text-center">{error}</p>}
        <InputField
          label="Name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your Name"
          required
          autoComplete="name"
        />

        <InputField
          label="Email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your Email"
          required
          autoComplete="email"
        />

        <InputField
          label="password"
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your Password"
          required
          autoComplete="new-password"
        />

        <Button type="submit" disabled={loading}>
          {loading ? "creating Account" : "Register"}
        </Button>

        <p className="text-xs text-center text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-500 hover:underline">
            {" "}
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
