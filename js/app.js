document.getElementById("loginForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("loginMessage");

  if (username === "admin" && password === "1234") {
    localStorage.setItem("usuarioActivo", username);
    window.location.href = "dashboard.html";
  } else {
    message.textContent = "Usuario o contraseña incorrectos";
  }
});