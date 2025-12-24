// About page functionality
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("search-product");

  // Search functionality
  if (searchInput) {
    const searchResults = document.createElement("div");
    searchResults.className = "search-results";
    searchResults.style.cssText = `
      position: absolute;
      top: 100%;
      left: 0;
      width: 100%;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      max-height: 300px;
      overflow-y: auto;
      display: none;
      z-index: 1000;
    `;

    searchInput.parentNode.insertBefore(
      searchResults,
      searchInput.nextSibling
    );

    searchInput.addEventListener("input", function () {
      const searchTerm = this.value.toLowerCase().trim();
      if (searchTerm.length < 2) {
        searchResults.style.display = "none";
        return;
      }
      searchResults.style.display = "none";
    });

    document.addEventListener("click", function (e) {
      if (
        !searchInput.contains(e.target) &&
        !searchResults.contains(e.target)
      ) {
        searchResults.style.display = "none";
      }
    });
  }
});

function toggleDropdown() {
  document.getElementById("myDropdown").classList.toggle("show");
}

window.onclick = function (event) {
  if (!event.target.matches(".dropbtn")) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    for (let i = 0; i < dropdowns.length; i++) {
      let openDropdown = dropdowns[i];
      if (openDropdown.classList.contains("show")) {
        openDropdown.classList.remove("show");
      }
    }
  }
};

