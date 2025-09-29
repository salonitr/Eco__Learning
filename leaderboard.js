function goHome() {
  window.location.href = "index.html";
}

const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

leaderboard.sort((a, b) => b.score - a.score);

function renderTable(data) {
  const tbody = document.querySelector("#leaderboardTable tbody");
  tbody.innerHTML = ""; // Clear previous rows

  data.forEach((entry, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${entry.name}</td>
      <td>${entry.topic.charAt(0).toUpperCase() + entry.topic.slice(1)}</td>
      <td>${entry.score}</td>
    `;
    tbody.appendChild(row);
  });
}

function filterByDate() {
  const from = document.getElementById("fromDate").value;
  const to = document.getElementById("toDate").value;

  const filtered = leaderboard.filter(entry => {
    const date = new Date(entry.timestamp);
    return (!from || date >= new Date(from)) && (!to || date <= new Date(to));
  });

  renderTable(filtered);
}

// Initial render
renderTable(leaderboard);