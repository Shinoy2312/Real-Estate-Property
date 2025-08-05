import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../Context/UserContext";
import { Link } from "react-router-dom";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  // const { setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const { setUser, setRole } = useContext(UserContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("http://localhost:8000/user/login", {
        email,
        password,
      });

      const { access_token, result } = response.data;
      localStorage.setItem("access_token", access_token);
      localStorage.setItem("role", result.role);
      localStorage.setItem("userId", result.userId);
      setRole(result.role);
      // Fetch user data and update context
      const userResponse = await axios.post(
        "http://localhost:8000/user/profileview",
        {},
        { headers: { Authorization: `Bearer ${access_token}` } }
      );

      setUser(userResponse.data.data);
      if (result.role==="client") {
        navigate("/")
        
      }else{
        navigate("/dashboard/home");

      }
    } catch (error) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="p-3 max-w-lg mx-auto mt-[150px] ">
      <h1 className="text-3xl text-center font-semibold my-7">Sign In</h1>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@.com ..."
          className="border p-3 rounded-lg"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password..."
          className="border p-3 rounded-lg"
          required
        />
        <button className="bg-slate-700 text-white p-3 rounded-lg uppercase hover:opacity-95">
          Sign In
        </button>
      </form>
      <div className="flex gap-2 mt-5">
      <p>Have an Account ?</p>
      <Link to={"/sign-up"}>
      <span className="text-blue-700">Sign Up</span>
      </Link>

    </div>
    </div>
  );
}

export default SignIn;
