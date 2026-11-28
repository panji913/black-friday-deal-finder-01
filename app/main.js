// App entry: hash router + filter state. No network, no storage — the page
// re-renders from data.js on every hash change, and filter state lives only
// in memory for the session.
import { DEALS } from "./data.js";
import { detailView, listView, verifyView } from "./views.js";

const view = document.getElementById("view");

const state = {
  q: "",
  category: "All",
  store: "All",
  sort: "discount",
  onlyReal: false,
};

function render() {
  const hash = window.location.hash || "#/";
  const parts = hash.replace(/^#\//, "").split("/");
  if (parts[0] === "deal" && parts[1]) {
    const deal = DEALS.find((d) => d.id === parts[1]);
    view.innerHTML = deal
      ? detailView(deal)
      : `<p class="empty">No deal with that id. <a href="#/">Back to all deals</a>.</p>`;
    window.scrollTo(0, 0);
    return;
  }
  if (parts[0] === "how-we-verify") {
    view.innerHTML = verifyView();
    window.scrollTo(0, 0);
    return;
  }
  if (parts[0] === "real-deals") {
    state.onlyReal = true;
    state.category = "All";
  } else if (parts[0] === "category" && parts[1]) {
    state.category = decodeURIComponent(parts[1]);
    state.onlyReal = false;
  }
  view.innerHTML = listView(state);
  wireControls();
}

function wireControls() {
  const q = document.getElementById("q");
  const store = document.getElementById("store");
  const sort = document.getElementById("sort");
  const onlyReal = document.getElementById("only-real");
  if (!q) return;
  q.addEventListener("input", () => {
    state.q = q.value;
    refreshList(true);
  });
  store.addEventListener("change", () => {
    state.store = store.value;
    refreshList(false);
  });
  sort.addEventListener("change", () => {
    state.sort = sort.value;
    refreshList(false);
  });
  onlyReal.addEventListener("change", () => {
    state.onlyReal = onlyReal.checked;
    refreshList(false);
  });
  view.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      render();
    });
  });
}

// Re-render the list view. When the user is typing, keep the search box
// focused and the caret where it was.
function refreshList(typing) {
  let caret = 0;
  if (typing) {
    const q = document.getElementById("q");
    caret = q ? q.selectionStart ?? q.value.length : 0;
  }
  view.innerHTML = listView(state);
  wireControls();
  if (typing) {
    const next = document.getElementById("q");
    if (next) {
      next.focus();
      next.setSelectionRange(caret, caret);
    }
  }
}

window.addEventListener("hashchange", render);
render();
