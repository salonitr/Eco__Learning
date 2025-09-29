const steps = document.querySelectorAll('.tree-step');
const dropzone = document.getElementById('dropzone');
const correctOrder = [
  "Dig a hole",
  "Add compost",
  "Place the sapling",
  "Cover with soil",
  "Water the sapling"
];

steps.forEach(step => {
  step.addEventListener('dragstart', dragStart);
});

dropzone.addEventListener('dragover', dragOver);
dropzone.addEventListener('drop', dropItem);

function dragStart(e) {
  e.dataTransfer.setData('text/plain', e.target.textContent);
}

function dragOver(e) {
  e.preventDefault();
}

function dropItem(e) {
  e.preventDefault();
  const data = e.dataTransfer.getData('text/plain');
  const newStep = document.createElement('div');
  newStep.textContent = data;
  newStep.className = 'tree-step';
  dropzone.appendChild(newStep);
}

function checkOrder() {
  const droppedSteps = Array.from(dropzone.children).map(el => el.textContent);
  const result = document.getElementById('result');

  if (droppedSteps.length !== correctOrder.length) {
    result.textContent = "🌱 Keep going! You haven't added all the steps.";
    return;
  }

  const isCorrect = droppedSteps.every((step, index) => step === correctOrder[index]);

  result.textContent = isCorrect
    ? "🎉 Great job! Your tree is growing strong!"
    : "🚫 Oops! Try reordering the steps correctly.";
}
