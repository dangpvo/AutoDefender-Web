import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { ASSETS } from "../../assets/assets";
import { supabase } from "../../utils/supabaseClient";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword(form);

      setLoading(false);

      if (error) {
        alert(error.message);
      } else {
        localStorage.setItem("token", data.session.access_token);
        navigate("/");
      }
    } catch (error) {
      setLoading(false);
      console.error(error);
      alert("Invalid login credentials!");
    }
  };

  const handleDemoMode = async () => {
    try {
      setDemoLoading(true);
      const demo = {
        email: import.meta.env.VITE_DEMO_EMAIL,
        password: import.meta.env.VITE_DEMO_PASSWORD,
      };
      const { data, error } = await supabase.auth.signInWithPassword(demo);

      setDemoLoading(false);

      if (error) {
        alert(error.message);
      } else {
        localStorage.setItem("token", data.session.access_token);
        navigate("/");
      }
    } catch (error) {
      setDemoLoading(false);
      console.error(error);
      alert("Oop! Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-img">
          <img src={ASSETS.logo} alt="" />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="login-form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="login-form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              required
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          <div className="login-form-footer">
            <button
              onClick={() => handleDemoMode()}
              type="button"
              className="forgot-password"
            >
              {demoLoading ? "Try Demo..." : "Try Demo"}
            </button>
            <button type="submit" className="login-button">
              {loading ? "Login..." : "Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
