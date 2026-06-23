function Login() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Login Page</h1>

      <input
        type="email"
        placeholder="Enter Email"
        style={{ padding: "10px", margin: "10px" }}
      />
      <br />

      <input
        type="password"
        placeholder="Enter Password"
        style={{ padding: "10px", margin: "10px" }}
      />
      <br />

      <button style={{ padding: "10px 20px" }}>
        Login
      </button>
    </div>
  );
}

export default Login;