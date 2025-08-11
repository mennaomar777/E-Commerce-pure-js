//Select DOM Elements (const instead of let)
const userName = document.querySelector("#userName");
const password = document.querySelector("#password");
const email = document.querySelector("#email");
const signUPBtn = document.querySelector("#signUP");

// when page load focus on userName input
window.onload = () => userName.focus(); //arrow function

// register button Event listener
signUPBtn.addEventListener("click", (e) => {
  //arrow function
  e.preventDefault();
  handleRegister();
});

function handleRegister() {
  const enteredUserName = userName.value;
  const enteredPassword = password.value;
  const enteredEmail = email.value;

  //validation
  if (!enteredUserName || !enteredPassword || !enteredEmail) {
    alert("please Fill The Empty Fields");
  } else {
    localStorage.setItem("userName", enteredUserName);
    localStorage.setItem("password", enteredPassword);
    localStorage.setItem("email", enteredEmail);

    setTimeout(() => {
      window.location = "login.html";
    }, 500);
  }
}
