import { useState } from "react";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const submit = () => {
    alert(`Password reset link sent to ${email}`);
  };

  return (
    <div>
      <h1>Forgot Password</h1>

      <input
        type="email"
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={submit}>Send Reset Link</button>
    </div>
  );
}

export default ForgotPassword;