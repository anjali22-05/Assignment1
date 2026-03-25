const SESSION_TIME = 2 * 60 * 1000; // 2 minutes

export const loginUser = (user) => {
  const session = {
    user,
    expiry: Date.now() + SESSION_TIME,
  };
  localStorage.setItem("session", JSON.stringify(session));
};

export const getSession = () => {
  const session = JSON.parse(localStorage.getItem("session"));
  if (!session) return null;

  if (Date.now() > session.expiry) {
    logoutUser();
    return null;
  }

  return session.user;
};

export const logoutUser = () => {
  localStorage.removeItem("session");
};

export const registerUser = (user) => {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push(user);
  console.log(user);
  localStorage.setItem("users", JSON.stringify(users));
};

export const validateUser = (email, password) => {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  return users.find(
    (u) => u.email === email && u.password === password
  );
};