// Form and input selections
const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Error elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

// Password strength elements
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

// Eye icon
const togglePassword = document.getElementById("togglePassword");

/* ---------------- VALIDATION FUNCTIONS ---------------- */

// Name validation
function validateName() {
    if (fullName.value.trim().length < 5) {
        nameError.textContent = "Name must be at least 5 characters";
        return false;
    }
    nameError.textContent = "";
    return true;
}

// Email validation
function validateEmail() {
    if (!email.value.includes("@")) {
        emailError.textContent = "Enter a valid email address";
        return false;
    }
    emailError.textContent = "";
    return true;
}

// Phone validation
function validatePhone() {
    if (
        phone.value.length !== 10 ||
        phone.value === "1234567890" ||
        isNaN(phone.value)
    ) {
        phoneError.textContent = "Enter a valid 10-digit phone number";
        return false;
    }
    phoneError.textContent = "";
    return true;
}

// Password validation
function validatePassword() {
    const pass = password.value.toLowerCase();
    const name = fullName.value.toLowerCase();

    if (
        password.value.length < 8 ||
        pass === "password" ||
        pass.includes(name)
    ) {
        passwordError.textContent = "Password is not strong";
        return false;
    }
    passwordError.textContent = "";
    return true;
}

// Confirm password validation
function validateConfirmPassword() {
    if (password.value !== confirmPassword.value) {
        confirmPasswordError.textContent = "Passwords do not match";
        return false;
    }
    confirmPasswordError.textContent = "";
    return true;
}

/* ---------------- PASSWORD STRENGTH METER ---------------- */

password.addEventListener("input", function () {
    let strength = 0;
    const value = password.value;

    if (value.length >= 8) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^A-Za-z0-9]/.test(value)) strength++;

    if (strength === 0) {
        strengthBar.style.width = "0%";
        strengthText.textContent = "";
    } 
    else if (strength <= 2) {
        strengthBar.style.width = "33%";
        strengthBar.style.backgroundColor = "red";
        strengthText.textContent = "Weak password";
    } 
    else if (strength === 3) {
        strengthBar.style.width = "66%";
        strengthBar.style.backgroundColor = "orange";
        strengthText.textContent = "Medium strength";
    } 
    else {
        strengthBar.style.width = "100%";
        strengthBar.style.backgroundColor = "green";
        strengthText.textContent = "Strong password";
    }
});

/* ---------------- SHOW / HIDE PASSWORD ---------------- */

togglePassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈";
    } else {
        password.type = "password";
        togglePassword.textContent = "👁";
    }
});

/* ---------------- EVENT LISTENERS ---------------- */

fullName.addEventListener("change", validateName);
email.addEventListener("change", validateEmail);
phone.addEventListener("change", validatePhone);
password.addEventListener("change", validatePassword);
confirmPassword.addEventListener("change", validateConfirmPassword);

/* ---------------- FORM SUBMIT ---------------- */

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const isValid =
        validateName() &&
        validateEmail() &&
        validatePhone() &&
        validatePassword() &&
        validateConfirmPassword();

    if (isValid) {
        alert("Registration Successful!");
        form.reset();
        strengthBar.style.width = "0%";
        strengthText.textContent = "";
    }
});
