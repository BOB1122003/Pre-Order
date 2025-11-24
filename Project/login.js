// const wrapper = document.querySelector(".wrapper");
// const toRegisterBtn = document.querySelector("#toRegister");
// const toLoginBtn = document.querySelector("#toLogin");

// toRegisterBtn.addEventListener("click", (e) => {
//   e.preventDefault(); // กันรีเฟรชหน้า
//   wrapper.classList.add("active");
// });

// toLoginBtn.addEventListener("click", (e) => {
//   e.preventDefault();
//   wrapper.classList.remove("active");
// });

// function showRegister() {
//   document.getElementById("loginForm").classList.add("hidden");
//   document.getElementById("registerForm").classList.remove("hidden");
// }

// function showLogin() {
//   document.getElementById("registerForm").classList.add("hidden");
//   document.getElementById("loginForm").classList.remove("hidden");
// }
const wrapper = document.querySelector(".wrapper");
const toRegisterBtn = document.querySelector("#toRegister");
const toLoginBtn = document.querySelector("#toLogin");

toRegisterBtn.addEventListener("click", (e) => {
  e.preventDefault();
  wrapper.classList.add("active");
});

toLoginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  wrapper.classList.remove("active");
});