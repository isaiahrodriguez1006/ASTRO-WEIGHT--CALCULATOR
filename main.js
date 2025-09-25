// Write your JavaScript code here!
// 1. The planets array with name and exact gravity multipliers (match the test suite)
const planets = [
  ['Sun', 27.9],
  ['Mercury', 0.377],
  ['Venus', 0.9032],
  ['Earth', 1],
  ['Moon', 0.1655],
  ['Mars', 0.3895],
  ['Jupiter', 2.64],
  ['Saturn', 1.139],
  ['Uranus', 0.917],
  ['Neptune', 1.148],
  ['Pluto', 0.06]
];

// Populate the dropdown using forEach, createElement, appendChild
const planetSelect = document.getElementById('planets');
planets.forEach(([name]) => {
  const option = document.createElement('option');
  option.value = name;
  option.textContent = name;
  planetSelect.appendChild(option);
});

// 2. Calculate weight based on gravity multiplier (input and output are in lbs)
function calculateWeight(weightLbs, planetName) {
  const planet = planets.find(([name]) => name === planetName);
  return planet ? weightLbs * planet[1] : 0;
}

// 3–6. Handle button click
function handleClickEvent() {
  const userWeight = parseFloat(document.getElementById('user-weight').value);
  const planetName = document.getElementById('planets').value;

  if (isNaN(userWeight) || userWeight <= 0) {
    document.getElementById('output').textContent = 'Please enter a valid weight.';
    return;
  }

  const result = calculateWeight(userWeight, planetName);
  const message = `If you were on ${planetName}, you would weigh ${result.toFixed(2)}lbs!`;
  document.getElementById('output').textContent = message;
}

// 7. Set button's onclick
document.getElementById('calculate-button').onclick = handleClickEvent;
