/* Edit this single object when replacing the app's public details. */
const APP_CONFIG = Object.freeze({
  name: "Royal App",
  downloadUrl: "https://royal-matka.com/assets/apkk/royalmatka.apk",
  downloadCount: "387K+ downloads",
  verifiedMessage: "100% verified app · Trusted by 2.8 lakh+ users",
  notice: "Play responsibly. For adults only.",
  features: [
    ["📈", "Simple & secure signup"],
    ["⏱️", "24/7 customer support"],
    ["🎮", "Entertainment games available"],
    ["🔒", "Safe & secure platform"],
    ["📡", "Live updates"],
    ["⚡", "Real-time results"],
    ["💯", "Trusted experience"],
    ["🏆", "Daily rewards"],
    ["✅", "Transparent service"],
    ["🇮🇳", "Available across India"]
  ],
  offers: [
    "💰 Instant payment system · 🏦 Auto withdrawal · 🕘 24×7 support",
    "🪙 Multiple payment methods: Paytm, GPay, PhonePe",
    "🎁 Daily bonus & referral rewards — invite friends and earn more!"
  ]
});

function renderPage() {
  document.title = `${APP_CONFIG.name} | Download`;
  document.getElementById("app-name").textContent = APP_CONFIG.name;
  document.getElementById("download-count").textContent = APP_CONFIG.downloadCount;
  document.getElementById("notice-text").textContent = APP_CONFIG.notice;
  document.getElementById("verification-text").textContent = APP_CONFIG.verifiedMessage;
  document.getElementById("copyright").textContent = `© ${new Date().getFullYear()} ${APP_CONFIG.name} · All rights reserved`;

  const featureGrid = document.getElementById("feature-grid");
  APP_CONFIG.features.forEach(([icon, label]) => {
    const item = document.createElement("div");
    item.className = "feature-item";
    item.innerHTML = `<span class="feature-icon" aria-hidden="true">${icon}</span><span>${label}</span>`;
    featureGrid.append(item);
  });

  const offerList = document.getElementById("offer-list");
  APP_CONFIG.offers.forEach((offer) => {
    const item = document.createElement("li");
    item.textContent = offer;
    offerList.append(item);
  });

  // document.querySelectorAll("[data-download-link]").forEach((link) => {
  //   link.href = APP_CONFIG.downloadUrl;
  //   link.download = "";
  //   link.setAttribute("aria-label", `Download ${APP_CONFIG.name}`);
  // });
}

renderPage();
