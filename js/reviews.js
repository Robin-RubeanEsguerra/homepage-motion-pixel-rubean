// Reviews Data
const reviewsList = [
  {
    name: "Scott Hoofnagle",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    date: "2024-10-02",
  },
  {
    name: "Anthony M",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    date: "2024-10-01",
  },
  {
    name: "jonas",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    date: "2024-09-14",
  },
  {
    name: "Deasal Conner",
    text: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    date: "2024-09-03",
  },
  {
    name: "David Wilson",
    text: "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra.",
    date: "2024-09-16",
  },
];

const reviewsContainer = document.getElementById("reviews-carousel-container");

const reviewsIndicators = document.getElementById(
  "reviews-carousel-indicators",
);

const reviewsCarouselElement = document.getElementById("reviewsCarousel");

let reviewsCarouselInstance = null;

function getReviewsPerSlide() {
  if (window.innerWidth >= 1920) return 5;
  if (window.innerWidth >= 1024) return 3;
  return 1;
}

// Avatar colors - picked deterministically from the reviewer's name
// so colors stay consistent across carousel re-renders
const avatarColors = [
  "#e70033",
  "#2e4d9e",
  "#0f766e",
  "#7c3aed",
  "#b45309",
  "#be185d",
  "#0369a1",
  "#4d7c0f",
];

function getAvatarColor(name) {
  let hash = 0;

  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  return avatarColors[Math.abs(hash) % avatarColors.length];
}

function renderReviewsCarousel() {
  if (!reviewsContainer || !reviewsIndicators || !reviewsCarouselElement) {
    return;
  }

  const itemsPerSlide = getReviewsPerSlide();

  reviewsContainer.innerHTML = "";
  reviewsIndicators.innerHTML = "";

  for (let i = 0; i < reviewsList.length; i += itemsPerSlide) {
    const slideItems = reviewsList.slice(i, i + itemsPerSlide);

    const slideIndex = Math.floor(i / itemsPerSlide);

    // Create slide
    const carouselItem = document.createElement("div");

    carouselItem.className = `carousel-item ${
      slideIndex === 0 ? "active" : ""
    }`;

  carouselItem.innerHTML = `
  <div class="reviews-grid">
    ${slideItems
      .map(
        (review) => `
          <div class="review-card">
            <div class=" ">
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex column-gap-2 align-items-center">
                  <div
                    class="review-profile"
                    style="background-color: ${getAvatarColor(review.name)}"
                  >
                    ${review.name.charAt(0).toUpperCase()}
                  </div>

                  <div class="d-flex flex-column ">
                    <div class="review-author">${review.name}</div>
                    <div class="review-date">${review.date}</div>
                  </div>

                  </div>
                  <img
                    class="review-google"
                    src="assets/images/google-img.png"
                    alt="Google"
                  />
                </div>
              </div>
                <div class="review-star">⭐⭐⭐⭐⭐</div>

            <p class="review-text">${review.text}</p>

            <p class="text-muted">Read more</p>
          </div>
        `,
      )
      .join("")}
  </div>
`;

    reviewsContainer.appendChild(carouselItem);

    // Create navigation dot
    const indicator = document.createElement("button");

    indicator.type = "button";
    indicator.setAttribute("data-bs-target", "#reviewsCarousel");
    indicator.setAttribute("data-bs-slide-to", slideIndex);
    indicator.setAttribute("aria-label", `Slide ${slideIndex + 1}`);

    if (slideIndex === 0) {
      indicator.classList.add("active");
      indicator.setAttribute("aria-current", "true");
    }

    reviewsIndicators.appendChild(indicator);
  }

  // Reinitialize carousel
  if (reviewsCarouselInstance) {
    reviewsCarouselInstance.dispose();
  }

  reviewsCarouselInstance = new bootstrap.Carousel(reviewsCarouselElement, {
    interval: false,
    ride: false,
    wrap: true,
  });
}

// Initial render
renderReviewsCarousel();

// Responsive resizing
let reviewsResizeTimeout;

window.addEventListener("resize", () => {
  clearTimeout(reviewsResizeTimeout);

  reviewsResizeTimeout = setTimeout(() => {
    renderReviewsCarousel();
  }, 150);
});
