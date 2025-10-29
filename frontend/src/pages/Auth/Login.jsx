import React, { useState } from "react";
import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./Singup.css";
import { useNavigate } from "react-router-dom";
import { apiConnector } from "../../services/apiConnector";
import { userApi } from "../../services/apis";
import { useEffect } from "react";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setToken } from "../../slice/authSlice";
import { setProfile } from "../../slice/profileSlice";
import { useSelector } from "react-redux";

export default function Login() {
    const dispatch = useDispatch();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.profile);

    useEffect(() => {
        document.title = "Login - Time Table Maker";
    }, []);

    const handleEvent = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            alert("Please fill in all fields");
            return;
        }
        try {
            // console.log("userdata before", user);
            const response = await apiConnector("POST", userApi.Login, { email, password });
            if (!response.data.success) {
                toast.error(response.data.message);
                return;
            }

            localStorage.setItem("token", response.data.token);
            dispatch(setToken(response.data.token));
            dispatch(setProfile(response.data.user));
            toast.success("Login successful");
            console.log("Login successful");
            console.log(response.data);
            // console.log("userdata after", user);
            navigate("/dashboard");
        } catch (error) {
            console.error("Login failed:", error);
            alert("Login failed. Please try again.");
        }
    }

    return (

        <div className="login-card">
            <div className="login-logo">
                <FontAwesomeIcon icon={faInfoCircle} size="2x" style={{ color: "#3b82f6" }} />
            </div>
            <h2 className="login-title">Time Table Maker</h2>
            <p className="login-subtitle">Sign in to manage your schedules and timetables</p>
            <form className="login-form" onSubmit={(e) => {
                handleEvent(e);
            }}>
                <label>
                    Email
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </label>
                <label>
                    Password
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </label>
                <button className="login-btn" type="submit">
                    Login
                </button>
                <div className="forgot-password">
                    <a href="#">Forgot password?</a>
                </div>
            </form>
        </div>
    );
}
