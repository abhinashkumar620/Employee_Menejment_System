import React, { useEffect, useState } from "react";

const Header = ({ data, onLogout }) => {
  const [username, setUsername] = useState("Admin");
//  console.log(onLogout);
  useEffect(() => {
    if (data?.firstName) {
      setUsername(data.firstName);
    } else {
      const stored = JSON.parse(localStorage.getItem("loggedInUser"));
      if (stored?.role === "admin") {
        setUsername("Admin");
      }
    }
  }, [data]);

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-xl font-medium">
        Hello <br />
        {username} 👌
      </h1>
      <button
        onClick={onLogout}
        className="bg-red-400 font-bold text-white hover:bg-red-500 px-3 py-1 rounded-lg"
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;
