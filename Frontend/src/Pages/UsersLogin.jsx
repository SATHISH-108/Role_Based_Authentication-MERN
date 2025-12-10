import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const UsersLogin = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
    role: "Patient",
  });

  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:7001/api/users/login",
        user
      );

      if (response.data.success) {
        const loginUser = response.data.loginUser;
        const role = loginUser.role;
        const token = response.data.userToken;

        toast.success(response.data.message);

        const storedUser = { role, token, user: loginUser };

        if (role === "Patient") {
          localStorage.setItem("patient", JSON.stringify(storedUser));
          navigate("/patient");
        } else if (role === "Doctor") {
          localStorage.setItem("doctor", JSON.stringify(storedUser));
          navigate("/doctor");
        } else if (role === "Admin") {
          localStorage.setItem("admin", JSON.stringify(storedUser));
          navigate("/admin");
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login error");
    }
  };

  return (
    <center>
      <h2>Login</h2>
      <form onSubmit={submitHandler}>
        <div>
          <input
            type="text"
            placeholder="Email"
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
        </div>
        <br />
        <div>
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setUser({ ...user, password: e.target.value })}
          />
        </div>
        <br />
        <div>
          <select
            value={user.role}
            onChange={(e) => setUser({ ...user, role: e.target.value })}
          >
            <option value="Patient">Patient</option>
            <option value="Doctor">Doctor</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <br />
        <button type="submit">Login</button>
      </form>
    </center>
  );
};

export default UsersLogin;
