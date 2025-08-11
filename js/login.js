//Select DOM Elements (const instead of let)
const userName = document.querySelector("#userName");
const password = document.querySelector("#password");
const signInBtn = document.querySelector("#signIn");

// stored values
const storedUserName = localStorage.getItem("userName");
const storedPassword = localStorage.getItem("password");

// when page load focus on userName input
window.onload = () => userName.focus(); //arrow function

// login button Event listener
signInBtn.addEventListener("click", (e) => {
  //arrow function
  e.preventDefault();
  handleLogin();
});

// validation function
function handleLogin() {
  const enteredUsername = userName.value;
  const enteredPassword = password.value;

  // Validate
  if (!enteredUsername || !enteredPassword) {
    alert("Fill Your Data");
  } else {
    if (
      storedUserName?.trim() === enteredUsername.trim() &&
      storedPassword?.trim() === enteredPassword.trim()
    ) {
      setTimeout(() => {
        window.location.href = "index.html";
      }, 500);
    } else {
      alert("Invalid username or password");
    }
  }
}
