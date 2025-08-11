//Select DOM Elements (const instead of let)
const userInfo = document.querySelector("#userInfo");
const user = document.querySelector("#user");
const links = document.querySelector("#links");
const logOutBtn = document.querySelector("#logOut");
const storedUserName = localStorage.getItem("userName"); // Get stored user name

if (storedUserName) {
  if (links) links.remove();
  if (user) {
    user.style.display = "block";
    user.innerHTML = `<span class="custom-welcome">Welcome ${storedUserName}</span>`;
  }
  if (userInfo) userInfo.style.display = "flex";
}

// Add logout event
if (logOutBtn) {
  logOutBtn.addEventListener("click", handleLogout);
}

// Handle logout
function handleLogout() {
  localStorage.clear();
  setTimeout(() => {
    window.location = "login.html";
  }, 500);
}
