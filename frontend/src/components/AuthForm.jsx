import React from "react";
import { Link } from "react-router-dom";

function AuthForm({
  title,
  isRegister,
  formData,
  onChange,
  onSubmit,
  error,
  loading
}) {
  return (
    <div className="auth-card">
      <h2>{title}</h2>

      <form onSubmit={onSubmit} className="form">
        {isRegister && (
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={onChange}
              placeholder="Enter your name"
              required
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={onChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={onChange}
            placeholder="Enter your password"
            required
          />
        </div>

        {error ? <p className="message error-message">{error}</p> : null}

        <button type="submit" className="primary-button" disabled={loading}>
          {loading ? "Please wait..." : title}
        </button>
      </form>

      <p className="auth-switch">
        {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
        <Link to={isRegister ? "/login" : "/register"}>
          {isRegister ? "Login" : "Register"}
        </Link>
      </p>
    </div>
  );
}

export default AuthForm;
