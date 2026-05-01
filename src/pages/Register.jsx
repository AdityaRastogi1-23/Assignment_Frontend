import { useState } from "react";
import API from "../api/api";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "member",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", form);
      alert("Account created");
      navigate("/login");
    } catch (err) {
      alert("Error creating account");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-[360px]">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" onChange={handleChange} className="w-full mb-3 p-2 border rounded" />
          <input name="email" placeholder="Email" onChange={handleChange} className="w-full mb-3 p-2 border rounded" />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} className="w-full mb-3 p-2 border rounded" />

          <select name="role" onChange={handleChange} className="w-full mb-4 p-2 border rounded">
            <option value="member">Member</option>
            <option value="admin">Admin</option>
          </select>

          <button className="w-full bg-blue-500 hover:bg-blue-600 transition text-white p-2 rounded-lg">
            Register
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Already have account?{" "}
          <Link to="/login" className="text-blue-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;