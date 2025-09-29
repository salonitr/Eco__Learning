// Get DOM Elements
const searchButton = document.getElementById('searchButton');
const resultsDiv = document.getElementById('results');
const registerButton = document.getElementById('registerButton');
const loginSignupButton = document.getElementById('loginSignupButton');



  
  function searchTopic() {
    const input = document.getElementById("searchInput").value.toLowerCase().trim();
    const validTopics = ["climate", "pollution", "biodiversity", "energy", "waste"];

    if (validTopics.includes(input)) {
      window.location.href = `quiz.html?topic=${input}`;
    } else {
      alert("Topic not found. Try: climate, pollution, biodiversity, energy, waste");
    }
  }


   

   

   

   



   











   
   
const events = [
  {
    title: "Earth Day Celebration",
    date: "2025-04-22",
    description: "Tree planting and awareness activities.",
    image: "https://th.bing.com/th/id/OIP.W6qM-uX52gS3UwVNcm7lAAAAAA?w=267&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    title: "World Environment Day",
    date: "2025-06-05",
    description: "Clean-up drive and poster competition.",
    image: "https://tse2.mm.bing.net/th/id/OIP.sHK3-r-WzaQXO45Ow7M3xQHaEa?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    title: "Plastic-Free Week",
    date: "2025-10-01",
    description: "Avoid single-use plastic for a week.",
    image: "https://th.bing.com/th/id/OIP.UlpC5Xo2wQ3lCxziFAApawHaFj?w=224&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    title: "Green Innovation Fair",
    date: "2025-11-15",
    description: "Showcase of eco-friendly student inventions.",
    image: "https://th.bing.com/th/id/OIP._swekQpevf5JhVW_GaDpvQHaE4?w=259&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    title: "Eco Art Festival",
    date: "2025-12-10",
    description: "Art made from recycled materials.",
    image: "https://th.bing.com/th/id/OIP.RnqEE4JZuFkcQ9L1JYllrwHaHa?w=184&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  }
];

const container = document.getElementById("events-container");
const popup = document.getElementById("event-popup");
const popupTitle = document.getElementById("popup-title");
const popupDate = document.getElementById("popup-date");
const popupDescription = document.getElementById("popup-description");
const nameInput = document.getElementById("nameInput");

let selectedEvent = null;

events.forEach((event, index) => {
  const card = document.createElement("div");
  card.className = "event-card";
  card.innerHTML = `
    <img src="${event.image}" alt="${event.title}" />
    <strong>${event.title}</strong><br>
    <small>${event.date}</small>
  `;
  card.onclick = () => openPopup(index);
  container.appendChild(card);
});

function openPopup(index) {
  selectedEvent = events[index];
  popupTitle.textContent = selectedEvent.title;
  popupDate.textContent = `Date: ${selectedEvent.date}`;
  popupDescription.textContent = selectedEvent.description;
  popup.classList.remove("hidden");
}

function closePopup() {
  popup.classList.add("hidden");
  nameInput.value = "";
}

function register() {
  const name = nameInput.value.trim();
  if (name) {
    alert(`Thanks ${name}, you've registered for "${selectedEvent.title}"!`);
    closePopup();
  } else {
    alert("Please enter your name to register.");
  }
}









