// script.js
const items = document.querySelectorAll('.sort-item');
const bins = document.querySelectorAll('.sort-bin');
const result = document.getElementById('result');

items.forEach(item => {
  item.addEventListener('dragstart', dragStart);
});

bins.forEach(bin => {
  bin.addEventListener('dragover', dragOver);
  bin.addEventListener('drop', dropItem);
});

function dragStart(e) {
  e.dataTransfer.setData('text/plain', e.target.textContent);
  e.dataTransfer.setData('category', e.target.dataset.category);
}

function dragOver(e) {
  e.preventDefault();
}

function dropItem(e) {
  e.preventDefault();
  const itemText = e.dataTransfer.getData('text/plain');
  const itemCategory = e.dataTransfer.getData('category');
  const binCategory = e.target.dataset.bin;

  const newItem = document.createElement('div');
  newItem.textContent = itemText;
  newItem.className = 'sort-item';
  newItem.dataset.category = itemCategory;

  if (binCategory === itemCategory) {
    newItem.style.background = '#a9dfbf'; // correct
  } else {
    newItem.style.background = '#f5b7b1'; // incorrect
  }

  e.target.appendChild(newItem);
}

function checkSorting() {
  let correct = 0;
  bins.forEach(bin => {
    const binCategory = bin.dataset.bin;
    const children = bin.querySelectorAll('.sort-item');
    children.forEach(item => {
      if (item.dataset.category === binCategory) correct++;
    });
  });

  result.textContent = `✅ You sorted ${correct} items correctly!`;
}