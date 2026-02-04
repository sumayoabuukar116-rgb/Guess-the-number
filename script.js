
let secretNumber = Math.floor(Math.random() * 10) + 1;


let attempts = [];

document.getElementById("guessBtn").addEventListener("click", checkGuess);

function checkGuess() {
  let userGuess = document.getElementById("guessInput").value;
  let message = document.getElementById("message");
  let attemptsText = document.getElementById("attempts");


  if (userGuess === "" || userGuess < 1 || userGuess > 10) {
    message.textContent = "❌ Please enter a number between 1 and 10";
    message.style.color = "red";
    return;
  }

  attempts.push(userGuess);

  if (userGuess == secretNumber) {
    message.textContent = " Correct! You guessed the number!";
    message.style.color = "green";
  } else if (userGuess > secretNumber) {
    message.textContent = "⬇ Too high! Try again.";
    message.style.color = "orange";
  } else {
    message.textContent = "⬆ Too low! Try again.";
    message.style.color = "orange";
  }

  attemptsText.textContent = "Attempts: " + attempts.join(", ");
}
