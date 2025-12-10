import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
const UsersRegister = () => {
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "Patient", // default to Patient
  });
  // const [users, setUsers] = useState([]);
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      console.log("user_UsersRegister", user);
      let response = await axios.post(
        "http://localhost:7001/api/users/register",
        user
      );
      console.log("response_usersRegister", response);
      if (response.data.success) {
        toast.success(response.data.message);
        setUser({ ...user, username: "", email: "", password: "", role: "" });
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };
  return (
    <div>
      <form onSubmit={submitHandler}>
        <div>
          <p>Username</p>
          <input
            type="text"
            placeholder="ENTER USERNAME"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
          />
        </div>
        <div>
          <p>Email</p>
          <input
            type="email"
            placeholder="ENTER EMAIL"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
        </div>
        <div>
          <p>Password</p>
          <input
            type="password"
            placeholder="ENTER PASSWORD"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
          />
        </div>
        <div>
          <p>Role</p>
          <select
            onChange={(e) => setUser({ ...user, role: e.target.value })}
            value={user.role}
          >
            <option value="Patient">Patient</option>
            <option value="Doctor">Doctor</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <br />
        <input type="submit" value="Register" />
      </form>
    </div>
  );
};

export default UsersRegister;
