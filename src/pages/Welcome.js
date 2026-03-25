import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getSession, logoutUser } from "../utils/auth";

export default function Welcome() {
  const navigate = useNavigate();
  const user = getSession();

  useEffect(() => {
    const interval = setInterval(() => {
      const session = getSession();

      if (!session) {
        alert("Session expired!");
        navigate("/");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [navigate]);

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <div>
      <h1>Welcome {user?.name}</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}