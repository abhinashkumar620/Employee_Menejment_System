
import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { setLocalStorage } from "./utils/localStorage";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const authData = useContext(AuthContext);

  useEffect(() => {
    setLocalStorage(); // Set employee & admin in localStorage
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (storedUser?.role === "admin") {
      setUser("Admin");
    } else if (storedUser?.role === "employee") {
      setUser("employee");
      const matchedUser = authData.employees.find(
        (e) => e.email === storedUser.email
      );
      if (matchedUser) {
        setLoggedInUserData(matchedUser);
      }
    }
  }, [authData]);

  const handleLogin = (email, password) => {
    if (email === "admin@me.com" && password === "123") {
      setUser("Admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    } else if (authData) {
      const employee = authData.employees.find(
        (e) => e.email === email && e.password === password
      );
      if (employee) {
        setUser("employee");
        setLoggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", email: employee.email })
        );
      } else {
        alert("Invalid credentials");
      }
    }
  };

  const handleLogout = () => {
    setUser(null);
    setLoggedInUserData(null);
    localStorage.removeItem("loggedInUser");
  };

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}
      {user === "Admin" && <AdminDashboard onLogout={handleLogout} />}
      {user === "employee" && (
        <EmployeeDashboard data={loggedInUserData} onLogout={handleLogout} />
      )}
    </>
  );
};

export default App;
