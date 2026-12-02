const INITIAL_BATCH_SIZE = 12;
const BATCH_STEP = 12;
const STORAGE_KEY = "chibi_profile_saved_ids_v1";

let allPortraits = [];
let visibleCount = INITIAL_BATCH_SIZE;
let activeTag = "all";
let searchQuery = "";
let savedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));

const featuredGridEl = document.getElementById("featured-grid");
const portraitGridEl = document.getElementById("portrait-grid");
const searchInputEl = document.getElementById("search-input");
const clearSearchBtnEl = document.getElementById("clear-search-btn");
const tagChipsContainerEl = document.getElementById("tag-chips");
const loadMoreBtnEl = document.getElementById("load-more-btn");
const showAllBtnEl = document.getElementById("show-all-btn");
const visibleStatusEl = document.getElementById("visible-status");
const collectionCountEl = document.getElementById("collection-count");

function persistSavedIds() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...savedIds]));
}

function toggleSaved(id) {
  if (savedIds.has(id)) {
    savedIds.delete(id);
  } else {
    savedIds.add(id);
  }
  persistSavedIds();
  renderAll();
}

function createCardElement(item) {
  const article = document.createElement("article");
  article.className = item.rank ? "portrait-card is-featured" : "portrait-card";
  if (item.rank) {
    article.dataset.rank = String(item.rank);
  }

  const isSaved = savedIds.has(item.id);
  const downloadName = item.file.split("/").pop();

  const rankBadgeHtml = item.rank
    ? `<span class="rank-badge rank-${item.rank}" aria-label="Rank ${item.rank}">#${item.rank}</span>`
    : "";

  article.innerHTML = `
    ${rankBadgeHtml}
    <div class="card-image-frame">
      <img src="${item.file}" alt="${item.title}" loading="lazy" />
    </div>
    <div class="card-footer">
      <div class="card-meta">
        <span class="card-id">${item.id}</span>
        <span class="card-title" title="${item.title}">${item.title}</span>
      </div>
      <div class="card-actions">
        <button
          type="button"
          class="paw-action-btn ${isSaved ? "is-saved" : ""}"
          data-fav-id="${item.id}"
          aria-pressed="${isSaved}"
          aria-label="${isSaved ? "Remove tulip save" : "Save with tulip mark"}"
          title="${isSaved ? "Saved with tulip" : "Save favorite (Tulip)"}"
        >
          <span class="paw-symbol" aria-hidden="true">&#128062;</span>
          <span class="hover-cue" aria-hidden="true">${isSaved ? "&#127799; Saved" : "&#127799; Save"}</span>
        </button>
        <a
          href="${item.file}"
          download="${downloadName}"
          class="paw-action-btn download-cue"
          aria-label="Download ${item.title}"
          title="Download portrait"
        >
          <span class="paw-symbol" aria-hidden="true">&#128062;</span>
          <span class="hover-cue" aria-hidden="true">&#11015; DL</span>
        </a>
      </div>
    </div>
  `;

  const favBtn = article.querySelector("[data-fav-id]");
  favBtn.addEventListener("click", () => toggleSaved(item.id));

  return article;
}

function getFilteredPortraits() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return allPortraits.filter((item) => {
    const matchesTag =
      activeTag === "all" ||
      (Array.isArray(item.tags) && item.tags.includes(activeTag));

    const searchableText = [
      item.id,
      item.title,
      ...(item.tags || [])
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery =
      !normalizedQuery || searchableText.includes(normalizedQuery);

    return matchesTag && matchesQuery;
  });
}

function renderFeatured() {
  const topThree = [...allPortraits]
    .filter((item) => item.rank === 1 || item.rank === 2 || item.rank === 3)
    .sort((a, b) => a.rank - b.rank);

  if (topThree.length === 0) return;

  featuredGridEl.innerHTML = "";
  topThree.forEach((item) => {
    featuredGridEl.appendChild(createCardElement(item));
  });
}

function renderGallery() {
  const filtered = getFilteredPortraits();
  const sliceToShow = filtered.slice(0, visibleCount);

  portraitGridEl.innerHTML = "";

  if (sliceToShow.length === 0) {
    portraitGridEl.innerHTML = `
      <div class="empty-state">
        No portraits match your current filter or search. Try clearing the search or picking "All".
      </div>
    `;
    visibleStatusEl.textContent = "0 matching portraits";
    loadMoreBtnEl.style.display = "none";
    showAllBtnEl.style.display = "none";
    return;
  }

  sliceToShow.forEach((item) => {
    portraitGridEl.appendChild(createCardElement(item));
  });

  visibleStatusEl.textContent = `Showing ${sliceToShow.length} of ${filtered.length} matching (${allPortraits.length} total)`;

  const hasMore = sliceToShow.length < filtered.length;
  loadMoreBtnEl.style.display = hasMore ? "inline-flex" : "none";
  showAllBtnEl.style.display = hasMore ? "inline-flex" : "none";
}

function renderAll() {
  renderFeatured();
  renderGallery();
}

function bindEvents() {
  searchInputEl.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    visibleCount = INITIAL_BATCH_SIZE;
    renderGallery();
  });

  clearSearchBtnEl.addEventListener("click", () => {
    searchQuery = "";
    searchInputEl.value = "";
    visibleCount = INITIAL_BATCH_SIZE;
    renderGallery();
    searchInputEl.focus();
  });

  tagChipsContainerEl.addEventListener("click", (event) => {
    const chip = event.target.closest(".tag-chip");
    if (!chip) return;

    activeTag = chip.dataset.tag || "all";
    visibleCount = INITIAL_BATCH_SIZE;

    document.querySelectorAll(".tag-chip").forEach((btn) => {
      btn.classList.toggle("is-active", btn === chip);
    });

    renderGallery();
  });

  loadMoreBtnEl.addEventListener("click", () => {
    visibleCount += BATCH_STEP;
    renderGallery();
  });

  showAllBtnEl.addEventListener("click", () => {
    visibleCount = allPortraits.length;
    renderGallery();
  });
}

async function initGallery() {
  bindEvents();

  try {
    const response = await fetch("data.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    allPortraits = Array.isArray(data) ? data : [];
    collectionCountEl.textContent = `${allPortraits.length} Curated Portraits`;
    renderAll();
  } catch (error) {
    console.error("Failed to load data.json:", error);
    portraitGridEl.innerHTML = `
      <div class="empty-state">
        Could not load <strong>data.json</strong>. Make sure you are viewing this page through VS Code Live Server and that <code>data.json</code> has valid JSON syntax.
      </div>
    `;
    visibleStatusEl.textContent = "Error loading portraits";
  }
}

initGallery();