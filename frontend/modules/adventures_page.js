import config from "../conf/index.js";

//Implementation to extract city from query params
function getCityFromURL(search) {
  const params = new URLSearchParams(search);
  return params.get("city");
}

//Implementation of fetch call with a paramterized input based on city
async function fetchAdventures(city) {
  try {
    const res = await fetch(config.backendEndpoint + `/adventures?city=${city}`);
    const data = await res.json();
    return data;
  } catch (err) {
    return null;
  }
}

//Implementation of DOM manipulation to add adventures for the given city from list of adventures
function addAdventureToDOM(adventures) {
  const container = document.getElementById("data");

  adventures.forEach((adventure) => {
    const col = document.createElement("div");
    col.className = "col-6 col-lg-3 mb-4";

    col.innerHTML = `
      <a href="detail/?adventure=${adventure.id}" id="${adventure.id}">
        <div class="activity-card">
          <div class="category-banner">${adventure.category}</div>
          <img src="${adventure.image}" alt="${adventure.name}" />
          <div class="w-100 px-3 pt-2">
            <div class="d-flex justify-content-between flex-wrap">
              <h5>${adventure.name}</h5>
              <p>₹${adventure.costPerHead}</p>
            </div>
            <div class="d-flex justify-content-between flex-wrap">
              <h5>Duration</h5>
              <p>${adventure.duration} Hours</p>
            </div>
          </div>
        </div>
      </a>
    `;

    container.appendChild(col);
  });
}

//Filter by duration (low and high are inclusive)
function filterByDuration(list, low, high) {
  return list.filter((adv) => adv.duration >= low && adv.duration <= high);
}

//Filter by category (keeps adventures in ANY of the selected categories)
function filterByCategory(list, categoryList) {
  return list.filter((adv) => categoryList.includes(adv.category));
}

// filters object looks like this filters = { duration: "", category: [] };
function filterFunction(list, filters) {
  let result = list;

  // Duration filter, e.g. "6-12" -> low = 6, high = 12
  if (filters.duration && filters.duration.length > 0) {
    const [low, high] = filters.duration.split("-").map(Number);
    result = filterByDuration(result, low, high);
  }

  // Category filter
  if (filters.category && filters.category.length > 0) {
    result = filterByCategory(result, filters.category);
  }

  // No filters: returns the original list
  return result;
}

//Save filters to localStorage as a string
function saveFiltersToLocalStorage(filters) {
  localStorage.setItem("filters", JSON.stringify(filters));
  return true;
}

//Read filters back from localStorage as an object (null if nothing saved)
function getFiltersFromLocalStorage() {
  const saved = localStorage.getItem("filters");
  return saved ? JSON.parse(saved) : null;
}

//Update the duration dropdown and build the category pills
function generateFilterPillsAndUpdateDOM(filters) {
  // 1. Duration dropdown shows the saved value (or the placeholder)
  const durationSelect = document.getElementById("duration-select");
  if (filters.duration) {
    durationSelect.value = filters.duration;
  } else {
    durationSelect.selectedIndex = 0;
  }

  // 2. Category pills
  const pillContainer = document.getElementById("category-list");
  pillContainer.textContent = "";
  filters.category.forEach((cat) => {
    const pill = document.createElement("div");
    pill.className = "category-filter";
    pill.textContent = cat;
    pillContainer.appendChild(pill);
  });
}

export {
  getCityFromURL,
  fetchAdventures,
  addAdventureToDOM,
  filterByDuration,
  filterByCategory,
  filterFunction,
  saveFiltersToLocalStorage,
  getFiltersFromLocalStorage,
  generateFilterPillsAndUpdateDOM,
};
