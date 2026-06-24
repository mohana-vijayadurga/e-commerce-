import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 Cart Page</h1>

      <h3>Dell Inspiron 15 - ₹45,990</h3>
      <h3>Lenovo IdeaPad Slim 3 - ₹43,990</h3>

      <h2>Total: ₹89,980</h2>

      <button onClick={() => navigate("/checkout")}>
        Proceed To Checkout
      </button>
    </div>
  );
}

export default Cart;