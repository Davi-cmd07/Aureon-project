/* ========================================= */
/* FORM TOGGLE */
/* ========================================= */

const loginToggle = document.getElementById("loginToggle");
const registerToggle = document.getElementById("registerToggle");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

/* ========================================= */
/* SHOW LOGIN FORM */
/* ========================================= */

loginToggle.addEventListener("click", () => {

    loginToggle.classList.add("active");
    registerToggle.classList.remove("active");

    loginForm.classList.add("active-form");
    registerForm.classList.remove("active-form");

});

/* ========================================= */
/* SHOW REGISTER FORM */
/* ========================================= */

registerToggle.addEventListener("click", () => {

    registerToggle.classList.add("active");
    loginToggle.classList.remove("active");

    registerForm.classList.add("active-form");
    loginForm.classList.remove("active-form");

});