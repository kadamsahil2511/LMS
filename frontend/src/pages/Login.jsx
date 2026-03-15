import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSuccess = async (response) => {
    const res = await login(response.credential);
    if (res.success) {
      navigate("/dashboard");
    } else {
      alert(res.error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo-section">
          <GraduationCap size={48} className="text-primary" />
          <h1>EduGuard</h1>
          <p>School Management System</p>
        </div>
        <div className="auth-section">
          <h2>Welcome Back</h2>
          <p>Please sign in with your Google account</p>
          <div className="google-btn-wrapper">
            <GoogleLogin onSuccess={handleSuccess} onError={() => alert("Login Failed")} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
