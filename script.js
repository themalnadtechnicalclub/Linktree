/* ═══════════════════════════════════════════════════════════════
   MALNAD TECHNICAL CLUB — Link-in-Bio
   script.js

   ┌─────────────────────────────────────────────────────────────┐
   │  CUSTOMIZATION ZONE — Edit links here                       │
   └─────────────────────────────────────────────────────────────┘ */

/*
  icon types:
    "fa"    — Font Awesome class string e.g. "fa-brands fa-instagram"
    "img"   — image path for thumbnail icon
    "key"   — special key+arrow icon (for "Enter your details")
*/
const LINKS_DATA = [
  /*{
    id: "link-enter-details",
    label: "Enter your details",
    iconType: "key",
    url: "https://forms.gle/NTPR8hyqe3dr5bHz9",
    newTab: true,
  },*/
  {
    id: "link-website",
    label: "Our Website",
    iconType: "img",
    iconSrc: "assets/profile.png",
    url: "https://themalnadtechnicalclub.github.io/clubwebsite2026/",
    newTab: true,
  },
  {
    id: "link-whatsapp",
    label: "WhatsApp",
    iconType: "fa",
    iconClass: "fa-brands fa-whatsapp",
    url: "https://wa.me/919380822360", /* ← replace XXXXXXXXXX with your WhatsApp number */
    newTab: true,
  },
  {
    id: "link-instagram",
    label: "Instagram",
    iconType: "fa",
    iconClass: "fa-brands fa-instagram",
    url: "https://www.instagram.com/malnad_technical_club/?igshid=YmMyMTA2M2Y%3D",
    newTab: true,
  },
  {
    id: "link-facebook",
    label: "Facebook",
    iconType: "fa",
    iconClass: "fa-brands fa-facebook-f",
    url: "https://www.facebook.com/FoundationsMTC",
    newTab: true,
  },
  {
    id: "link-x",
    label: "X",
    iconType: "fa",
    iconClass: "fa-brands fa-x-twitter",
    url: "https://twitter.com/MalnadTechClub",
    newTab: true,
  },
  {
    id: "link-mail",
    label: "Mail Us",
    iconType: "fa",
    iconClass: "fa-solid fa-envelope",
    url: "mailto:mce.techclub@gmail.com",
    newTab: false,
  },

  /*{
    id: "link-game",
    label: "Game",
    iconType: "fa",
    iconClass: "fa-solid fa-gamepad",
    url: "https://create.kahoot.it/share/basic-computer-internet-quiz/23cc93f9-de9d-4aeb-a61e-c1605db983d6",
    newTab: true,
  },
   {
     id    : "link-youtube",
     label : "YouTube",
     iconType: "fa",
     iconClass: "fa-brands fa-youtube",
     url   : "https://youtube.com/@malnadtechnicalclub",
     newTab: true,
   },
   {
     id    : "link-techsandhya",
     label : "TechSandhya",
     iconType: "fa",
     iconClass: "fa-solid fa-bolt",
     url   : "https://techsandhya.malnadtechnicalclub.in",
     newTab: true,
   },*/
];

/* ══════════════════════════════════════════════════════════════
   BUILD ICON ELEMENT
══════════════════════════════════════════════════════════════ */
function buildIcon(item) {
  if (item.iconType === "key") {
    const wrap = document.createElement("span");
    wrap.className = "btn-icon btn-icon-key";
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML = `<i class="fa-solid fa-key"></i><i class="fa-solid fa-arrow-right btn-key-arrow"></i>`;
    return wrap;
  }

  if (item.iconType === "img") {
    const img = document.createElement("img");
    img.src = item.iconSrc;
    img.alt = "";
    img.className = "btn-icon btn-icon-img";
    img.setAttribute("aria-hidden", "true");
    img.width = 32;
    img.height = 32;
    return img;
  }

  if (item.iconType === "fa") {
    const i = document.createElement("i");
    i.className = `${item.iconClass} btn-icon`;
    i.setAttribute("aria-hidden", "true");
    return i;
  }

  return null;
}

/* ══════════════════════════════════════════════════════════════
   RENDER LINKS
══════════════════════════════════════════════════════════════ */
function renderLinks() {
  const container = document.getElementById("links-section");
  if (!container) return;

  LINKS_DATA.forEach((item) => {
    const a = document.createElement("a");
    a.href = item.url;
    a.id = item.id;
    a.className = "link-btn";
    a.setAttribute("aria-label", item.label);
    if (item.newTab) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }

    const icon = buildIcon(item);
    const label = document.createElement("span");
    label.className = "btn-label";
    label.textContent = item.label;

    if (icon) a.appendChild(icon);
    a.appendChild(label);
    container.appendChild(a);
  });
}

/* ══════════════════════════════════════════════════════════════
   FOOTER YEAR
══════════════════════════════════════════════════════════════ */
function setFooterYear() {
  const el = document.getElementById("footer-year");
  if (el) el.textContent = new Date().getFullYear();
}

/* ══════════════════════════════════════════════════════════════
   INIT
══════════════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  renderLinks();
  setFooterYear();
});
