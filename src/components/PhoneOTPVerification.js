// src/components/PhoneOTPVerification.js
import { useState } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../firebase";

function PhoneOTPVerification() {
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [confirmation, setConfirmation] = useState(null);

    const sendOTP = async () => {
        try {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", { size: "invisible" });
            const confirmationResult = await signInWithPhoneNumber(auth, phone, window.recaptchaVerifier);
            setConfirmation(confirmationResult);
            alert("OTP Sent!");
        } catch (error) {
            alert("Error sending OTP: " + error.message);
        }
    };

    const verifyOTP = async () => {
        try {
            await confirmation.confirm(otp);
            alert("Phone Verified Successfully!");
        } catch (error) {
            alert("Invalid OTP");
        }
    };

    return (
        <div>
            <h2>Phone OTP Verification</h2>
            <input type="text" placeholder="Enter Phone Number" onChange={(e) => setPhone(e.target.value)} />
            <button onClick={sendOTP}>Send OTP</button>
            <div id="recaptcha-container"></div>

            <input type="text" placeholder="Enter OTP" onChange={(e) => setOtp(e.target.value)} />
            <button onClick={verifyOTP}>Verify OTP</button>
        </div>
    );
}

export default PhoneOTPVerification;
