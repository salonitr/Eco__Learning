function calculateFootprint() {
  const carKm = parseFloat(document.getElementById("carKm").value);
  const electricity = parseFloat(document.getElementById("electricity").value);
  const meatMeals = parseFloat(document.getElementById("meatMeals").value);
  const flights = parseFloat(document.getElementById("flights").value);

  // Approximate emission factors
  const carEmission = carKm * 0.21 * 365; // kg CO₂/year
  const electricityEmission = electricity * 0.85 * 12; // kg CO₂/year
  const meatEmission = meatMeals * 0.5 * 52; // kg CO₂/year
  const flightEmission = flights * 250; // kg CO₂/year

  const total = carEmission + electricityEmission + meatEmission + flightEmission;

  document.getElementById("output").textContent = `${total.toFixed(2)} kg CO₂/year`;
  document.getElementById("result").classList.remove("hidden");
}
