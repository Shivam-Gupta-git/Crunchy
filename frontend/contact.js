// Contact form handling
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contact-form");
  const searchInput = document.getElementById("search-product");

  // Handle contact form submission
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
      };

      // Store in localStorage (since we don't have backend)
      const contacts = JSON.parse(localStorage.getItem("contacts") || "[]");
      contacts.push({
        ...formData,
        date: new Date().toISOString(),
      });
      localStorage.setItem("contacts", JSON.stringify(contacts));

      // Show success message
      alert("Thank you for contacting us! We'll get back to you soon.");

      // Reset form
      contactForm.reset();
    });
  }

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
      // You can add search functionality here if needed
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

