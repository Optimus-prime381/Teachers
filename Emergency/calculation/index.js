let selectedDates = [];

document.getElementById("month-picker").addEventListener("change", renderCalendar);

function renderCalendar() {
  const calendarDiv = document.getElementById("calendar");
  calendarDiv.innerHTML = "";

  const selectedMonth = document.getElementById("month-picker").value;
  if (!selectedMonth) return;

  const [year, month] = selectedMonth.split("-");
  const daysInMonth = new Date(year, month, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${month.padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const btn = document.createElement("button");
    btn.textContent = day;

    btn.onclick = () => toggleDate(dateStr, btn);
    calendarDiv.appendChild(btn);
  }
}

function toggleDate(dateStr, button) {
  const index = selectedDates.indexOf(dateStr);
  if (index > -1) {
    selectedDates.splice(index, 1);
    button.classList.remove("selected");
  } else {
    selectedDates.push(dateStr);
    button.classList.add("selected");
  }

  updateSelectedDates();
  updateTopicInputs();
}

function updateSelectedDates() {
  const display = document.getElementById("selected-dates");
  display.textContent = `Selected Dates: ${selectedDates.join(", ")}`;
}

function updateTopicInputs() {
  const topicContainer = document.getElementById("topic-entries");
  topicContainer.innerHTML = "";

  selectedDates.forEach(date => {
    const group = document.createElement("div");
    group.className = "form-group";
    group.innerHTML = `
      <label>Topic for ${date}:</label>
      <input type="text" data-date="${date}" placeholder="Enter topic for ${date}">
    `;
    topicContainer.appendChild(group);
  });
}

function calculateTotals() {
  const hourlyRate = parseFloat(document.getElementById("hourly-rate").value);
  if (isNaN(hourlyRate)) {
    alert("Please enter a valid hourly rate.");
    return;
  }

  const totalHours = selectedDates.length;
  const totalTopics = document.querySelectorAll('#topic-entries input[type="text"]').length;

  const totalRupees = totalHours * hourlyRate;
  const totalDollars = totalRupees / 80;

  document.getElementById("total-hours").textContent = totalHours;
  document.getElementById("total-topics").textContent = totalTopics;
  document.getElementById("total-rupees").textContent = `₹${totalRupees.toFixed(2)}`;
  document.getElementById("total-dollars").textContent = `$${totalDollars.toFixed(2)}`;
}

function downloadPDF() {
  const element = document.querySelector(".container");
  const opt = {
    margin: 0.5,
    filename: 'class-summary.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
  };
  html2pdf().set(opt).from(element).save();
}

function clearAll() {
  if (confirm("Are you sure you want to clear everything?")) {
    document.getElementById("student-name").value = "";
    document.getElementById("hourly-rate").value = "";
    document.getElementById("month-picker").value = "";
    document.getElementById("calendar").innerHTML = "";
    document.getElementById("selected-dates").textContent = "";
    document.getElementById("topic-entries").innerHTML = "";
    document.getElementById("total-hours").textContent = "0";
    document.getElementById("total-topics").textContent = "0";
    document.getElementById("total-rupees").textContent = "₹0.00";
    document.getElementById("total-dollars").textContent = "$0.00";
    selectedDates = [];
  }
}
