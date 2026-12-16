// =======================================

// ArtClass - My Bookings Page

// =======================================

"use strict";

document.addEventListener("DOMContentLoaded", function () {

const API_BASE = "backend-php/api";

const bookingsContainer = document.getElementById("bookingsContainer");

const emptyMessage = document.getElementById("emptyMessage");

const languageBtn = document.getElementById("languageBtn");

const languageText = document.getElementById("languageText");

const translations = {

en: {

home: "Home",
courses: "Courses",
booking: "Booking",
about: "About Us",
contact: "Contact Us",
login: "Login / Register",
myBookings: "My Bookings",



pageTitle: "My Bookings",

pageDescription: "Here you can view all your booked courses.",

emptyMessage: "You don't have any bookings yet.",

backBtn: "Book a New Course",



price: "Amount",

name: "Student Name",

phone: "Phone",

email: "Email",

bookingNumber: "Booking Number",

paymentMethod: "Payment Method",

paymentDate: "Payment Date",

status: "Booking Status",



cash: "Cash",

bankTransfer: "Bank Transfer",

wallet: "Electronic Wallet",

confirmed: "Confirmed",

pending: "Pending",

cancelled: "Cancelled",



notAvailable: "Not available",

unknownCourse: "Unknown Course",



proof: "Payment Receipt",

noProof: "No receipt uploaded",



delete: "Delete Booking",

confirmDelete: "Are you sure you want to delete this booking?",

adminDashboard: "Admin Dashboard",

},



ar: {

home: "الرئيسية",
courses: "الكورسات",
booking: "الحجز",
about: "من نحن",
contact: "تواصل معنا",
login: "تسجيل الدخول / إنشاء حساب",
myBookings: "حجوزاتي",



pageTitle: "حجوزاتي",

pageDescription: "هنا يمكنك مشاهدة جميع الكورسات التي قمت بحجزها.",

emptyMessage: "ليس لديك أي حجوزات حتى الآن.",

backBtn: "احجز كورس جديد",



price: "المبلغ",

name: "اسم الطالب",

phone: "رقم الهاتف",

email: "البريد الإلكتروني",

bookingNumber: "رقم الحجز",

paymentMethod: "طريقة الدفع",

paymentDate: "تاريخ الدفع",

status: "حالة الحجز",



cash: "نقدًا",

bankTransfer: "تحويل بنكي",

wallet: "محفظة إلكترونية",

confirmed: "تم التأكيد",

pending: "قيد الانتظار",

cancelled: "ملغي",



notAvailable: "غير متاح",

unknownCourse: "كورس غير معروف",



proof: "إثبات الدفع",

noProof: "لم يتم رفع إيصال",



delete: "حذف الحجز",

confirmDelete: "هل أنت متأكد أنك تريد حذف هذا الحجز؟",



adminDashboard: "لوحة تحكم الأدمن",

}

};



let currentLanguage = localStorage.getItem("artClassLanguage") || "en";

if (!translations[currentLanguage]) {

currentLanguage = "en";

}



let bookings = [];



function readLocalBookings() {

try {

const parsed = JSON.parse(localStorage.getItem("myBookings"));

return Array.isArray(parsed) ? parsed : [];

} catch (error) {

return [];

}

}



function saveBookings() {

try {

localStorage.setItem("myBookings", JSON.stringify(bookings));

} catch (_) {}

}



function getCurrentUserEmail() {

try {

const currentUser = JSON.parse(localStorage.getItem("artClassCurrentUser"));

if (currentUser && currentUser.role !== "admin" && currentUser.email) {

return String(currentUser.email).trim().toLowerCase();

}

} catch (_) {}

return "";

}



async function loadBookingsFromServer() {

const localList = readLocalBookings();

const userEmail = getCurrentUserEmail();

const url = userEmail

? `${API_BASE}/bookings.php?email=${encodeURIComponent(userEmail)}`

: `${API_BASE}/bookings.php`;



try {

const response = await fetch(url);

const data = await response.json();



if (response.ok && Array.isArray(data.bookings)) {

bookings = data.bookings.map(item => {

const matchedLocal = localList.find(local =>

(item.id && local.id && Number(item.id) === Number(local.id)) ||

(

String(local.email || "").toLowerCase() === String(item.email || "").toLowerCase() &&

String(local.course || "") === String(item.course || "") &&

String(local.paymentDate || local.payment_date || "") === String(item.payment_date || item.paymentDate || "")

)

);



return {

...item,

paymentMethod: item.payment_method || item.paymentMethod || matchedLocal?.paymentMethod || "",

paymentDate: item.payment_date || item.paymentDate || matchedLocal?.paymentDate || "",

paymentProof: matchedLocal?.paymentProof || "",

paymentProofName: matchedLocal?.paymentProofName || ""

};

});



saveBookings();

displayBookings();

return;

}

} catch (error) {

console.warn("Could not load bookings from PHP API, using localStorage:", error);

}



bookings = localList;

displayBookings();

}



function setLanguage(language) {

currentLanguage = translations[language] ? language : "en";

localStorage.setItem("artClassLanguage", currentLanguage);



document.documentElement.lang = currentLanguage;

document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";



document.querySelectorAll("[data-i18n]").forEach(function (element) {

const key = element.getAttribute("data-i18n");

if (translations[currentLanguage][key]) {

element.textContent = translations[currentLanguage][key];

}

});



if (languageText) {

languageText.textContent = currentLanguage === "en" ? "AR | EN" : "EN | AR";

}



document.title = currentLanguage === "ar"

? "ArtClass - حجوزاتي"

: "ArtClass - My Bookings";



displayBookings();

}



async function deleteBooking(index) {

const t = translations[currentLanguage];

const confirmed = window.confirm(t.confirmDelete);

if (!confirmed) return;



const target = bookings[index];

if (target && target.id) {

try {

const res = await fetch(`${API_BASE}/bookings.php?id=${encodeURIComponent(target.id)}`, {

method: "DELETE"

});

if (res.ok) {

bookings.splice(index, 1);

saveBookings();

displayBookings();

return;

}

} catch (err) {

console.warn("Could not delete booking on server, removing locally:", err);

}

}



bookings.splice(index, 1);

saveBookings();

displayBookings();

}



function displayBookings() {

if (!bookingsContainer || !emptyMessage) {

console.error("Bookings HTML elements not found.");

return;

}



const t = translations[currentLanguage];

bookingsContainer.innerHTML = "";



if (bookings.length === 0) {

emptyMessage.style.display = "block";

return;

}



emptyMessage.style.display = "none";



bookings.forEach(function (booking, index) {

const bookingCard = document.createElement("div");

bookingCard.className = "booking-card";



const bookingNumber = document.createElement("p");

bookingNumber.textContent = t.bookingNumber + ": " + (booking.id || (index + 1));



const title = document.createElement("h3");

title.textContent = booking.course || t.unknownCourse;



const price = document.createElement("p");

const amount = booking.amount ?? booking.price;

price.textContent =

t.price + ": " +

(amount ?? t.notAvailable) +

(amount != null ? " EGP" : "");



const name = document.createElement("p");

name.textContent = t.name + ": " + (booking.name || t.notAvailable);



const phone = document.createElement("p");

phone.textContent = t.phone + ": " + (booking.phone || t.notAvailable);



const email = document.createElement("p");

email.textContent = t.email + ": " + (booking.email || t.notAvailable);



const paymentMethod = document.createElement("p");

const rawMethod = booking.paymentMethod || booking.payment_method || "";

let methodText = t.notAvailable;



if (rawMethod) {

if (rawMethod === "Cash") {

methodText = t.cash;

} else if (rawMethod === "Bank Transfer") {

methodText = t.bankTransfer;

} else if (rawMethod === "Electronic Wallet") {

methodText = t.wallet;

} else {

methodText = rawMethod;

}

}

paymentMethod.textContent = t.paymentMethod + ": " + methodText;



const paymentDate = document.createElement("p");

const rawDate = booking.paymentDate || booking.payment_date || "";

paymentDate.textContent = t.paymentDate + ": " + (rawDate || t.notAvailable);



const proofSection = document.createElement("div");

proofSection.className = "booking-proof";



const proofTitle = document.createElement("h4");

proofTitle.textContent = t.proof;

proofSection.appendChild(proofTitle);



if (booking.paymentProof) {

const proofImage = document.createElement("img");

proofImage.src = booking.paymentProof;

proofImage.alt = t.proof;

proofImage.className = "booking-proof-image";

proofSection.appendChild(proofImage);



if (booking.paymentProofName) {

const proofName = document.createElement("p");

proofName.textContent = booking.paymentProofName;

proofSection.appendChild(proofName);

}

} else {

const noProof = document.createElement("p");

noProof.textContent = t.noProof;

proofSection.appendChild(noProof);

}



const status = document.createElement("p");

const rawStatus = String(booking.status || "").toLowerCase();

let statusText = booking.status || t.notAvailable;



if (rawStatus === "confirmed") {

statusText = t.confirmed;

} else if (rawStatus === "pending") {

statusText = t.pending;

} else if (rawStatus === "cancelled") {

statusText = t.cancelled;

}



status.textContent = t.status + ": " + statusText;



const deleteButton = document.createElement("button");

deleteButton.type = "button";

deleteButton.className = "delete-btn";

deleteButton.textContent = "🗑️ " + t.delete;

deleteButton.addEventListener("click", function () {

deleteBooking(index);

});



bookingCard.appendChild(bookingNumber);

bookingCard.appendChild(title);

bookingCard.appendChild(price);

bookingCard.appendChild(name);

bookingCard.appendChild(phone);

bookingCard.appendChild(email);

bookingCard.appendChild(paymentMethod);

bookingCard.appendChild(paymentDate);

bookingCard.appendChild(proofSection);

bookingCard.appendChild(status);

bookingCard.appendChild(deleteButton);



bookingsContainer.appendChild(bookingCard);

});

}



if (languageBtn) {

languageBtn.addEventListener("click", function () {

const newLanguage = currentLanguage === "en" ? "ar" : "en";

setLanguage(newLanguage);

});

}

setLanguage(currentLanguage);

loadBookingsFromServer();

});