const container = document.getElementById("services-container");
const searchInput = document.getElementById("search-input");
const filtersContainer = document.getElementById("filters-container");
const noResultsMsg = document.getElementById("no-results");

const categories = ["Tous", ...new Set(services.map((s) => s.category))];

categories.forEach((cat) => {
  const btn = document.createElement("button");
  btn.className = `filter-btn px-4 py-2 rounded-md font-bold text-xs uppercase tracking-wide border transition-colors ${cat === "Tous" ? "bg-red-700 text-white border-red-700 active" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100 hover:text-gray-900"}`;
  btn.setAttribute("data-filter", cat);
  btn.textContent = cat;
  filtersContainer.appendChild(btn);
});

const filterButtons = document.querySelectorAll(".filter-btn");

function renderCards(filterCategory = "Tous", searchQuery = "") {
  container.innerHTML = "";
  let cardsCount = 0;

  const filteredServices = services.filter((service) => {
    const matchCategory =
      filterCategory === "Tous" || service.category === filterCategory;
    const matchSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  filteredServices.forEach((service) => {
    cardsCount++;
    const card = document.createElement("div");

    // Structure de la carte mise à jour pour enlever le padding global
    // et séparer l'image du contenu textuel. On utilise overflow-hidden pour que l'image respecte les bords arrondis.
    card.className =
      "bg-white border border-gray-200 rounded-lg flex flex-col justify-between group hover:shadow-lg hover:border-amber-400 transition-all overflow-hidden";

    // URL de l'API Microlink pour générer un aperçu visuel (capture d'écran du site)
    const previewUrl = `https://api.microlink.io/?url=${encodeURIComponent(service.url)}&screenshot=true&meta=false&embed=screenshot.url`;

    card.innerHTML = `
            <!-- En-tête : Image d'aperçu -->
            <div class="h-40 bg-gray-100 border-b border-gray-200 relative overflow-hidden">
                <!-- Image chargée via l'API. Si elle échoue, on a le fond gris. -->
                <img src="${previewUrl}" alt="Aperçu de ${service.name}" 
                     class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                     onerror="this.style.display='none'">
                
                <!-- Badge Catégorie superposé sur l'image -->
                <div class="absolute top-3 left-3 flex items-center gap-2 bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded shadow-sm border border-gray-100">
                    <span class="text-green-700 flex items-center justify-center">
                        <i class="${service.icon}"></i>
                    </span>
                    <span class="text-[10px] font-bold text-gray-700 uppercase tracking-wider">${service.category}</span>
                </div>
            </div>

            <!-- Corps de la carte -->
            <div class="p-5 flex flex-col flex-grow">
                <h3 class="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-700 transition-colors">${service.name}</h3>
                <p class="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">${service.desc}</p>
                
                <!-- Bouton -->
                <a href="${service.url}" target="_blank" rel="noopener noreferrer" 
                   class="block w-full text-center bg-green-700 text-white font-semibold py-2.5 px-4 rounded hover:bg-green-800 focus:ring-2 focus:ring-green-500 outline-none transition-colors mt-auto">
                    <i class="fa-solid fa-arrow-up-right-from-square mr-2 text-xs text-green-200"></i> Accéder au site
                </a>
            </div>
        `;
    container.appendChild(card);
  });

  if (cardsCount === 0) {
    noResultsMsg.classList.remove("hidden");
  } else {
    noResultsMsg.classList.add("hidden");
  }
}

searchInput.addEventListener("input", (e) => {
  const activeCategory = document
    .querySelector(".filter-btn.active")
    .getAttribute("data-filter");
  renderCards(activeCategory, e.target.value);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove(
        "bg-red-700",
        "text-white",
        "active",
        "border-red-700",
      );
      btn.classList.add("bg-white", "text-gray-600", "border-gray-300");
    });
    button.classList.remove("bg-white", "text-gray-600", "border-gray-300");
    button.classList.add(
      "bg-red-700",
      "text-white",
      "active",
      "border-red-700",
    );

    const category = button.getAttribute("data-filter");
    renderCards(category, searchInput.value);
  });
});

renderCards();
