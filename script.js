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

let friendName = "";

/* ================= FORM SUBMIT ================= */
form.addEventListener("submit", function (e) {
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

    // नंबर कहीं सेव नहीं किया जाता — केवल वैलिडेशन।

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

    // iOS autoplay के लिए जरूरी
    prankVideo.muted = true;

    prankVideo.currentTime = 0;
    const playPromise = prankVideo.play();

    if (playPromise !== undefined) {
        playPromise.catch(function () {
            finalMessage.textContent =
                "वीडियो चलाने के लिए एक बार वीडियो पर टैप करें।";
        });
    }
}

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