// DOM Elements - Login
const loginForm = document.getElementById("login-form");
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");
const loginError = document.getElementById("login-error");

// DOM Elements - Signup
const signupForm = document.getElementById("signup-form");
const signupName = document.getElementById("signup-name");
const signupEmail = document.getElementById("signup-email");
const signupPassword = document.getElementById("signup-password");
const signupConfirmPassword = document.getElementById(
  "signup-confirm-password"
);
const signupError = document.getElementById("signup-error");

// DOM Elements - Auth UI
const loginLink = document.getElementById("login-link");
const signupLink = document.getElementById("signup-link");
const logoutLink = document.getElementById("logout-link");
const userInfo = document.getElementById("user-info");
const sectionLink = document.getElementById("section-link");

// Get all registered users from localStorage
function getRegisteredUsers() {
  const users = localStorage.getItem("registeredUsers");
  return users ? JSON.parse(users) : [];
}

// Save registered users to localStorage
function saveRegisteredUsers(users) {
  localStorage.setItem("registeredUsers", JSON.stringify(users));
}

// Check if user is already logged in
function checkAuthStatus() {
  const token = localStorage.getItem("token");
  const currentPath = window.location.pathname;

  if (token) {
    // User is logged in
    if (
      currentPath.includes("login.html") ||
      currentPath.includes("signup.html")
    ) {
      // Redirect to products page if trying to access login/signup while logged in
      window.location.href = "index.html";
    }
  }
  // Removed redirect for non-logged-in users - they can now access section page freely
}

// Handle Login Form Submit
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    loginError.textContent = "";

    const email = loginEmail.value;
    const password = loginPassword.value;

    // Get registered users
    const users = getRegisteredUsers();
    
    // Find user with matching email and password
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      // Generate a simple token (just a timestamp for uniqueness)
      const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Save token and user data
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify({
        name: user.name,
        email: user.email
      }));

      // Redirect to products page after login
      window.location.href = "index.html";
    } else {
      loginError.textContent = "Invalid email or password";
    }
  });
}

// Handle Signup Form Submit
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    signupError.textContent = "";

    // Validate password match
    if (signupPassword.value !== signupConfirmPassword.value) {
      signupError.textContent = "Passwords do not match";
      return;
    }

    // Validate password length
    if (signupPassword.value.length < 6) {
      signupError.textContent = "Password must be at least 6 characters";
      return;
    }

    const name = signupName.value;
    const email = signupEmail.value;
    const password = signupPassword.value;

    // Get registered users
    const users = getRegisteredUsers();

    // Check if email already exists
    if (users.find((u) => u.email === email)) {
      signupError.textContent = "Email already registered";
      return;
    }

    // Add new user
    users.push({
      name: name,
      email: email,
      password: password,
    });

    // Save users
    saveRegisteredUsers(users);

    // Generate a simple token
    const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Save token and user data
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify({
      name: name,
      email: email
    }));

    // Redirect to products page after signup
    window.location.href = "index.html";
  });
}

// Logout function
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  // Redirect to home page after logout
  window.location.href = "index 2.html";
}

// Update UI based on authentication status
function updateAuthUI() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // Update login/logout links visibility
  if (loginLink && signupLink && logoutLink && userInfo) {
    if (token) {
      // User is logged in
      loginLink.parentElement.style.display = "none";
      signupLink.parentElement.style.display = "none";
      logoutLink.parentElement.style.display = "block";
      userInfo.parentElement.style.display = "block";
      userInfo.textContent = `Hello, ${user.name}`;
    } else {
      // User is logged out
      loginLink.parentElement.style.display = "block";
      signupLink.parentElement.style.display = "block";
      logoutLink.parentElement.style.display = "none";
      userInfo.parentElement.style.display = "none";
    }
  }

  // Update section link - always point to index.html regardless of login status
  if (sectionLink) {
    sectionLink.href = "index.html";
  }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  checkAuthStatus();
  updateAuthUI();
});
