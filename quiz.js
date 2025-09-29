const questions = {
  climate: [
    { q: "Main cause of global warming?", a: "Greenhouse gases", options: ["Deforestation", "Greenhouse gases", "Acid rain"] },
    { q: "Which gas traps heat?", a: "Carbon dioxide", options: ["Oxygen", "Carbon dioxide", "Nitrogen"] },
    { q: "Effect of climate change?", a: "Rising sea levels", options: ["More oxygen", "Rising sea levels", "Less sunlight"] },
    { q: "Solution to global warming?", a: "Afforestation", options: ["Plastic use", "Afforestation", "Coal mining"] },
    { q: "Renewable energy source?", a: "Solar", options: ["Petrol", "Solar", "Diesel"] },
    { q: "Greenhouse gas?", a: "Methane", options: ["Helium", "Methane", "Argon"] },
    { q: "Climate change affects?", a: "Weather patterns", options: ["TV signals", "Weather patterns", "Internet speed"] },
    { q: "Best way to reduce emissions?", a: "Use public transport", options: ["Drive more", "Use public transport", "Burn waste"] },
    { q: "Global warming leads to?", a: "Glacier melting", options: ["Glacier melting", "More forests", "Cleaner air"] },
    { q: "Climate action goal?", a: "Net zero emissions", options: ["More coal", "Net zero emissions", "More cars"] }
  ],
  pollution: [
    { q: "Which is a type of pollution?", a: "Air pollution", options: ["Sunlight", "Air pollution", "Rainfall"] },
    { q: "Major cause of water pollution?", a: "Industrial waste", options: ["Wind", "Industrial waste", "Sunlight"] },
    { q: "Noise pollution affects?", a: "Hearing", options: ["Vision", "Hearing", "Taste"] },
    { q: "Plastic waste harms?", a: "Marine life", options: ["Mountains", "Marine life", "Clouds"] },
    { q: "Best way to reduce pollution?", a: "Use public transport", options: ["Burn plastic", "Use public transport", "Cut trees"] },
    { q: "Soil pollution is caused by?", a: "Chemical fertilizers", options: ["Rain", "Chemical fertilizers", "Sunlight"] },
    { q: "Air pollution leads to?", a: "Respiratory problems", options: ["Hair loss", "Respiratory problems", "Tooth decay"] },
    { q: "Noise pollution source?", a: "Loudspeakers", options: ["Books", "Loudspeakers", "Paintings"] },
    { q: "Pollution control method?", a: "Plant trees", options: ["Use more cars", "Plant trees", "Burn garbage"] },
    { q: "E-waste includes?", a: "Old electronics", options: ["Plastic bottles", "Old electronics", "Paper"] }
  ],
  biodiversity: [
    { q: "Endangered species example?", a: "Tiger", options: ["Cow", "Tiger", "Pigeon"] },
    { q: "Biodiversity means?", a: "Variety of life", options: ["Air quality", "Variety of life", "Water level"] },
    { q: "Habitat of polar bear?", a: "Arctic", options: ["Desert", "Arctic", "Forest"] },
    { q: "Conservation method?", a: "Wildlife sanctuary", options: ["Factory", "Wildlife sanctuary", "Highway"] },
    { q: "Ecosystem includes?", a: "Plants and animals", options: ["Machines", "Plants and animals", "Buildings"] },
    { q: "Deforestation affects?", a: "Wildlife", options: ["Wi-Fi", "Wildlife", "Traffic"] },
    { q: "Biodiversity hotspot?", a: "Western Ghats", options: ["Sahara", "Western Ghats", "Antarctica"] },
    { q: "Threat to biodiversity?", a: "Pollution", options: ["Pollution", "Rain", "Wind"] },
    { q: "Species extinction leads to?", a: "Ecosystem imbalance", options: ["More oxygen", "Ecosystem imbalance", "Better farming"] },
    { q: "Protecting biodiversity helps?", a: "Sustain life", options: ["Increase pollution", "Sustain life", "Build roads"] }
  ],
  energy: [
    { q: "Renewable energy source?", a: "Wind", options: ["Coal", "Wind", "Petrol"] },
    { q: "Non-renewable source?", a: "Natural gas", options: ["Solar", "Natural gas", "Hydro"] },
    { q: "Solar panels use?", a: "Sunlight", options: ["Water", "Sunlight", "Wind"] },
    { q: "Hydro energy uses?", a: "Water", options: ["Air", "Water", "Fire"] },
    { q: "Biomass comes from?", a: "Organic waste", options: ["Plastic", "Organic waste", "Metal"] },
    { q: "Clean energy is?", a: "Pollution-free", options: ["Pollution-free", "Expensive", "Noisy"] },
    { q: "Fossil fuels emit?", a: "CO₂", options: ["O₂", "CO₂", "H₂O"] },
    { q: "Wind turbines convert?", a: "Kinetic energy", options: ["Heat", "Kinetic energy", "Light"] },
    { q: "Renewable energy is?", a: "Sustainable", options: ["Limited", "Sustainable", "Toxic"] },
    { q: "Best for rural areas?", a: "Solar energy", options: ["Diesel", "Solar energy", "Coal"] }
  ],
  waste: [
    { q: "3Rs stand for?", a: "Reduce, Reuse, Recycle", options: ["Read, Run, Rest", "Reduce, Reuse, Recycle", "Red, Round, Right"] },
    { q: "Composting uses?", a: "Organic waste", options: ["Plastic", "Organic waste", "Metal"] },
    { q: "E-waste includes?", a: "Old electronics", options: ["Food", "Old electronics", "Paper"] },
    { q: "Best way to manage waste?", a: "Segregation", options: ["Burning", "Segregation", "Dumping"] },
    { q: "Recyclable item?", a: "Paper", options: ["Food", "Paper", "Oil"] },
    { q: "Hazardous waste example?", a: "Battery", options: ["Banana peel", "Battery", "Newspaper"] },
    { q: "Organic waste example?", a: "Apple core", options: ["Plastic bag", "Apple core", "Glass"] },
    { q: "Plastic pollution solution?", a: "Use cloth bags", options: ["Use plastic", "Use cloth bags", "Burn plastic"] },
    { q: "Compost improves?", a: "Soil quality", options: ["Air", "Soil quality", "Noise"] },
    { q: "Waste segregation means?", a: "Sorting waste", options: ["Mixing waste", "Sorting waste", "Burning waste"] }
  ]
};

const urlParams = new URLSearchParams(window.location.search);
const topic = urlParams.get('topic');
document.getElementById('quizTopic').textContent = `🌍 ${topic.charAt(0).toUpperCase() + topic.slice(1)} Quiz`;

let currentQuestion = 0;
let score = 0;

function renderQuestion() {
  const q = questions[topic][currentQuestion];
  const box = document.getElementById('questionBox');
  box.innerHTML = `<p>${currentQuestion + 1}. ${q.q}</p>` +
    q.options.map(opt => `<label><input type="radio" name="answer" value="${opt}"> ${opt}</label><br>`).join('');
}

function submitAnswer() {
  const selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) {
    alert("Please select an answer.");
    return;
  }

  if (selected.value === questions[topic][currentQuestion].a) {
    score++;
  }

  currentQuestion++;
  if (currentQuestion < questions[topic].length) {
    renderQuestion();
  } else {
    document.getElementById('questionBox').innerHTML = '';
    document.getElementById('submitBtn').style.display = 'none';
    document.getElementById('quizResult').textContent = `✅ You scored ${score} out of ${questions[topic].length}!`;
    localStorage.setItem(`score-${topic}`, score);

    const user = JSON.parse(localStorage.getItem("user"));
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

    leaderboard.push({
      name: user.name,
      email: user.email,
      topic: topic,
       score: score,
      timestamp: new Date().toISOString()
    });

    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
  }
}

function goBack() {
  window.location.href = "index.html";
}

renderQuestion();


const topicBackgrounds = {
  climate: "https://th.bing.com/th/id/OIP.6mXsT47ViU_fSJ_-dYVxAAHaC9?w=333&h=140&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  pollution: "https://th.bing.com/th/id/OIP.1NE8Cra1F3e5AxIgBjm1BQHaE8?w=281&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  biodiversity: "https://th.bing.com/th/id/OIP.yh7-WJ7bvrYOL2jQ_JB0zQHaGw?w=174&h=150&c=6&o=7&dpr=1.3&pid=1.7&rm=3",
  energy: "https://th.bing.com/th/id/OIP.7jmr5tlZIUjIWMK42RcSJwHaE8?w=286&h=191&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  waste: "https://tse2.mm.bing.net/th/id/OIP.2TapsAyVSSpGTl33Y3m16QHaE7?rs=1&pid=ImgDetMain&o=7&rm=3"
};

const body = document.getElementById("quizBody");
body.style.backgroundImage = `url('${topicBackgrounds[topic]}')`;
body.style.backgroundSize = "cover";
body.style.backgroundPosition = "center";
body.style.backgroundRepeat = "no-repeat";
body.style.backgroundAttachment = "fixed";
