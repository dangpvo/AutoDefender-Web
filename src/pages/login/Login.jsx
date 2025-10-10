import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { ASSETS } from "../../assets/assets";
import { supabase } from "../../utils/supabaseClient";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword(form);

      setLoading(false);

      if (error) {
        alert(error.message);
      } else {
        localStorage.setItem("verrpv-token", data.session.access_token);
        navigate("/");
      }
    } catch (error) {
      setLoading(false);
      console.error(error);
      alert("Invalid login credentials!");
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
              onClick={() => navigate("/forgot-password")}
              type="button"
              className="forgot-password"
            >
              Forgot password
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
