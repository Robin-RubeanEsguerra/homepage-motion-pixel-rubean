const weekList=[
    {
        day:"MONDAY",
        hours:"CLOSED"
    },
     {
        day:"TUESDAY",
        hours:"8:30 AM - 5:00 PM"
    },
    {
        day:"WEDNESDAY",
        hours:"8:30 AM - 5:00 PM"
    },
    {
        day:"THURSDAY",
        hours:"8:30 AM - 5:00 PM"
    },
    {
        day:"FRIDAY",
        hours:"8:30 AM - 5:00 PM"
    },
    {
        day:"SATURDAY",
        hours:"8:30 AM - 4:00 PM"
    },
    {
        day:"SUNDAY",
        hours:"CLOSED"
    },
]

const weekListElements = document.querySelectorAll(".week-list");

weekListElements.forEach((weekListElement) => {
  weekListElement.innerHTML = weekList
    .map(
      (day) => `
        <div class="week-day">
          <span>${day.day}</span>
          <span class="week-hours ${day.hours === "CLOSED" ? "closed" : ""}">${day.hours}</span>
        </div>
      `
    )
    .join("");
});