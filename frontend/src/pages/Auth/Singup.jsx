import { useState, useEffect } from "react";
import { useRef } from "react";
import { faCheck, faTimes, faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {apiConnector} from "../../services/apiConnector";
import {userApi} from "../../services/apis";
import "./Singup.css";
import { useNavigate } from "react-router-dom";


// const USER_REGEX = /^[A-z][A-z0-9-_]{3,23}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/;

export default function Register() {
  const UserRef = useRef();
  const errRef = useRef();
  const navigatory = useNavigate();

  const [user, setUser] = useState(""); // to store username
  const [userName , setUserName] = useState("");
  const [validName, setValidName] = useState(false); // to validate username
  const [userFocus, setUserFocus] = useState(false); // to set focus on input field

  const [pwd, setPwd] = useState("");
  const [validPwd, setValidPwd] = useState(false);
  const [pwdFocus, setPwdFocus] = useState(false);

  const [errMsg, setErrMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const Register_URL = "/register";

  const [role, setRole] = useState("");

  const handleEvent = async (e) => {
    e.preventDefault();
    // koi hack karega toh
    const v1 = EMAIL_REGEX.test(user);
    const v2 = PWD_REGEX.test(pwd);
    if (!v1 || !v2) {
      setErrMsg("Invalid Entry");
      return;
    }
    try {
      const response = await apiConnector("POST", userApi.SignUp, { username:userName ,email: user, password: pwd, role: role});
      console.log("Registration successful");
      console.log(response.data);
      setSuccess(true);
      navigatory("/login");
    } catch (err) {
      if (!err?.response) {
        setErrMsg("No Server Response");
      } else {
        setErrMsg("Registration Failed");
      }
    }
  };

  useEffect(() => {
    const result = EMAIL_REGEX.test(user);
    console.log(result);
    console.log(user);
    setValidName(result);
  }, [user]);

  useEffect(() => {
    const result = PWD_REGEX.test(pwd);
    console.log("username",userName);
    console.log(result);
    console.log(pwd);
    setValidPwd(result);
  }, [pwd]);
  useEffect(() => {
    setErrMsg("");
  }, [user, pwd]);
  return (
    <>
      {success ? (
        <section>
          <h1>Success!</h1>
          <p>
            <a href="#">Sign In</a>
          </p>
        </section>
      ) : (
        <div className="login-card">
          <div className="login-logo">
            {/* Use an SVG/icon here */}
            <FontAwesomeIcon icon={faInfoCircle} size="2x" style={{ color: "#3b82f6" }} />
          </div>
          <h2 className="login-title">Time Table Maker</h2>
          <p className="login-subtitle">Sign in to manage your schedules and timetables</p>

          <div className="role-select">
            {["admin", "teacher", "student"].map((r) => (
              <button key={r} className={`role-btn ${role === r ? "selected" : ""}`} type="button" onClick={() => setRole(r)}>
                {r === "admin" && <FontAwesomeIcon style={{ marginRight: "6px" }} />}
                {r}
              </button>
            ))}
          </div>

          <form className="login-form" onSubmit={handleEvent}>
            <label>
              Username
              <input type="text" placeholder="Enter your username" value={userName} onChange={(e) => setUserName(e.target.value)} required />
            </label>
            <label>
              Email
              <input type="email" placeholder="Enter your email" value={user} onChange={(e) => setUser(e.target.value)} required />
            </label>
            <label>
              Password
              <input type="password" placeholder="Enter your password" value={pwd} onChange={(e) => setPwd(e.target.value)} required />
            </label>
            <button className="login-btn" disabled={!role || !validName || !validPwd}>
              Sign Up
            </button>
          </form>
        </div>
      )}
    </>
  );
}
