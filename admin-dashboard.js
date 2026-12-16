// =======================================
// ArtClass - Admin Dashboard
// =======================================

"use strict";

const API_BASE = "backend-php/api";
const USERS_KEY = "artClassUsers";
const CURRENT_USER_KEY = "artClassCurrentUser";
const BOOKINGS_KEY = "myBookings";

const courseCatalog = [
    {
        name: "Pencil Drawing",
        ar: "الرسم بالقلم الرصاص",
        price: 900,
        icon: "✏️"
    },
    {
        name: "Watercolor",
        ar: "الرسم بالألوان المائية",
        price: 1000,
        icon: "🎨"
    },
    {
        name: "Oil Painting",
        ar: "الرسم بالألوان الزيتية",
        price: 1400,
        icon: "🖼️"
    },
    {
        name: "Acrylic Painting",
        ar: "الرسم بألوان الأكريليك",
        price: 1100,
        icon: "🖌️"
    },
    {
        name: "Anime Drawing",
        ar: "رسم الأنمي",
        price: 1000,
        icon: "✍️"
    },
    {
        name: "Digital Art",
        ar: "الفن الرقمي",
        price: 1200,
        icon: "💻"
    }
];

const languageBtn = document.getElementById("languageBtn");

let currentLanguage =
    localStorage.getItem("artClassLanguage") || "en";

const translations = {
    "Dashboard": "لوحة التحكم",
    "Students": "الطلاب",
    "Teachers": "المدرسون",
    "Courses": "الكورسات",
    "Bookings": "الحجوزات",
    "Messages": "الرسائل",
    "Reports": "التقارير",
    "View Bookings": "عرض الحجوزات",

    "WELCOME BACK": "مرحباً بعودتك",
    "Admin Dashboard": "لوحة تحكم المدير",
    "Manage your ArtClass platform from one place.": "تحكم في منصة ArtClass من مكان واحد.",

    "Total Students": "إجمالي الطلاب",
    "Total Teachers": "إجمالي المدرسين",
    "Total Courses": "إجمالي الكورسات",
    "Total Bookings": "إجمالي الحجوزات",

    "Students Management": "إدارة الطلاب",
    "Manage student accounts": "إدارة حسابات الطلاب",
    "Student": "الطالب",
    "Email": "البريد الإلكتروني",
    "Status": "الحالة",
    "Active": "نشط",

    "Teachers Management": "إدارة المدرسين",
    "Manage teaching staff": "إدارة فريق التدريس",
    "Teacher": "المدرس",

    "Courses Management": "إدارة الكورسات",
    "Available courses": "الكورسات المتاحة",

    "Bookings Management": "إدارة الحجوزات",
    "View and manage all student bookings": "عرض وإدارة جميع حجوزات الطلاب",
    "Course": "الكورس",
    "Date": "التاريخ",
    "Confirmed": "تم التأكيد",
    "Pending": "قيد الانتظار",
    "Cancelled": "ملغي",
    "Confirm": "تأكيد",
    "Cancel": "إلغاء",

    "Messages Management": "إدارة الرسائل",
    "Messages received from Contact Us": "الرسائل المستلمة من صفحة تواصل معنا",
    "Sender": "المرسل",
    "Subject": "الموضوع",
    "Message": "الرسالة",

    "Platform Overview": "نظرة عامة على المنصة",
    "General administration": "الإدارة العامة",

    "No students registered yet.": "لا يوجد طلاب مسجلون حتى الآن.",
    "No teachers registered yet.": "لا يوجد مدرسون مسجلون حتى الآن.",
    "No bookings yet.": "لا توجد حجوزات حتى الآن.",
    "No messages available.": "لا توجد رسائل متاحة.",

    "Not assigned": "غير محدد",
    "No email": "لا يوجد بريد إلكتروني",
    "Bookings:": "الحجوزات:",
    "Price:": "السعر:",

    "© 2026 ArtClass. All Rights Reserved.": "© 2026 ArtClass. جميع الحقوق محفوظة."
};

const reverseTranslations = Object.fromEntries(
    Object.entries(translations).map(([en, ar]) => [ar, en])
);


// =======================================
// Read Local Storage
// =======================================

function readStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value === null ? fallback : value;
    } catch (error) {
        console.error(`Invalid localStorage data for ${key}:`, error);
        return fallback;
    }
}

function getUsers() {
    const users = readStorage(USERS_KEY, []);
    return Array.isArray(users) ? users : [];
}

function getBookings() {
    const bookings = readStorage(BOOKINGS_KEY, []);
    return Array.isArray(bookings) ? bookings : [];
}


// =======================================
// Admin Login Check
// =======================================

const currentUser = readStorage(CURRENT_USER_KEY, null);

if (
    !currentUser ||
    currentUser.role !== "admin" ||
    String(currentUser.email || "").toLowerCase() !== "admin@artclass.com"
) {
    window.location.replace("login.html");
} else {
    initializeDashboard();
}


// =======================================
// Helper Functions
// =======================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function text(en, ar) {
    return currentLanguage === "ar" ? ar : en;
}

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function emptyRow(columns, message) {
    return `
        <tr>
            <td colspan="${columns}" class="empty-row">
                ${escapeHTML(message)}
            </td>
        </tr>
    `;
}

function formatDate(value) {
    if (!value) return "—";

    const cleanDate = String(value).slice(0, 10);
    const date = new Date(`${cleanDate}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
        return escapeHTML(value);
    }

    return date.toLocaleDateString(
        currentLanguage === "ar" ? "ar-EG" : "en-GB",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );
}


// =======================================
// Language System
// =======================================

function translatePage(language) {
    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT
    );

    const nodes = [];

    while (walker.nextNode()) {
        nodes.push(walker.currentNode);
    }

    nodes.forEach(node => {
        const original = node.nodeValue;
        const clean = original.trim();

        if (!clean) return;

        const translated = language === "ar"
            ? translations[clean]
            : reverseTranslations[clean];

        if (translated) {
            node.nodeValue = original.replace(clean, translated);
        }
    });

    document.documentElement.lang = language;

    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

    if (languageBtn) {
        languageBtn.textContent =
            language === "ar" ? "🌐 EN | AR" : "🌐 AR | EN";
    }

    localStorage.setItem("artClassLanguage", language);
}

function setLanguage(language) {
    currentLanguage = language;

    translatePage(language);

    renderDashboard();

    const welcome = document.getElementById("welcomeText");

    if (welcome) {
        welcome.textContent = currentLanguage === "ar"
            ? `مرحباً بعودتك، ${currentUser.name || "ArtClass Admin"}`
            : `WELCOME BACK, ${currentUser.name || "ArtClass Admin"}`;
    }
}


// =======================================
// Initialize Dashboard
// =======================================

function initializeDashboard() {
    const name = currentUser.name || "ArtClass Admin";

    const welcome = document.getElementById("welcomeText");
    const role = document.getElementById("roleLabel");
    const title = document.getElementById("dashboardTitle");
    const icon = document.querySelector(".header-icon");

    if (welcome) {
        welcome.textContent = currentLanguage === "ar"
            ? `مرحباً بعودتك، ${name}`
            : `WELCOME BACK, ${name}`;
    }

    if (role) {
        role.textContent = "ADMIN";
    }

    if (title) {
        title.textContent = text(
            "Admin Dashboard",
            "لوحة تحكم المدير"
        );
    }

    if (icon) {
        icon.textContent = "🛡️";
    }

    translatePage(currentLanguage);

    if (languageBtn) {
        languageBtn.addEventListener("click", () => {
            setLanguage(
                currentLanguage === "en" ? "ar" : "en"
            );
        });
    }

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

    renderDashboard();
}


// =======================================
// API Helpers
// =======================================

async function fetchAPI(endpoint, options = {}) {
    const response = await fetch(`${API_BASE}/${endpoint}`, options);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || `API error: ${response.status}`);
    }

    return data;
}

window.updateBookingStatus = async function (bookingId, status) {
    if (!bookingId || !status) return;

    try {
        await fetchAPI("booking_status.php", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: Number(bookingId), status })
        });
        await renderDashboard();
    } catch (error) {
        console.error("Failed to update booking status:", error);
        alert(
            text(
                "Could not update booking status.",
                "تعذر تحديث حالة الحجز."
            )
        );
    }
};


// =======================================
// Render Dashboard
// =======================================

async function renderDashboard() {
    let users = getUsers();
    let bookings = getBookings();
    let messages = [];
    let courses = courseCatalog;

    try {
        const [statsData, coursesData, bookingsData, messagesData] = await Promise.all([
            fetchAPI("dashboard_stats.php"),
            fetchAPI("courses.php"),
            fetchAPI("bookings.php"),
            fetchAPI("messages.php")
        ]);

        const apiStudents = Array.isArray(statsData.students) ? statsData.students : [];
        const apiTeachers = Array.isArray(statsData.teachers) ? statsData.teachers : [];
        users = [...apiStudents, ...apiTeachers];

        if (Array.isArray(coursesData.courses) && coursesData.courses.length) {
            courses = coursesData.courses;
        }

        if (Array.isArray(bookingsData.bookings)) {
            bookings = bookingsData.bookings;
        }

        if (Array.isArray(messagesData.messages)) {
            messages = messagesData.messages;
        }
    } catch (error) {
        console.warn("Using localStorage fallback in admin dashboard:", error);
        messages = readStorage("artClassMessages", []);
        if (!Array.isArray(messages)) {
            messages = [];
        }
    }

    const students = users.filter(user => user.role === "student");
    const teachers = users.filter(user => user.role === "teacher");

    setText("totalStudents", students.length);
    setText("totalTeachers", teachers.length);
    setText("totalCourses", courses.length);
    setText("totalBookings", bookings.length);

    renderStudents(students, bookings);
    renderTeachers(teachers);
    renderCoursesList(courses, bookings);
    renderBookings(bookings);
    renderMessages(messages);
}


// =======================================
// Students
// =======================================

function renderStudents(students, bookings) {
    const body = document.getElementById("studentsTableBody");

    if (!body) return;

    if (!students.length) {
        body.innerHTML = emptyRow(
            4,
            text(
                "No students registered yet.",
                "لا يوجد طلاب مسجلون حتى الآن."
            )
        );

        return;
    }

    body.innerHTML = students.map(student => {
        const count = bookings.filter(booking =>
            String(booking.email || "").toLowerCase() ===
            String(student.email || "").toLowerCase()
        ).length;

        return `
            <tr>
                <td>${escapeHTML(student.name || "—")}</td>
                <td>${escapeHTML(student.email || "—")}</td>
                <td>${count}</td>
                <td>
                    <span class="status active">
                        ${text("Active", "نشط")}
                    </span>
                </td>
            </tr>
        `;
    }).join("");
}


// =======================================
// Teachers
// =======================================

function renderTeachers(teachers) {
    const body = document.getElementById("teachersTableBody");

    if (!body) return;

    if (!teachers.length) {
        body.innerHTML = emptyRow(
            3,
            text(
                "No teachers registered yet.",
                "لا يوجد مدرسون مسجلون حتى الآن."
            )
        );

        return;
    }

    body.innerHTML = teachers.map(teacher => `
        <tr>
            <td>${escapeHTML(teacher.name || "—")}</td>
            <td>
                ${escapeHTML(
                    teacher.email ||
                    text("No email", "لا يوجد بريد إلكتروني")
                )}
            </td>
            <td>
                <span class="status active">
                    ${text("Active", "نشط")}
                </span>
            </td>
        </tr>
    `).join("");
}


// =======================================
// Courses
// =======================================

function renderCoursesList(courses, bookings) {
    const grid = document.getElementById("coursesGrid");

    if (!grid) return;

    grid.innerHTML = courses.map(course => {
        const count = bookings.filter(booking => {
            const bookingCourse =
                String(booking.course || booking.courseName || "");

            return (
                bookingCourse.toLowerCase() === String(course.name || "").toLowerCase() ||
                bookingCourse === String(course.ar || "")
            );
        }).length;

        return `
            <div class="course-card">
                <div class="course-icon">
                    ${escapeHTML(course.icon || "🎨")}
                </div>
                <h4>${text(course.name, course.ar)}</h4>
                <p>
                    ${text("Price:", "السعر:")}
                    ${Number(course.price) || 0} EGP
                </p>
                <p>
                    ${text("Bookings:", "الحجوزات:")}
                    ${count}
                </p>
            </div>
        `;
    }).join("");
}


// =======================================
// Bookings
// =======================================

function renderBookings(bookings) {
    const body = document.getElementById("bookingsTableBody");

    if (!body) return;

    if (!bookings.length) {
        body.innerHTML = emptyRow(
            5,
            text(
                "No bookings yet.",
                "لا توجد حجوزات حتى الآن."
            )
        );

        return;
    }

    body.innerHTML = bookings.map(booking => {
        const rawStatus = String(booking.status || "pending").toLowerCase();
        const isConfirmed = rawStatus === "confirmed";
        const isCancelled = rawStatus === "cancelled";

        const badgeClass = isConfirmed
            ? "active"
            : isCancelled
                ? "cancelled"
                : "pending";

        const displayedStatus = isConfirmed
            ? text("Confirmed", "تم التأكيد")
            : isCancelled
                ? text("Cancelled", "ملغي")
                : text("Pending", "قيد الانتظار");

        const bookingDate = booking.payment_date || booking.paymentDate || "";
        const bookingId = Number(booking.id);
        const actionButtons = Number.isInteger(bookingId) && bookingId > 0
            ? `
                <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                    <button type="button" class="small-btn" onclick="updateBookingStatus(${bookingId}, 'confirmed')">
                        ${text("Confirm", "تأكيد")}
                    </button>
                    <button type="button" class="small-btn danger" onclick="updateBookingStatus(${bookingId}, 'cancelled')">
                        ${text("Cancel", "إلغاء")}
                    </button>
                </div>
            `
            : "";

        return `
            <tr>
                <td>
                    ${escapeHTML(booking.name || "—")}
                    <br>
                    <small>
                        ${escapeHTML(booking.email || "")}
                    </small>
                </td>
                <td>
                    ${escapeHTML(
                        booking.course ||
                        booking.courseName ||
                        "—"
                    )}
                </td>
                <td>
                    ${escapeHTML(booking.teacher || text("Not assigned", "غير محدد"))}
                </td>
                <td>
                    ${formatDate(bookingDate)}
                </td>
                <td>
                    <span class="status ${badgeClass}">
                        ${displayedStatus}
                    </span>
                    ${actionButtons}
                </td>
            </tr>
        `;
    }).join("");
}


// =======================================
// Messages
// =======================================

function renderMessages(messages) {
    const body = document.getElementById("messagesTableBody");

    if (!body) return;

    if (!Array.isArray(messages) || !messages.length) {
        body.innerHTML = emptyRow(
            5,
            text(
                "No messages available.",
                "لا توجد رسائل متاحة."
            )
        );
        return;
    }

    body.innerHTML = messages.map(msg => `
        <tr>
            <td>${escapeHTML(msg.name || "—")}</td>
            <td>${escapeHTML(msg.email || "—")}</td>
            <td>${escapeHTML(msg.subject || "General")}</td>
            <td>${escapeHTML(msg.message || "—")}</td>
            <td>${formatDate(msg.date || msg.msg_date || "")}</td>
        </tr>
    `).join("");
}