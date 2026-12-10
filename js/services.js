const serviceList = [
  {
    name: "QUICK LINKS",
    values: ["New Bikes", "Pre-Owned", "Financing", "Get a Quote"],
  },
  {
    name: "SERVICE DEPT.",
    values: ["Service Appointment", "Order Parts"],
  },
  {
    name: "DEALER INFO",
    values: ["About Us", "Location & Directions", "Contact Us"],
  },
];

const serviceListElement = document.getElementById("services-list");

if (serviceListElement) {
  serviceListElement.innerHTML = serviceList
    .map(
      (service) => `
        <div class="service-listed-items">
          <div class="service-title">${service.name}</div>

          <div class="service-items">
            ${service.values
              .map((value) => `<div class="service-item">${value}</div>`)
              .join("")}
          </div>
        </div>
      `
    )
    .join("");
}