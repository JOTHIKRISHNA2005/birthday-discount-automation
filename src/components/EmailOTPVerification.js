// src/components/EmailOTPVerification.js
import { useState } from "react";
import { sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";
import { auth } from "../firebase";

function EmailOTPVerification() {
    const [email, setEmail] = useState("");

    const sendEmailOTP = async () => {
        try {
            const actionCodeSettings = {
                url: window.location.href, // Redirect URL
                handleCodeInApp: true,
            };
            await sendSignInLinkToEmail(auth, email, actionCodeSettings);
            alert("Verification email sent! Check your inbox.");
            localStorage.setItem("emailForSignIn", email);
        } catch (error) {
            alert("Error sending email: " + error.message);
        }
    };

    const verifyEmailOTP = async () => {
        const storedEmail = localStorage.getItem("emailForSignIn");
        if (isSignInWithEmailLink(auth, window.location.href)) {
            await signInWithEmailLink(auth, storedEmail, window.location.href);
            alert("Email Verified Successfully!");
        }
    };

    return (
        <div>
            <h2>Email OTP Verification</h2>
            <input type="email" placeholder="Enter Email" onChange={(e) => setEmail(e.target.value)} />
            <button onClick={sendEmailOTP}>Send Email OTP</button>
            <button onClick={verifyEmailOTP}>Verify Email</button>
        </div>
    );
}

export default EmailOTPVerification;
