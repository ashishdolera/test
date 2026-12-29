// Every page except login/register needs a signed-in user
import { auth } from "./auth.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

onAuthStateChanged(auth, user => {
    if (!user) return location.replace("login.html");
    const isAdmin = user.email === ADMIN_EMAIL;
    if (document.body.dataset.admin && !isAdmin) return location.replace("index.html");

    const nav = document.querySelector("nav");
    nav.querySelector('a[href="login.html"]')?.remove();
    if (isAdmin) nav.insertAdjacentHTML("beforeend", '<a href="admin.html">ADMIN</a>');
    nav.insertAdjacentHTML("beforeend", '<a href="#" id="logout">LOGOUT</a>');
    document.getElementById("logout").onclick = async e => {
        e.preventDefault();
        await signOut(auth);
        location.replace("login.html");
    };
    document.getElementById("help")?.remove();
    document.documentElement.style.visibility = "visible";
});
