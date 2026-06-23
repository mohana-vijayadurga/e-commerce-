import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>E-Commerce</h1>
        <h2>Login</h2>

        <input type="email" placeholder="Enter Email" />
        <input type="password" placeholder="Enter Password" />

        <button onClick={() => navigate("/home")}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;