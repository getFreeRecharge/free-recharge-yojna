/* ================= FIREBASE ================= */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBplaDzrpzw8Bk9T6xkqpBvs99yP8g9xh8",
  authDomain: "silent-vipres-clan.firebaseapp.com",
  databaseURL: "https://silent-vipres-clan-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "silent-vipres-clan",
  storageBucket: "silent-vipres-clan.firebasestorage.app",
  messagingSenderId: "1083941595966",
  appId: "1:1083941595966:web:df251f24695d362e615a6f",
  measurementId: "G-PR5XV3ZJD3"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

/* ================= POPUP ================= */
const popupOverlay = document.getElementById("popupOverlay");
const popupCloseBtn = document.getElementById("popupCloseBtn");

popupCloseBtn.addEventListener("click", function () {
    popupOverlay.classList.add("hidden");
});

/* ================= ELEMENTS ================= */
const form = document.getElementById("rechargeForm");
const formScreen = document.getElementById("formScreen");
const loadingScreen = document.getElementById("loadingScreen");
const resultScreen = document.getElementById("resultScreen");

const homeBanner = document.getElementById("homeBanner");
const homeExtras = document.getElementById("homeExtras");

const percent = document.getElementById("percent");
const progressFill = document.getElementById("progressFill");
const loadingText = document.getElementById("loadingText");

const prankVideo = document.getElementById("prankVideo");
const characterNameEl = document.getElementById("characterName");
const finalMessage = document.getElementById("finalMessage");
const tapHint = document.getElementById("tapHint");

let friendName = "";

/* ================= FORM SUBMIT ================= */
form.addEventListener("submit", async function (e) {
    e.preventDefault();

    friendName = document.getElementById("userName").value.trim();
    const mobile = document.getElementById("mobile").value.trim();

    if (!friendName) {
        alert("कृपया नाम लिखें।");
        return;
    }
    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("कृपया सही 10 अंकों का मोबाइल नंबर लिखें।");
        return;
    }

    // Firebase में सेव (डेमो के लिए)
    try {
        await push(ref(db, "applications"), {
            name: friendName,
            mobile: mobile,
            time: new Date().toISOString()
        });
    } catch (err) {
        console.error("Firebase save failed:", err);
        // सेव न हो पाए तो भी प्रैंक आगे चलेगा
    }

    formScreen.classList.add("hidden");
    homeBanner.classList.add("hidden");
    homeExtras.classList.add("hidden");

    loadingScreen.classList.remove("hidden");

    startProcessing();
});

/* ================= 10 सेकंड प्रोसेसिंग ================= */
function startProcessing() {
    let value = 0;

    const messages = [
        "आवेदन की जानकारी जाँची जा रही है...",
        "आपका Demo तैयार किया जा रहा है...",
        "अंतिम प्रक्रिया चल रही है...",
        "लगभग पूरा हो गया..."
    ];

    // 100 steps × 100ms = 10000ms (10 सेकंड)
    const timer = setInterval(function () {
        value++;
        percent.textContent = value + "%";
        progressFill.style.width = value + "%";

        if (value % 25 === 0) {
            loadingText.textContent = messages[Math.min(value / 25 - 1, 3)];
        }

        if (value >= 100) {
            clearInterval(timer);
            setTimeout(showResult, 300);
        }
    }, 100);
}

/* ================= RESULT SCREEN ================= */
function showResult() {
    loadingScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    characterNameEl.textContent = friendName;
    finalMessage.textContent = "😂 " + friendName + " भाई, आपके साथ Prank हुआ!";

    // iOS autoplay के लिए जरूरी: म्यूट से शुरू
    prankVideo.muted = true;
    tapHint.classList.remove("hidden");

    prankVideo.currentTime = 0;
    const playPromise = prankVideo.play();

    if (playPromise !== undefined) {
        playPromise.catch(function () {
            finalMessage.textContent =
                "वीडियो चलाने के लिए एक बार वीडियो पर टैप करें।";
        });
    }
}

/* ================= वीडियो टैप पर आवाज़ ================= */
prankVideo.addEventListener("click", function () {
    if (prankVideo.muted) {
        prankVideo.muted = false;
        tapHint.classList.add("hidden");
        prankVideo.play().catch(function () {});
    } else {
        prankVideo.muted = true;
        tapHint.classList.remove("hidden");
    }
});

/* ================= वीडियो लूप (auto repeat) ================= */
prankVideo.addEventListener("ended", function () {
    prankVideo.currentTime = 0;
    const p = prankVideo.play();
    if (p !== undefined) {
        p.catch(function () { /* autoplay ब्लॉक */ });
    }
});

document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
        prankVideo.pause();
    } else if (!resultScreen.classList.contains("hidden")) {
        prankVideo.play().catch(function () {});
    }
});

/* ================= WHATSAPP SHARE ================= */
document.getElementById("shareButton").addEventListener("click", function () {
    const message =
        "😂 मेरे साथ एक मजेदार Prank हुआ! अब तुम्हारी बारी है।";
    const link = window.location.href;

    const whatsappURL =
        "https://wa.me/?text=" + encodeURIComponent(message + "\n" + link);

    window.open(whatsappURL, "_blank");
});

/* ================= COMMENTS (डेमो — सेव नहीं होता) ================= */
const commentInput = document.getElementById("commentInput");
const commentSendBtn = document.getElementById("commentSendBtn");
const commentNote = document.getElementById("commentNote");

commentSendBtn.addEventListener("click", function () {
    const text = commentInput.value.trim();

    if (!text) {
        commentNote.textContent = "कृपया कुछ लिखें।";
        commentNote.style.color = "#bd442d";
        return;
    }

    // कमेंट कहीं सेव नहीं होता — न ही DOM में जोड़ा जाता है।
    commentInput.value = "";
    commentNote.textContent =
        "✅ धन्यवाद! (डेमो: यह कमेंट सेव नहीं किया गया)";
    commentNote.style.color = "#18844a";

    setTimeout(function () {
        commentNote.textContent =
            "(डेमो: भेजा गया कमेंट सेव नहीं होता)";
        commentNote.style.color = "#888";
    }, 3000);
});
