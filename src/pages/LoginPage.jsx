import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validatePhoneNumber } from "../utils/phoneValidation";
import { VALID_PHONE_NUMBER } from "../utils/authConstants";

function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/users" replace />;
  }

  function handlePhoneChange(event) {
    setPhoneNumber(event.target.value);
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationError = validatePhoneNumber(phoneNumber);

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    login();
    const destination = location.state?.from?.pathname ?? "/users";
    navigate(destination, { replace: true });
    setIsSubmitting(false);
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>People Directory</h1>
        <p>This is a demo login. Enter the mock phone number below to sign in.</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="+254712345678"
              className="form-input"
              value={phoneNumber}
              onChange={handlePhoneChange}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "phone-error" : undefined}
            />
            {error && (
              <p id="phone-error" className="form-error" role="alert">
                {error}
              </p>
            )}
          </div>

          <button type="submit" className="primary-button" disabled={isSubmitting}>
            Login
          </button>
        </form>

        <p className="demo-credentials">Demo phone number: {VALID_PHONE_NUMBER}</p>
      </div>
    </div>
  );
}

export default LoginPage;
