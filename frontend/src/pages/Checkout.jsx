import { useState } from "react";

function Checkout() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order Placed Successfully!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) =>
            setUser({ ...user, name: e.target.value })
          }
        />

        <br /><br />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
        />

        <br /><br />

        <input
          type="text"
          placeholder="Phone Number"
          onChange={(e) =>
            setUser({ ...user, phone: e.target.value })
          }
        />

        <br /><br />

        <textarea
          placeholder="Address"
          onChange={(e) =>
            setUser({ ...user, address: e.target.value })
          }
        />

        <br /><br />

        <h2>Total Bill: ₹89,980</h2>

        <button type="submit">
          Pay Now
        </button>
      </form>
    </div>
  );
}

export default Checkout;