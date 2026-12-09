
document.addEventListener("DOMContentLoaded", () => {
  // Navbar active state
  const navItems = document.querySelectorAll(".navbar-nav .nav-item");

  navItems.forEach((item) => {
    item.addEventListener("click", (event) => {
      event.preventDefault();

      navItems.forEach((nav) => nav.classList.remove("active"));

      item.classList.add("active");
    });
  });

  // Motorcycle Categories
  const motorcyclesList = [
    {
      name: "ADVENTURE",
      image: "assets/images/motorcycles/motor-adventure.png",
    },
    {
      name: "MODERN CLASSIC",
      image: "assets/images/motorcycles/motor-modern-classics.png",
    },
    {
      name: "MOTORCROSS",
      image: "assets/images/motorcycles/motor-motorcross.png",
    },
    {
      name: "ROADSTER",
      image: "assets/images/motorcycles/motor-roadsters.png",
    },
    {
      name: "ROCKET 3",
      image: "assets/images/motorcycles/motor-rocket-3.png",
    },
    {
      name: "SPORT",
      image: "assets/images/motorcycles/motor-sport.png",
    },
  ];

  const container = document.getElementById("motorcycle-container");

  if (container) {
    motorcyclesList.forEach((motorcycle) => {
      container.innerHTML += `
        <div class="motorcycle-card">
          <img src="${motorcycle.image}" alt="${motorcycle.name}">
          <h6>${motorcycle.name}</h6>
          <a href="#">Shop Now</a>
        </div>
      `;
    });
  }

  // Featured Motorcycles
  const motorcycleFeatureList = [
    {
      name: "Used 2018 Triumph STREET TRIPLE R",
      image: "assets/images/featured-vehicles/bike-1.png",
      price: "$6,895",
      stock: "TCR297B",
    },
    {
      name: "New 2024 Triumph STREET TRIPLE R",
      image: "assets/images/featured-vehicles/bike-2.png",
      price: "$9,445",
      stock: "TCR271",
    },
    {
      name: "New 2024 Triumph STREET TRIPLE R",
      image: "assets/images/featured-vehicles/bike-3.png",
      price: "$8,695",
      stock: "TCR270",
    },
    {
      name: "New 2024 Triumph STREET TRIPLE R",
      image: "assets/images/featured-vehicles/bike-1.png",
      price: "$9,695",
      stock: "TCR277",
    },
     {
      name: "New 2024 Triumph STREET TRIPLE R",
      image: "assets/images/featured-vehicles/bike-3.png",
      price: "$8,695",
      stock: "TCR270",
    },
  ];

  const featuredContainer = document.getElementById(
    "featured-motorcycle-container"
  );

  const carouselElement = document.getElementById(
    "featuredMotorcycleCarousel"
  );

  const indicatorsContainer = document.getElementById(
    "featured-motorcycle-indicators"
  );

  if (!featuredContainer || !carouselElement || !indicatorsContainer) {
    return;
  }

  let carouselInstance = null;
  let resizeTimeout;

  // Determine how many motorcycles to display
  function getItemsPerSlide() {
    if (window.innerWidth >= 1920) return 4;
    if (window.innerWidth >= 1024) return 3;
    return 1;
  }

  // Render Carousel
  function renderMotorcycleCarousel() {
    const itemsPerSlide = getItemsPerSlide();

    featuredContainer.innerHTML = "";
    indicatorsContainer.innerHTML = "";

    for (
      let i = 0;
      i < motorcycleFeatureList.length;
      i += itemsPerSlide
    ) {
      const slideItems = motorcycleFeatureList.slice(
        i,
        i + itemsPerSlide
      );

      const slideIndex = Math.floor(i / itemsPerSlide);

      // Create Carousel Slide
      const carouselItem = document.createElement("div");

      carouselItem.className = `carousel-item ${
        slideIndex === 0 ? "active" : ""
      }`;

      carouselItem.innerHTML = `
        <div class="featured-motorcycle-grid">
          ${slideItems
            .map(
              (motorcycle) => `
                <div class="featured-motorcycle-card">
                  <img src="${motorcycle.image}" alt="${motorcycle.name}">

                  <div class="featured-motorcycle-details">
                    <h5>${motorcycle.name}</h5>
                    <p>Price: ${motorcycle.price}</p>
                    <p>Stock #: ${motorcycle.stock}</p>
                   <p ><button class="btn view-details-btn">
                   <i class="bi bi-info-circle"></i> View Details
                   </button></p>
                  </div>
                </div>
              `
            )
            .join("")}
        </div>
      `;

      featuredContainer.appendChild(carouselItem);

      // Create Indicator Dot
      const indicator = document.createElement("button");

      indicator.type = "button";
      indicator.setAttribute(
        "data-bs-target",
        "#featuredMotorcycleCarousel"
      );
      indicator.setAttribute("data-bs-slide-to", slideIndex);
      indicator.setAttribute("aria-label", `Slide ${slideIndex + 1}`);

      if (slideIndex === 0) {
        indicator.classList.add("active");
        indicator.setAttribute("aria-current", "true");
      }

      indicatorsContainer.appendChild(indicator);
    }

    // Reinitialize Bootstrap Carousel
    if (carouselInstance) {
      carouselInstance.dispose();
    }

    carouselInstance = new bootstrap.Carousel(carouselElement, {
      interval: false,
      ride: false,
      wrap: true,
    });
  }

  // Initial render
  renderMotorcycleCarousel();

  // Re-render when screen size changes
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(() => {
      renderMotorcycleCarousel();
    }, 150);
  });
});
