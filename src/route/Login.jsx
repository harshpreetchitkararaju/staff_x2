import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import { 
  signInWithGoogle, 
  signInWithGithub, 
  loginWithEmailAndPassword, 
  createUserDoc 
} from "../firebase";
import { userinfo } from "../context/Cont_u"; 

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { currentuser, setcurrentuser } = useContext(userinfo);

  const emailLogin = async () => {
    try {
      const userCredential = await loginWithEmailAndPassword(email, password);
      if (userCredential?.user) {
        await createUserDoc(userCredential.user);
        setcurrentuser?.(userCredential.user);
        navigate("/home");
      }
    } catch (error) {
      console.error(error);
      alert(error.message || "Login failed");
    }
  };

  const googleLogin = async () => {
    try {
      const result = await signInWithGoogle();
      if (result?.user) {
        await createUserDoc(result.user);
        setcurrentuser?.(result.user);
        navigate("/home");
      }
    } catch (error) {
      console.error(error);
      alert(error.message || "Google login failed");
    }
  };

  const githubLogin = async () => {
    try {
      const result = await signInWithGithub();
      if (result?.user) {
        await createUserDoc(result.user);
        setcurrentuser?.(result.user);
        navigate("/home");
      }
    } catch (error) {
      console.error(error);
      alert(error.message || "GitHub login failed");
    }
  };

  return (
    <div className="login-center">
      <h1>Login</h1>
      <form onSubmit={(e) => e.preventDefault()}>
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required
        /><br />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required
        /><br />
        <button type="button" onClick={emailLogin}>Login</button><br />
        <button type="button" onClick={googleLogin}>Continue with Google</button><br />
        <button type="button" onClick={githubLogin}>Continue with GitHub</button><br />
        <Link to="/signup" className="signup-link">Sign up</Link>
      </form>
    </div>
  );
}
 
export default Login;
