# 🎨 Chibi Profile Hub
A clean, interactive, and data-driven web application designed to showcase a curated collection of 50 chibi profile portraits with live search filtering, featured rankings, and instant save/download actions.

🔗 [Live Demo](https://ojasvini07.github.io/chibi-profile-hub/)

## ✨ Features
- **Data-Driven Gallery:** Dynamically renders 50 chibi portrait cards from a structured `data.json` dataset.
- **Top Featured Spotlight:** Highlights the top 3 ranked portraits (`#1`, `#2`, and `#3`) right at the top of the hub.
- **Live Search & Tag Filtering:** Instant real-time filtering by portrait title, ID, or aesthetic tags with live match counts.
- **Progressive Expansion:** Smooth pagination controls (`Show More Portraits` and `Show All 50`) without page reloads.
- **Save & Download Actions:** Built-in card controls to bookmark favorite avatars and download portrait files directly.

## 🏆 Top Featured Portraits
- 🥇 **#1 Strawberry Scarf Chibi** (`CHIBI-01`) – Cozy winter aesthetic with strawberry-themed scarf details.
- 🥈 **#2 Featured Pick** – Curated spotlight portrait from the 50-piece collection.
- 🥉 **#3 Pixel Frog Study Room** (`CHIBI-47`) – Cozy green pixel-art study desk aesthetic.

## 🛠️ Tech Stack
- **HTML5** – Semantic page structure and accessible layout containers
- **CSS3** – Custom red-and-white palette, cream display cards, and grid styling
- **JavaScript (ES6+)** – Asynchronous JSON loading, DOM rendering, live search filtering, and download handling
- **JSON** – Structured metadata modeling (`id`, `title`, `file`, `tags`, `rank`)
- **GitHub Pages** – Live static site hosting and deployment

## Recent Updates

### Layout & UI Refinement (December 3, 2026)
- **Repositioned Search & Tag Filters:** Moved the search bar and quick aesthetic filter chips below the **Top Featured** spotlight cards so search results and filtered portraits update immediately beneath the controls.
- **Pinned Featured Spotlight:** Kept the `#1`, `#2`, and `#3` ranked portrait cards anchored at the top of the page for instant visual hierarchy.
- **Footer Polish:** Updated the site footer credit to reflect the Crimson & Cream palette and creator attribution.
  

## 📁 Project Structure
```text
chibi-profile-hub/
│
├── index.html          # Main hub layout, featured spotlight, and gallery containers
├── style.css           # Global stylesheet, theme variables, and card grid styling
├── script.js           # JSON data loader, search filter, pagination, and save/download logic
├── data.json           # Structured dataset mapping all 50 chibi portraits and metadata
├── asset/              # High-resolution PNG/JPG chibi portrait assets (CHIBI-01 to CHIBI-50)
└── README.md           # Project documentation

