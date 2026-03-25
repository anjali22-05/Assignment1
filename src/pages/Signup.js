import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../utils/auth";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    gender: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // important

    console.log(form); // check data before sending

    try {
      await registerUser(form);
      alert("Signup successful!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Signup failed!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Signup</h2>

      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <label>
        Gender:
        <select
          value={form.gender}
          onChange={(e) =>
            setForm({ ...form, gender: e.target.value })
          }
        >
          <option value="">Select</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Prefer Not To Say</option>
        </select>
      </label>

      <button type="submit">Signup</button>

      <p onClick={() => navigate("/")}>Go to Login</p>
    </form>
  );
}