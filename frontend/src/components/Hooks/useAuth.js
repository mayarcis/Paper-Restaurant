
import toast from "react-hot-toast";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const useAuth = () => {
  const navigate = useNavigate();

  // Register
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  // Login
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || {}
  );

  const register = ({ userData }) => {
    if (
      !userData.name ||
      !userData.email ||
      !userData.password ||
      !userData.confirmPassword
    ) {
      toast.error("please fill all input fields");
      return;
    }

    if (userData.name.length <= 3 || userData.name.length >= 15) {
      toast.error("Your name must be more than 3 and less than 15 characters");
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(userData.email)) {
      toast.error("invalid email");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{5,}$/;

    if (!passwordRegex.test(userData.password)) {
      toast.error("invalid password");
      return;
    }

    if (userData.password !== userData.confirmPassword) {
      toast.error("Your passwords do not match");
      return;
    }

    const isExit = users.find((user) => user.email === userData.email);

    if (isExit) {
      toast.error("Email already exists, please login");
      return;
    }

    const newUser = {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      role: "user",
      id: Date.now(),
    };

    const newUsers = [...users, newUser];

    setUsers(newUsers);

    localStorage.setItem("users", JSON.stringify(newUsers));

    toast.success("Account created Successfully, You Can Login");

    navigate("/login");
  };

  const login = async({ userData }) => {
    try {
      if (!userData.email || !userData.password) {
        toast.error("please fill all input fields");
        return;
      }

      const isExit = users.find(
        (user) => user.email === userData.email
      );

      if (!isExit) {
        toast.error("You do not have accounts, please Register First");
        return;
      }

      if (isExit.password !== userData.password) {
        toast.error("Password not correct");
        return;
      }

      // Store current user
      setCurrentUser(isExit);

      localStorage.setItem("currentUser", JSON.stringify(isExit));

      toast.success("Login successful");

      // Check user role
      if (isExit.role === "user") {
        navigate("/");
      } else if (isExit.role === "admin") {
        navigate("/admin/dashboard");
      }

    } catch (error) {
      toast.error("Something went wrong");
      //syntax error
      //api error
    }
    finally{
      toast("Always Run")
    }
  };

  const logout = async() => {
    try {
      setCurrentUser({});
      localStorage.removeItem("currentUser");

      toast.success("Logout successful");

      navigate("/");
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return { register, login, currentUser, logout };
};
