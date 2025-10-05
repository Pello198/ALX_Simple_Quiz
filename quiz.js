// Function to check the answer
// Function to check the answer
function checkAnswer() {
    // Correct answer
    const correctAnswer = "4";

    // Get user's selected answer
    const selectedOption = document.querySelector('input[name="quiz"]:checked');

    const feedback = document.getElementById("feedback");

    if (selectedOption) {
        const userAnswer = selectedOption.value;

        // Compare with correct answer
        if (userAnswer === correctAnswer) {
            feedback.textContent = "Correct! Well done.";
            feedback.style.color = "green";
        } else {
            feedback.textContent = "That's incorrect. Try again!";
            feedback.style.color = "red";
        }
    } else {
        // Case when no option is selected
        feedback.textContent = "Please select an answer before submitting.";
        feedback.style.color = "orange";
    }
}

// Attach event listener to the button
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
