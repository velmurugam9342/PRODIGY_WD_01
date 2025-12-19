/* TAB SWITCHING */
if (document.getElementById("loginTab")) {
    loginTab.onclick = () => {
        loginTab.classList.add("active");
        signupTab.classList.remove("active");
        loginForm.classList.add("active");
        signupForm.classList.remove("active");
    };

    signupTab.onclick = () => {
        signupTab.classList.add("active");
        loginTab.classList.remove("active");
        signupForm.classList.add("active");
        loginForm.classList.remove("active");
    };
}

/* SIGN UP */
if (document.getElementById("signupForm")) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = signupName.value;
        let email = signupEmail.value;
        let password = signupPassword.value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        if (users.some(u => u.email === email)) {
            alert("Email already exists!");
            return;
        }

        users.push({ name, email, password });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created! Please login.");
        window.location.href = "login.html";
    });
}

/* LOGIN */
if (document.getElementById("loginForm")) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let email = loginEmail.value;
        let password = loginPassword.value;

        let users = JSON.parse(localStorage.getItem("users")) || [];
        let match = users.find(u => u.email === email && u.password === password);

        if (!match) {
            alert("Invalid email or password!");
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(match));
        window.location.href = "home.html";
    });
}

/* SHOW USER ON HOME PAGE */
const logoutBtn = document.getElementById("logoutBtn");
const userName = document.getElementById("userName");

let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser && userName) {
    userName.textContent = "Hi, " + currentUser.name;
}

/* LOGOUT */
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("currentUser");
        window.location.href = "login.html";
    });
}
