// ——— FLOATING LABEL LOGIC (keep this) ———
const inputs = document.querySelectorAll("input");
inputs.forEach((input) => {
    const checkValue = () => {
        if (input.value.trim()) input.classList.add("filled");
        else input.classList.remove("filled");
    };
    input.addEventListener("input", checkValue);
    input.addEventListener("blur", checkValue);
    checkValue();
});

// ——— ELEMENTS ———
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const usernameFeedback = document.getElementById("usernameFeedback");
const emailFeedback = document.getElementById("emailFeedback");
const strengthBar = document.querySelector(".strength-bar");
const strengthText = document.querySelector(".strength-text");

// ——— DEBOUNCE ———
const debounce = (func, delay) => {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => func.apply(this, args), delay);
    };
};

// ——— REAL BACKEND CHECKS ———
const checkUsernameAvailability = async (username) => {
    try {
        const res = await fetch("http://127.0.0.1:3000/api/check-username", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        return data.available;
    } catch (err) {
        console.error("Username check failed:", err);
        return false;
    }
};

const checkEmailAvailability = async (email) => {
    try {
        const res = await fetch("http://127.0.0.1:3000/api/check-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        return data.available;
    } catch (err) {
        console.error("Email check failed:", err); // ← NEW: Log to console
        return false;
    }
};
// ——— FEEDBACK HELPER ———
const showFeedback = (el, msg, type) => {
    el.textContent = msg;
    el.className = `feedback ${type} show`;
};

// ——— USERNAME CHECK ———
const validateUsername = debounce(async () => {
    const val = usernameInput.value.trim();
    if (val.length < 3) {
        showFeedback(usernameFeedback, "Too short (min 3 chars)", "error");
        return;
    }
    showFeedback(usernameFeedback, "Checking...", "checking");
    const available = await checkUsernameAvailability(val.toLowerCase());
    showFeedback(
        usernameFeedback,
        available ? "Available!" : "Already taken",
        available ? "success" : "error"
    );
}, 350);

// ——— EMAIL CHECK ———
const validateEmail = debounce(async () => {
    const val = emailInput.value.trim();
    if (!/^\S+@\S+\.\S+$/.test(val)) {
        showFeedback(emailFeedback, "Invalid email", "error");
        return;
    }
    showFeedback(emailFeedback, "Checking...", "checking");
    const available = await checkEmailAvailability(val.toLowerCase());
    showFeedback(
        emailFeedback,
        available ? "Available!" : "Already registered",
        available ? "success" : "error"
    );
}, 350);

// ——— ATTACH EVENTS ———
usernameInput.addEventListener("keyup", validateUsername);
emailInput.addEventListener("keyup", validateEmail);
usernameInput.addEventListener("blur", validateUsername);
emailInput.addEventListener("blur", validateEmail);

// ——— PASSWORD STRENGTH ———
passwordInput.addEventListener("input", () => {
    const val = passwordInput.value;
    let s = 0;
    if (val.length >= 8) s++;
    if (val.length >= 12) s++;
    if (/[A-Z]/.test(val)) s++;
    if (/[0-9]/.test(val)) s++;
    if (/[^A-Za-z0-9]/.test(val)) s++;

    const labels = [
        "Very Weak",
        "Weak",
        "Medium",
        "Strong",
        "Very Strong",
        "Super Strong!",
    ];
    const colors = [
        "#ff3b30",
        "#ff9500",
        "#ffcc00",
        "#34c759",
        "#30d158",
        "#00FF00",
    ];

    strengthBar.style.width = s * 20 + "%";
    strengthBar.style.background = colors[s];
    strengthText.textContent = labels[s];
    strengthText.style.color = colors[s];
});

// ——— FORM SUBMIT (saves user to database.db) ———
document.getElementById("signupForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    // Final quick check before submit
    const usernameOk = await checkUsernameAvailability(
        usernameInput.value.trim()
    );
    const emailOk = await checkEmailAvailability(emailInput.value.trim());

    if (!usernameOk || !emailOk) {
        alert("Please fix username/email availability first");
        return;
    }

    const payload = {
        fullname: document.getElementById("fullname").value.trim(),
        username: usernameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passwordInput.value,
    };

    const res = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    const result = await res.json();
    if (result.success) {
        alert("Account created successfully! Welcome!");
        document.getElementById("signupForm").reset();
        usernameFeedback.classList.remove("show");
        emailFeedback.classList.remove("show");
    } else {
        alert("Registration failed: " + result.error);
    }
});
