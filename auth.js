
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    updateProfile,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// Your Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyBupHBcP21LH_e-y4qbeLJf4K3MFrqhf3Y",
    authDomain: "my-cinema-e3889.firebaseapp.com",
    projectId: "my-cinema-e3889",
    storageBucket: "my-cinema-e3889.firebasestorage.app",
    messagingSenderId: "601566911378",
    appId: "1:601566911378:web:9fe2e687700b4eb881ff4b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// REGISTER SYSTEM
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("authMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            return;
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(userCredential.user, {
                displayName: name
            });

            message.textContent = "Account created successfully!";
            window.location.href = "index.html";

        } catch (error) {
            console.error(error);

            if (error.code === "auth/email-already-in-use") {
                message.textContent = "This email is already registered.";
            } else if (error.code === "auth/weak-password") {
                message.textContent = "Password must be at least 8 characters.";
            } else if (error.code === "auth/invalid-email") {
                message.textContent = "Please enter a valid email.";
            } else {
                message.textContent = "Registration failed. Please try again.";
            }
        }
    });
}

// LOGIN SYSTEM
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        try {
            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            message.textContent = "Login successful! Welcome " +
                (userCredential.user.displayName || "User");

            setTimeout(() => {
                window.location.href = "index.html";
            }, 1500);

        } catch (error) {
            console.error(error);

            if (
                error.code === "auth/invalid-credential" ||
                error.code === "auth/user-not-found" ||
                error.code === "auth/wrong-password"
            ) {
                message.textContent = "Invalid email or password!";
            } else {
                message.textContent = "Login failed. Please try again.";
            }
        }
    });
}
