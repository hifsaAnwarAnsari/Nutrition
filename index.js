
document.addEventListener("DOMContentLoaded", function() {
  const dateContainer = document.getElementById('date-container');
  const today = new Date();
  let currentStartDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 2); // Start 2 days before today

  // Function to format a date
  function formatDate(date) {
    const options = { weekday: 'short', day: 'numeric' };
    return {
      weekday: date.toLocaleDateString(undefined, { weekday: 'short' }),
      day: date.getDate()
    };
  }

  // Render dates dynamically
  function renderDates() {
    dateContainer.innerHTML = '';
    for (let i = 0; i < 7; i++) { // Show 7 dates
      const currentDate = new Date(currentStartDate);
      currentDate.setDate(currentStartDate.getDate() + i);

      const { weekday, day } = formatDate(currentDate);
      const dateDiv = document.createElement('div');
      dateDiv.className = `date ${isToday(currentDate) ? 'active' : ''}`;
      dateDiv.innerHTML = `<span class="day">${day}</span><span class="weekday">${weekday}</span>`;
      dateContainer.appendChild(dateDiv);
    }
  }

  // Check if a date is today
  function isToday(date) {
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }

  // Initial render
  renderDates();

  // Navigate dates
  document.getElementById('prev').addEventListener('click', () => {
    currentStartDate.setDate(currentStartDate.getDate() - 7);
    renderDates();
  });

  document.getElementById('next').addEventListener('click', () => {
    currentStartDate.setDate(currentStartDate.getDate() + 7);
    renderDates();
  });
});



// Track the total water added
let totalWaterAdded = 0;
let currentGlass = 1;
const addWaterPerGlass = 2.5; // Amount of water added per glass

// Function to update the water values in the header
function updateWaterValues() {
const addWaterValue = document.getElementById('add-water-value');
const totalWaterValue = document.getElementById('total-water-value');

addWaterValue.textContent = totalWaterAdded.toFixed(1); // Show the total water added in ml
totalWaterValue.textContent = (12.5 + totalWaterAdded / 1000).toFixed(1); // Show total water in L
}

// Function to handle the "add water" button click and fill glasses
function fillGlass(glassId) {
const glass = document.getElementById(glassId);
const addButton = glass.querySelector('.add-water');

if (glass.classList.contains('filled')) return; // Avoid filling a glass more than once

// Fill the glass and add the water
glass.classList.add('filled');
addButton.style.display = 'none'; // Hide the plus button on the filled glass

// Add water to the total
totalWaterAdded += addWaterPerGlass;
updateWaterValues();

// Show the next plus button and enable the next glass
if (currentGlass < 5) {
 currentGlass++;
 const nextGlass = document.getElementById('glass' + currentGlass);
 const nextButton = nextGlass.querySelector('.add-water');
 nextButton.style.display = 'flex'; // Show the plus button on the next glass
 nextGlass.style.pointerEvents = 'auto'; // Enable the next glass for filling
}
}

// Show the plus button on the first glass
document.getElementById('add-water1').style.display = 'flex';
document.getElementById('glass1').style.pointerEvents = 'auto'; // Enable first glass for filling

// Disable clicking on other glasses initially
for (let i = 2; i <= 5; i++) {
const glass = document.getElementById('glass' + i);
glass.style.pointerEvents = 'none'; // Disable the glass until the previous one is filled
}

// Add click event listeners to the glasses
for (let i = 1; i <= 5; i++) {
const glass = document.getElementById('glass' + i);
glass.addEventListener('click', function() {
 if (!glass.classList.contains('filled') && glass.style.pointerEvents !== 'none') {
   fillGlass('glass' + i);
 }
});
}


$(".sidebar-dropdown > a").click(function () {
  $(".sidebar-submenu").slideUp(200);
  if (
      $(this)
          .parent()
          .hasClass("active")
  ) {
      $(".sidebar-dropdown").removeClass("active");
      $(this)
          .parent()
          .removeClass("active");
  } else {
      $(".sidebar-dropdown").removeClass("active");
      $(this)
          .next(".sidebar-submenu")
          .slideDown(200);
      $(this)
          .parent()
          .addClass("active");
  }
})
