
const API_URL =
"https://api.open-meteo.com/v1/forecast" +
"?latitude=-7.98&longitude=112.63" +
"&current=temperature_2m,relative_humidity_2m,wind_speed_10m";

// Elemen cuaca
const temperatureValue =
document.getElementById("temperatureValue");
const humidityValue =
document.getElementById("humidityValue");
const systemStatus =
document.getElementById("systemStatus");
const weatherCard =
document.getElementById("weatherCard");

// Elemen input listrik
const voltageInput =
document.getElementById("voltageInput");
const currentInput =
document.getElementById("currentInput");
const calculateButton =
document.getElementById("calculateButton");
const resetButton =
document.getElementById("resetButton");

// Elemen output listrik
const voltageValue =
document.getElementById("voltageValue");
const currentValue =
document.getElementById("currentValue");
const powerValue =
document.getElementById("powerValue");
const statusValue =
document.getElementById("statusValue");
const statusCard =
document.getElementById("statusCard");

// Mengambil data cuaca
fetch(API_URL)
.then(response => {
  if (!response.ok) {
    throw new Error("Gagal mengambil data cuaca");
  }
  return response.json();
})
.then(data => {
  console.log("Data cuaca:", data);

  const current = data.current;

  temperatureValue.textContent =
    current.temperature_2m + " °C";

  humidityValue.textContent =
    current.relative_humidity_2m + " %";

  if (current.temperature_2m >= 32) {
    systemStatus.textContent = "HIGH TEMPERATURE";
    weatherCard.classList.add("warning");
  } else {
    systemStatus.textContent = "NORMAL";
    weatherCard.classList.remove("warning");
  }
})
.catch(error => {
  console.error("API error:", error);
  systemStatus.textContent = "API ERROR";
});

// Event tombol Calculate Power
calculateButton.addEventListener("click", calculatePower);

// Event tombol Reset
resetButton.addEventListener("click", resetDashboard);

function calculatePower() {
const voltage = Number(voltageInput.value);
const current = Number(currentInput.value);

// Validasi input
if (
  voltageInput.value.trim() === "" ||
  currentInput.value.trim() === "" ||
  !Number.isFinite(voltage) ||
  !Number.isFinite(current) ||
  voltage <= 0 ||
  current <= 0
) {
  statusValue.textContent = "INPUT ERROR";
  return;
}

// Rumus daya listrik
const power = voltage * current;

voltageValue.textContent = voltage;
currentValue.textContent = current;
powerValue.textContent = power;

// Hapus status sebelumnya
statusCard.classList.remove(
  "normal", "warning", "danger"
);

// Menentukan status daya
if (power < 500) {
  statusValue.textContent = "LOW LOAD";
  statusCard.classList.add("normal");
} else if (power <= 1000) {
  statusValue.textContent = "NORMAL LOAD";
  statusCard.classList.add("warning");
} else {
  statusValue.textContent = "HIGH LOAD";
  statusCard.classList.add("danger");
}
}

function resetDashboard() {
voltageInput.value = "";
currentInput.value = "";

voltageValue.textContent = "--";
currentValue.textContent = "--";
powerValue.textContent = "--";
statusValue.textContent = "WAITING";

statusCard.classList.remove(
  "normal", "warning", "danger"
);
}
