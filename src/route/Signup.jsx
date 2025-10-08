import React, { useState } from "react";
import { signupWithEmailAndPassword, createUserDoc } from "../firebase";
import { updateProfile } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [contact, setContact] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContact((prev) => ({ ...prev, [name]: value }));
  };

  const usersignup = async () => {
    if (contact.password !== contact.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (contact.password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    try {
      // Create account
      const userCredential = await signupWithEmailAndPassword(
        contact.email,
        contact.password
      );

      // Update Firebase Auth profile
      await updateProfile(userCredential.user, { displayName: contact.username });

      // Save user in Firestore (extra field: username)
      await createUserDoc(userCredential.user, { username: contact.username });

      alert(`Signup successful! Welcome, ${contact.username}`);
      navigate("/login");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        alert("This email is already registered. Try logging in instead.");
      } else if (error.code === "auth/network-request-failed") {
        alert("Network error! Check your internet connection.");
      } else {
        alert(error.message);
      }
      console.error("Signup error:", error.message);
    }
  };

  return (
    <div className="login-center">
      <h1>Sign Up</h1>
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={contact.username}
          onChange={handleChange}
          required
        /><br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={contact.email}
          onChange={handleChange}
          required
        /><br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={contact.password}
          onChange={handleChange}
          required
        /><br />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={contact.confirmPassword}
          onChange={handleChange}
          required
        /><br />
        <button type="button" onClick={usersignup}>Sign Up</button>
      </form>
    </div>
  );
}

export default Signup;
