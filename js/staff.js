

// Staff Data
const staffList = [
  {
    image: "assets/images/staff-img.png",
  },
  {
    image: "assets/images/staff-img.png",
  },
  {
    image: "assets/images/staff-img.png",
  },
  {
    image: "assets/images/staff-img.png",
  },
  {
    image: "assets/images/staff-img.png",
  }
  
];

const staffContainer = document.getElementById(
  "staff-carousel-container"
);

const staffIndicators = document.getElementById(
  "staff-carousel-indicators"
);

const staffCarouselElement = document.getElementById("staffCarousel");

let staffCarouselInstance = null;

function getStaffItemsPerSlide() {
  return window.innerWidth >= 1024 ? 3 : 2;
}

function renderStaffCarousel() {
  if (!staffContainer || !staffIndicators || !staffCarouselElement) {
    return;
  }

  const itemsPerSlide = getStaffItemsPerSlide();

  staffContainer.innerHTML = "";
  staffIndicators.innerHTML = "";

  for (let i = 0; i < staffList.length; i += itemsPerSlide) {
    const slideItems = staffList.slice(i, i + itemsPerSlide);

    const slideIndex = Math.floor(i / itemsPerSlide);

    // Create slide
    const carouselItem = document.createElement("div");

    carouselItem.className = `carousel-item ${
      slideIndex === 0 ? "active" : ""
    }`;

    carouselItem.innerHTML = `
      <div class="staff-grid">
        ${slideItems
          .map(
            (staff) => `
              <div class="staff-card">
                <div class="staff-image">
                  <img src="${staff.image}" alt="${staff.name}">
                </div>
              </div>
            `
          )
          .join("")}
      </div>
    `;

    staffContainer.appendChild(carouselItem);

    // Create navigation dot
    const indicator = document.createElement("button");

    indicator.type = "button";
    indicator.setAttribute("data-bs-target", "#staffCarousel");
    indicator.setAttribute("data-bs-slide-to", slideIndex);
    indicator.setAttribute("aria-label", `Slide ${slideIndex + 1}`);

    if (slideIndex === 0) {
      indicator.classList.add("active");
      indicator.setAttribute("aria-current", "true");
    }

    staffIndicators.appendChild(indicator);
  }

  // Reinitialize carousel
  if (staffCarouselInstance) {
    staffCarouselInstance.dispose();
  }

  staffCarouselInstance = new bootstrap.Carousel(staffCarouselElement, {
    interval: false,
    ride: false,
    wrap: true,
  });
}

// Initial render
renderStaffCarousel();

// Responsive resizing
let staffResizeTimeout;

window.addEventListener("resize", () => {
  clearTimeout(staffResizeTimeout);

  staffResizeTimeout = setTimeout(() => {
    renderStaffCarousel();
  }, 150);
});
