# custom-link-bio

A polished, customisable **Link-in-Bio** page template — built for Malnad Technical Club (MTC) and ready to be duplicated for any customer.

**Live demo:** https://malnadtechnicalclub.github.io/

---

## Project structure

```
custom-link-bio/
├── index.html          ← Page structure + SEO/OG meta tags
├── style.css           ← All design tokens + layout
├── script.js           ← Link/social data + particle system
├── assets/
│   ├── profile.png     ← Profile image (replace per customer)
│   ├── background.jpg  ← Background image (replace per customer)
│   └── favicon.png     ← Browser tab icon
└── README.md
```

---

## Customising for a new customer

### 1 — Replace assets
| File | Purpose |
|---|---|
| `assets/profile.png` | Logo / profile photo (square recommended) |
| `assets/background.jpg` | Background image (optimise to < 500 KB) |
| `assets/favicon.png` | Browser tab icon |

### 2 — Update HTML content
In `index.html` edit:
- `.profile-name` — customer name
- `.profile-handle` — @handle
- `.profile-location` — location text
- `.bio-text` — bio copy
- `#featured-enigma` — featured event link + text
- All `<title>`, `<meta>` and Open Graph tags

### 3 — Update JavaScript data
In `script.js` edit the **CUSTOMIZATION ZONE**:
```js
// Normal link buttons
const LINKS_DATA = [ ... ];

// Social platforms (leave url empty to hide)
const SOCIAL_DATA = [ ... ];
```

### 4 — Tweak CSS variables
In `style.css` edit the **CUSTOMIZATION ZONE** at the top:
```css
:root {
  --brand-primary   : #00c8ff;   /* accent colour */
  --overlay-opacity : 0.62;      /* darken background (0–1) */
  --btn-radius      : 14px;      /* button roundness */
  --featured-bg     : linear-gradient(...);
  /* ...etc */
}
```

---

## Background options

| Option | How |
|---|---|
| **Image** | Replace `assets/background.jpg` |
| **Solid colour** | `.bg-layer { background: #000; background-image: none; }` |
| **Gradient** | `.bg-layer { background: linear-gradient(...); background-image: none; }` |

Adjust `.bg-overlay` opacity via `--overlay-opacity` in `:root`.

---

## Deploying to GitHub Pages

1. Push all files to a GitHub repository
2. Go to **Settings → Pages**
3. Source → **Deploy from branch → main / (root)**
4. Your page is live at `https://<username>.github.io/<repo>/`

---

## Technology stack

- HTML5, CSS3, Vanilla JavaScript
- Google Fonts (Outfit + Inter)
- Font Awesome 6 (icons)
- No build tool, no framework, no backend

---

## Customer workflow

```
Collect: logo, background, name, bio, links, socials
  ↓
Duplicate this repository
  ↓
Replace assets/
  ↓
Edit CUSTOMIZATION ZONE in index.html, script.js, style.css
  ↓
Test on mobile + desktop
  ↓
Push to GitHub → GitHub Pages → live link
```

---

*© Malnad Technical Club — Template by MTC Dev Team*
