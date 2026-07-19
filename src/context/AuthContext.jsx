import API from "../api/axios";
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const signup = async (name, email, password) => {
  try {
    const response = await API.post("/users/signup", {
  name: name,
  email: email,
  password: password,
  phone: "",
  department: "",
  image: "",
});

setUser(response.data);
localStorage.setItem("user", JSON.stringify(response.data));

return true;

  }
  catch (error) {
  console.error("Signup Error:", error);

  if (error.response) {
    console.log("Status:", error.response.status);
    console.log("Data:", error.response.data);
  }

  return false;
}
  }
  const login = async (email, password) => {
  try {
    const response = await API.post("/users/login", {
      email,
      password,
    });

    console.log("Login Response:", response.data);

    if (response.data) {
      localStorage.setItem("user", JSON.stringify(response.data));

      console.log("Saved User:", localStorage.getItem("user"));

      setUser(response.data);
      return true;
    }

    return false;
  } catch (error) {
    console.error(error);
    return false;
  }
};


  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);