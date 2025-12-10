// // localStorage.getItem(key) returns a string or null.
// // You must JSON.parse() the string before reading properties.
// // Also guard for null before accessing properties (or parse with a fallback object).

import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div
      style={{
        backgroundColor: "black",
        height: "70px",
        textAlign: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "600px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-evenly",
        }}
      >
        <Link to="/" style={{ color: "white" }}>
          Home
        </Link>
        <Link to="/patient" style={{ color: "white" }}>
          Patient
        </Link>
        <Link to="/doctor" style={{ color: "white" }}>
          Doctor
        </Link>
        <Link to="/admin" style={{ color: "white" }}>
          Admin
        </Link>
        <Link to="/login" style={{ color: "white" }}>
          Login
        </Link>
      </div>
    </div>
  );
};
export default Navbar;
