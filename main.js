const generateBtn = document.getElementById('generate-btn');
const numberDisplay = document.querySelector('.number-display');
const minInput = document.getElementById('min-number');
const maxInput = document.getElementById('max-number');
const errorMessage = document.getElementById('error-message');

generateBtn.addEventListener('click', () => {
  const min = parseInt(minInput.value, 10);
  const max = parseInt(maxInput.value, 10);

  errorMessage.textContent = '';

  if (isNaN(min) || isNaN(max)) {
    errorMessage.textContent = 'Please enter valid numbers.';
    return;
  }

  if (min > max) {
    errorMessage.textContent = 'Min number cannot be greater than max.';
    return;
  }

  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  numberDisplay.textContent = randomNumber;
});
