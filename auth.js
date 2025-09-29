let isSignup = false;

function toggleForm() {
  isSignup = !isSignup;
  document.getElementById("formTitle").textContent = isSignup ? "📝 Signup" : "🔐 Login";
  document.getElementById("signupFields").style.display = isSignup ? "block" : "none";
  document.getElementById("toggleText").textContent = isSignup ? "Already have an account?" : "Don't have an account?";
}

function handleSubmit() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (isSignup) {
    const name = document.getElementById("name").value.trim();
    const imageFile = document.getElementById("image").files[0];

    if (!name || !email || !password || !imageFile) {
      alert("Please fill all fields and upload an image.");
      return;
    }

    const reader = new FileReader();
    reader.onload = function () {
      const imageData = reader.result;
      const user = { name, email, password, image: imageData };
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("loggedIn", "true"); // ✅ Added here
      alert("Signup successful!");
      showProfile(user);
    };
    reader.readAsDataURL(imageFile);
  } else {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email === email && user.password === password) {
      localStorage.setItem("loggedIn", "true"); // ✅ Added here
      alert("Login successful!");
      showProfile(user);
    } else {
      alert("Invalid credentials.");
    }
  }
}

function showProfile(user) {
  document.body.innerHTML = `
    <div class="auth-wrapper">
      <h2>👤 Profile</h2>
      <img src="${user.image}" style="width:100px;height:100px;border-radius:50%;object-fit:cover;margin-bottom:15px;" />
      <p><strong>Name:</strong> ${user.name}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <button onclick="goHome()">🏠 Go to Home</button>
      <button onclick="logout()">🚪 Logout</button>
    </div>
  `;
}

function goHome() {
  window.location.href = "index.html"; // Replace with your actual home page
}

function logout() {
  localStorage.removeItem("loggedIn");
  location.reload();
}

