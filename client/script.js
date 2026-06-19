const BASE_URL = "http://localhost:5000/api/auth";

async function registerUser() {
  const fullName = document.getElementById("fullName").value;
  const email = document.getElementById("email").value;
  const mobile = document.getElementById("mobile").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (!fullName || !email || !mobile || !password) {
    message.innerText = "All fields are required";
    return;
  }

  if (password.length < 6) {
    message.innerText = "Password must be at least 6 characters";
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ fullName, email, mobile, password })
    });
    const data = await res.json();

    if (res.ok) {
      message.innerText = data.message;
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } else {
      message.innerText = data.message;
    }
  } catch (error) {
    message.innerText = "Server error";
  }
}

async function loginUser() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const message = document.getElementById("message");

  try {
    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "home.html";
    } else {
      message.innerText = data.message;
    }
  } catch (error) {
    message.innerText = "Server error";
  }
}

window.onload = function () {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    const welcomeText = document.getElementById("welcomeText");
    const navUser = document.getElementById("navUser");

    if (welcomeText) {
      welcomeText.innerText = "Welcome, " + user.fullName;
    }

    if (navUser) {
      navUser.innerText = user.fullName;
    }
  }
};

function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}