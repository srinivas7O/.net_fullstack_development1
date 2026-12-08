// ---------- Helpers ----------
const USERS_KEY = "users";
const CURRENT_KEY = "currentUserEmail";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch (err) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  const email = localStorage.getItem(CURRENT_KEY);
  if (!email) return null;
  return getUsers().find((user) => user.email === email) || null;
}

// Turns a password into a SHA-256 hash so we never store the plain text.
// (Needs Live Server or localhost to work.)
async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function showMessage(element, text, type) {
  element.textContent = text;
  element.className = "message " + type;
}

// ---------- Navigation (show Logout when logged in) ----------
const navLogin = document.getElementById("nav-login");
const navRegister = document.getElementById("nav-register");
const navLogout = document.getElementById("nav-logout");
const currentUser = getCurrentUser();

if (currentUser) {
  navLogin.hidden = true;
  navRegister.hidden = true;
  navLogout.hidden = false;
}

navLogout.addEventListener("click", (event) => {
  event.preventDefault();
  localStorage.removeItem(CURRENT_KEY);
  window.location.href = "index.html";
});

// ---------- Home page ----------
const welcomeTitle = document.getElementById("welcome-title");
const welcomeMessage = document.getElementById("welcome-message");

if (welcomeTitle && welcomeMessage) {
  if (currentUser) {
    welcomeTitle.textContent = "Welcome, " + currentUser.name + "!";
    welcomeMessage.textContent = "You are logged in as " + currentUser.email + ".";
  } else {
    welcomeMessage.textContent = "This is the home page. Please log in or create an account.";
  }
}

// ---------- Register ----------
const registerForm = document.getElementById("register-form");

if (registerForm) {
  const registerMessage = document.getElementById("register-message");

  // Logged-in users don't need this page
  if (currentUser) window.location.href = "index.html";

  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim().toLowerCase();
    const password = document.getElementById("register-password").value;
    const confirm = document.getElementById("register-confirm").value;

    if (name === "") {
      showMessage(registerMessage, "Please enter your name.", "error");
      return;
    }

    if (password !== confirm) {
      showMessage(registerMessage, "Passwords do not match.", "error");
      return;
    }

    const users = getUsers();

    if (users.some((user) => user.email === email)) {
      showMessage(registerMessage, "An account with this email already exists.", "error");
      return;
    }

    try {
      const passwordHash = await hashPassword(password);
      users.push({ name, email, passwordHash });
      saveUsers(users);
    } catch (err) {
      console.error(err);
      showMessage(registerMessage, "Something went wrong. Open the site with Live Server and try again.", "error");
      return;
    }

    showMessage(registerMessage, "Account created! Redirecting to login...", "success");
    registerForm.reset();

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  });
}

// ---------- Login ----------
const loginForm = document.getElementById("login-form");

if (loginForm) {
  const loginMessage = document.getElementById("login-message");

  // Logged-in users don't need this page
  if (currentUser) window.location.href = "index.html";

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    try {
      const passwordHash = await hashPassword(password);
      const user = getUsers().find(
        (u) => u.email === email && u.passwordHash === passwordHash
      );

      if (!user) {
        showMessage(loginMessage, "Wrong email or password.", "error");
        return;
      }

      localStorage.setItem(CURRENT_KEY, user.email);
      showMessage(loginMessage, "Login successful! Redirecting...", "success");

      setTimeout(() => {
        window.location.href = "index.html";
      }, 800);
    } catch (err) {
      console.error(err);
      showMessage(loginMessage, "Something went wrong. Open the site with Live Server and try again.", "error");
    }
  });
}
