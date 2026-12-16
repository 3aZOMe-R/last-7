// =======================================
// ArtClass - Login & Register
// =======================================

"use strict";

const API_BASE = "backend-php/api";

// ===== Translations =====
const translations = {
    en: {
        home: "Home",
        courses: "Courses",
        teachers: "Teachers",
        booking: "Booking",
        about: "About Us",
        contact: "Contact Us",
        login: "Login / Register",
        myBookings: "My Bookings",

        welcome: "WELCOME TO ARTCLASS",
        loginTitle: "Join Our Creative Community",
        loginDescription: "Create your account and start your artistic journey with us.",
        chooseRole: "Choose Your Account Type",
        student: "Student",
        teacher: "Teacher",
        admin: "Admin",

        loginTab: "Login",
        registerTab: "Create Account",
        loginHeading: "Welcome Back!",
        registerHeading: "Create Your Account",

        emailLabel: "Email Address",
        passwordLabel: "Password",
        nameLabel: "Full Name",
        confirmPasswordLabel: "Confirm Password",

        loginButton: "Login",
        registerButton: "Create Account",

        noAccount: "Don't have an account?",
        createNow: "Create one",
        haveAccount: "Already have an account?",
        loginNow: "Login",

        passwordMismatch: "Passwords do not match!",
        adminRegister: "Admin accounts cannot be created from this page.",
        emailExists: "This email is already registered.",
        registerSuccess: "Account created successfully! Please login.",
        invalidLogin: "Invalid email or password.",
        wrongRole: "This account does not belong to the selected role.",
        serverError: "Could not connect to PHP server.",

        emailPlaceholder: "Enter your email",
        passwordPlaceholder: "Enter your password",
        namePlaceholder: "Enter your full name",
        createPasswordPlaceholder: "Create a password",
        confirmPasswordPlaceholder: "Confirm your password",

        footer: "© 2026 ArtClass. All Rights Reserved."
    },

    ar: {
        home: "الرئيسية",
        courses: "الكورسات",
        teachers: "المدرسون",
        booking: "الحجز",
        about: "من نحن",
        contact: "تواصل معنا",
        login: "تسجيل الدخول / إنشاء حساب",
        myBookings: "حجوزاتي",

        welcome: "مرحبًا بك في آرت كلاس",
        loginTitle: "انضم إلى مجتمعنا الإبداعي",
        loginDescription: "أنشئ حسابك وابدأ رحلتك الفنية معنا.",
        chooseRole: "اختر نوع الحساب",
        student: "طالب",
        teacher: "مدرس",
        admin: "مدير",

        loginTab: "تسجيل الدخول",
        registerTab: "إنشاء حساب",
        loginHeading: "مرحبًا بعودتك!",
        registerHeading: "أنشئ حسابك",

        emailLabel: "البريد الإلكتروني",
        passwordLabel: "كلمة المرور",
        nameLabel: "الاسم بالكامل",
        confirmPasswordLabel: "تأكيد كلمة المرور",

        loginButton: "تسجيل الدخول",
        registerButton: "إنشاء حساب",

        noAccount: "ليس لديك حساب؟",
        createNow: "أنشئ حسابًا",
        haveAccount: "لديك حساب بالفعل؟",
        loginNow: "تسجيل الدخول",

        passwordMismatch: "كلمتا المرور غير متطابقتين!",
        adminRegister: "لا يمكن إنشاء حساب مدير من هذه الصفحة.",
        emailExists: "هذا البريد الإلكتروني مسجل بالفعل.",
        registerSuccess: "تم إنشاء الحساب بنجاح! سجل دخولك الآن.",
        invalidLogin: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
        wrongRole: "هذا الحساب لا ينتمي إلى نوع الحساب المحدد.",
        serverError: "تعذر الاتصال بسيرفر PHP.",

        emailPlaceholder: "أدخل بريدك الإلكتروني",
        passwordPlaceholder: "أدخل كلمة المرور",
        namePlaceholder: "أدخل اسمك بالكامل",
        createPasswordPlaceholder: "أنشئ كلمة مرور",
        confirmPasswordPlaceholder: "أكد كلمة المرور",

        footer: "© 2026 ArtClass. جميع الحقوق محفوظة."
    }
};

// ===== Storage Keys =====
const USERS_KEY = "artClassUsers";
const CURRENT_USER_KEY = "artClassCurrentUser";
const LANGUAGE_KEY = "artClassLanguage";

// ===== Demo Admin Fallback =====
const ADMIN_EMAIL = "admin@artclass.com";
const ADMIN_PASSWORD = "Admin123";

// ===== Page Elements =====
const languageBtn = document.getElementById("languageBtn");

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const authMessage = document.getElementById("authMessage");

const roleButtons = document.querySelectorAll(".role-btn");

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");

const registerName = document.getElementById("registerName");
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");
const confirmPassword = document.getElementById("confirmPassword");

// ===== Current Settings =====
let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "en";
if (!translations[currentLanguage]) {
    currentLanguage = "en";
}

let selectedRole = "student";

// ===== Account Storage =====
function getUsers() {
    try {
        const users = JSON.parse(localStorage.getItem(USERS_KEY));
        return Array.isArray(users) ? users : [];
    } catch (error) {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function redirectByRole(role) {
    if (role === "student") {
        window.location.href = "student-dashboard.html";
    } else if (role === "teacher") {
        window.location.href = "teacher-dashboard.html";
    } else if (role === "admin") {
        window.location.href = "admin-dashboard.html";
    }
}

// ===== Language System =====
function setLanguage(lang) {
    if (!translations[lang]) return;

    currentLanguage = lang;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    const placeholderKeys = {
        loginEmail: "emailPlaceholder",
        loginPassword: "passwordPlaceholder",
        registerName: "namePlaceholder",
        registerEmail: "emailPlaceholder",
        registerPassword: "createPasswordPlaceholder",
        confirmPassword: "confirmPasswordPlaceholder"
    };

    Object.keys(placeholderKeys).forEach(id => {
        const input = document.getElementById(id);
        const key = placeholderKeys[id];
        if (input) {
            input.placeholder = translations[lang][key];
        }
    });

    localStorage.setItem(LANGUAGE_KEY, lang);

    if (languageBtn) {
        languageBtn.innerHTML =
            `🌐 <span id="languageText">${lang === "en" ? "AR | EN" : "EN | AR"}</span>`;
    }
}

setLanguage(currentLanguage);

if (languageBtn) {
    languageBtn.addEventListener("click", function () {
        const newLanguage = currentLanguage === "en" ? "ar" : "en";
        setLanguage(newLanguage);
    });
}

// ===== Show Login / Register =====
function showLogin() {
    loginForm?.classList.remove("hidden");
    registerForm?.classList.add("hidden");

    loginTab?.classList.add("active");
    registerTab?.classList.remove("active");

    if (authMessage) authMessage.textContent = "";
}

function showRegister() {
    if (selectedRole === "admin") {
        if (authMessage) {
            authMessage.textContent = translations[currentLanguage].adminRegister;
        }
        return;
    }

    registerForm?.classList.remove("hidden");
    loginForm?.classList.add("hidden");

    registerTab?.classList.add("active");
    loginTab?.classList.remove("active");

    if (authMessage) authMessage.textContent = "";
}

loginTab?.addEventListener("click", showLogin);
registerTab?.addEventListener("click", showRegister);

document.getElementById("showRegister")?.addEventListener("click", function (event) {
    event.preventDefault();
    showRegister();
});

document.getElementById("showLogin")?.addEventListener("click", function (event) {
    event.preventDefault();
    showLogin();
});

// ===== Select Account Role =====
roleButtons.forEach(button => {
    button.addEventListener("click", function () {
        selectedRole = this.dataset.role || "student";

        roleButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        if (authMessage) authMessage.textContent = "";

        if (selectedRole === "admin") {
            registerTab?.classList.add("hidden");
        } else {
            registerTab?.classList.remove("hidden");
        }

        showLogin();
    });
});

// ===== Register Form (PHP API + Local Fallback) =====
registerForm?.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (selectedRole === "admin") {
        if (authMessage) {
            authMessage.textContent = translations[currentLanguage].adminRegister;
        }
        return;
    }

    const name = registerName?.value.trim() || "";
    const email = registerEmail?.value.trim().toLowerCase() || "";
    const password = registerPassword?.value || "";
    const confirm = confirmPassword?.value || "";

    if (!name || !email || !password || !confirm) {
        if (authMessage) {
            authMessage.textContent =
                currentLanguage === "ar"
                    ? "من فضلك أكمل جميع البيانات."
                    : "Please complete all fields.";
        }
        return;
    }

    if (password !== confirm) {
        if (authMessage) {
            authMessage.textContent = translations[currentLanguage].passwordMismatch;
        }
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/auth_register.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name,
                email,
                password,
                role: selectedRole
            })
        });

        const data = await response.json();

        if (!response.ok) {
            if (authMessage) {
                authMessage.textContent =
                    response.status === 409
                        ? translations[currentLanguage].emailExists
                        : (data.error || translations[currentLanguage].invalidLogin);
            }
            return;
        }

        registerForm.reset();
        showLogin();
        if (loginEmail) loginEmail.value = email;
        if (authMessage) {
            authMessage.textContent = translations[currentLanguage].registerSuccess;
        }
        return;
    } catch (error) {
        console.warn("PHP register unavailable, using local fallback:", error);
    }

    const users = getUsers();
    if (users.some(user => user.email === email)) {
        if (authMessage) {
            authMessage.textContent = translations[currentLanguage].emailExists;
        }
        return;
    }

    users.push({ name, email, password, role: selectedRole });
    saveUsers(users);

    registerForm.reset();
    showLogin();
    if (loginEmail) loginEmail.value = email;
    if (authMessage) {
        authMessage.textContent = translations[currentLanguage].registerSuccess;
    }
});

// ===== Login Form (PHP API + Local Fallback) =====
loginForm?.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = loginEmail?.value.trim().toLowerCase() || "";
    const password = loginPassword?.value || "";

    let loggedInUser = null;

    try {
        const response = await fetch(`${API_BASE}/auth_login.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok && data.user) {
            if (data.user.role !== selectedRole) {
                if (authMessage) {
                    authMessage.textContent = translations[currentLanguage].wrongRole;
                }
                return;
            }

            loggedInUser = {
                id: data.user.id,
                name: data.user.name,
                email: data.user.email,
                role: data.user.role
            };
        } else if (response.status === 401 || response.status === 400) {
            if (authMessage) {
                authMessage.textContent = data.error || translations[currentLanguage].invalidLogin;
            }
            return;
        }
    } catch (error) {
        console.warn("PHP login unavailable, using local fallback:", error);
    }

    if (!loggedInUser) {
        if (selectedRole === "admin") {
            if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
                loggedInUser = {
                    name: "ArtClass Admin",
                    email,
                    role: "admin"
                };
            }
        } else {
            const users = getUsers();
            const user = users.find(account =>
                account.email === email && account.password === password
            );

            if (user && user.role === selectedRole) {
                loggedInUser = {
                    name: user.name,
                    email: user.email,
                    role: user.role
                };
            } else if (user) {
                if (authMessage) {
                    authMessage.textContent = translations[currentLanguage].wrongRole;
                }
                return;
            }
        }
    }

    if (!loggedInUser) {
        if (authMessage) {
            authMessage.textContent = translations[currentLanguage].invalidLogin;
        }
        return;
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(loggedInUser));
    redirectByRole(loggedInUser.role);
});