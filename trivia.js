/**
 * CLI Trivia Game
 * Features  i am building: Timers, Array Iteration, Functional Logic, and CLI Interaction
 */

const readline = require('readline');

// Array of Objects 
const questions = [
    {
        question: "What does API stand for?",
        options: ["Application Programming Interface", "Apple Pie Ice-cream", "Automated Process Integration"],
        answer: 0
    },
    {
        question: "Which keyword is used to declare a constant in JS?",
        options: ["var", "let", "const"],
        answer: 2
    },
    {
        question: "Which method is used to add an element to the end of an array?",
        options: ["push()", "pop()", "shift()"],
        answer: 0
    },
    {
        question: "What is the result of 2 + '2' in JavaScript?",
        options: ["4", "22", "Error"],
        answer: 1
    }
];

// Game State Variables
let score = 0;
let currentQuestionIndex = 0;
let timer;
const TIME_LIMIT = 10; // 10 seconds forr each question

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Start Game Function
function startGame() {
    console.clear();
    console.log("=== WELCOME TO THE JS TRIVIA QUIZ ===");
    console.log(`Instructions: You have ${TIME_LIMIT} seconds per question.`);
    console.log("------------------------------------\n");
    askQuestion();
}

//Main Logic
function askQuestion() {
    if (currentQuestionIndex >= questions.length) {
        return endGame();
    }

    const q = questions[currentQuestionIndex];
    console.log(`Question ${currentQuestionIndex + 1}: ${q.question}`);
    

    q.options.map((opt, index) => {
        console.log(`${index}: ${opt}`);
    });

    //timer Feature 
    startTimer();

    rl.question("\nYour answer (enter number): ", (input) => {
        clearTimeout(timer); 
        handleAnswer(input);
    });
}

function startTimer() {
    timer = setTimeout(() => {
        console.log("\n\n⏰ TIME'S UP!");
        handleAnswer(null); // Passing null indicates no answer given
    }, TIME_LIMIT * 1000);
}

//Validation and Feedback 
function handleAnswer(input) {
    const correctAnswer = questions[currentQuestionIndex].answer;

    if (input === null) {
        console.log("You moved too slow! On to the next one.");
    } else if (parseInt(input) === correctAnswer) {
        console.log("✅ CORRECT!");
        score++;
    } else {
        console.log(`❌ WRONG! The correct answer was: ${questions[currentQuestionIndex].options[correctAnswer]}`);
    }

    currentQuestionIndex++;
    console.log("------------------------------------");
    
    setTimeout(askQuestion, 1500);
}

//End Game 
function endGame() {
    console.clear();
    console.log("=== GAME OVER ===");
    console.log(`Your Final Score: ${score} / ${questions.length}`);
    
    const percentage = (score / questions.length) * 100;
    
    if (percentage === 100) {
        console.log("Perfect score! You're a JS pro. 🏆");
    } else if (percentage >= 50) {
        console.log("Good job! Keep practicing. 👍");
    } else {
        console.log("Better luck next time! 📚");
    }

    rl.close();
}

// Initializing the app
startGame();