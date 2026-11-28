// ================================
// MOBILE NAVIGATION MENU
// ================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a navigation link

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


/* =================================
   ANAYA'S FUNNY LOVE QUIZ
================================= */

// Quiz Questions
const quizQuestions = [
    {
        question: "Who is the biggest troublemaker in this relationship? 😂",
        options: [
            "A. Anaya 😇",
            "B. Kawsar 😎",
            "C. Both of us 😂"
        ],
        correctAnswer: 2,
        feedback: [
            "Anaya? No way! She's too innocent! 😇",
            "Kawsar caught in 4K! 😂",
            "Haha! Double trouble together! 💗"
        ]
    },

    {
        question: "Who deserves the Best Girlfriend Award? 🏆",
        options: [
            "A. Anaya ❤️",
            "B. Anaya again 😍",
            "C. Still Anaya! 🥰"
        ],
        correctAnswer: 0,
        feedback: [
            "Obviously! The award belongs to Anaya! 👑",
            "Someone really loves Anaya! 😂",
            "Okay, we get it! She's your favorite! 💗"
        ]
    },

    {
        question: "Who makes the world more beautiful? 🌸",
        options: [
            "A. The stars ✨",
            "B. The moon 🌙",
            "C. Anaya 💗"
        ],
        correctAnswer: 2,
        feedback: [
            "Beautiful answer, but someone is missing! 👀",
            "The moon is pretty, but not as pretty as Anaya! 🌙",
            "Correct! She's the sunshine of this story! ☀️"
        ]
    },

    {
        question: "Who is more dramatic? 🎭",
        options: [
            "A. Anaya 😂",
            "B. Kawsar 🤣",
            "C. Both of us 😭"
        ],
        correctAnswer: 2,
        feedback: [
            "Anaya has entered the drama universe! 😂",
            "Kawsar needs an Oscar! 🏆",
            "A perfect drama duo! 😂❤️"
        ]
    },

    {
        question: "What's the best part of this little world? 💗",
        options: [
            "A. Anime 🌸",
            "B. Magic ✨",
            "C. Having Anaya in it ❤️"
        ],
        correctAnswer: 2,
        feedback: [
            "Anime is amazing, but there's more! 😍",
            "Magic is beautiful, but love is better! ✨",
            "Exactly! You make this world special! ❤️"
        ]
    }
];


// Quiz Variables
let currentQuestion = 0;
let score = 0;


// HTML Elements
const questionElement = document.querySelector(".quiz-question");
const optionsContainer = document.querySelector(".quiz-options");
const progressBar = document.querySelector(".quiz-progress-bar");
const quizCounter = document.querySelector(".quiz-top span:last-child");
const quizHint = document.querySelector(".quiz-hint");


// Display Question
const showQuestion = () => {

    const question = quizQuestions[currentQuestion];

    // Update Question
    questionElement.textContent = question.question;

    // Update Counter
    quizCounter.textContent =
        `${String(currentQuestion + 1).padStart(2, "0")} / 05`;

    // Update Progress
    progressBar.style.width =
        `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

    // Clear Previous Options
    optionsContainer.innerHTML = "";

    // Reset Hint
    quizHint.textContent = "Choose wisely, Anaya! 👀";
    quizHint.style.color = "#d9b9d8";

    // Create Answer Buttons
    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.classList.add("quiz-option");
        button.textContent = option;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsContainer.appendChild(button);

    });

};


// Select Answer
const selectAnswer = (selectedIndex) => {

    const question = quizQuestions[currentQuestion];

    const buttons = optionsContainer.querySelectorAll(".quiz-option");

    const isCorrect = selectedIndex === question.correctAnswer;

    // Update Score
    if (isCorrect) {
        score++;
    }

    // Disable All Buttons
    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === question.correctAnswer) {
            button.style.borderColor = "#4ade80";
            button.style.background = "rgba(74, 222, 128, 0.15)";
        }

        if (index === selectedIndex && !isCorrect) {
            button.style.borderColor = "#fb7185";
            button.style.background = "rgba(251, 113, 133, 0.15)";
        }

    });

    // Show Funny Feedback
    quizHint.textContent = question.feedback[selectedIndex];

    quizHint.style.color = isCorrect ? "#86efac" : "#ff9acb";

    // Create Next Button
    const nextButton = document.createElement("button");

    nextButton.classList.add("quiz-option");
    nextButton.style.textAlign = "center";
    nextButton.style.marginTop = "15px";
    nextButton.style.background =
        "linear-gradient(135deg, #ff4f9a, #d946ef)";
    nextButton.style.border = "none";
    nextButton.style.color = "#ffffff";
    nextButton.style.fontWeight = "600";

    nextButton.textContent =
        currentQuestion === quizQuestions.length - 1
            ? "See My Result ❤️"
            : "Next Question →";

    nextButton.addEventListener("click", () => {

        currentQuestion++;

        if (currentQuestion < quizQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }

    });

    optionsContainer.appendChild(nextButton);

};


// Show Final Result
const showResult = () => {

    const percentage = (score / quizQuestions.length) * 100;

    let message = "";

    if (percentage === 100) {
        message = "Perfect! You know our little world so well! 🥹❤️";
    } else if (percentage >= 60) {
        message = "Amazing! You are a true star of this story! 🌟";
    } else {
        message = "Hehe! Looks like we need more adventures together! 😂💗";
    }

    // Update Quiz Content
    quizCounter.textContent = "COMPLETED!";
    progressBar.style.width = "100%";

    questionElement.textContent = "You Did It, Anaya! 🎉";

    optionsContainer.innerHTML = `
        <div style="text-align: center; padding: 15px 0;">

            <h2 style="font-size: 45px; color: #ff91c8;">
                ${score} / ${quizQuestions.length}
            </h2>

            <h3 style="color: #ffffff; margin: 15px 0;">
                Your Love Quiz Score
            </h3>

            <p style="color: #e7c6f0; line-height: 1.8;">
                ${message}
            </p>

            <p style="margin-top: 18px; font-size: 24px;">
                💗 🌸 ✨
            </p>

        </div>
    `;

    quizHint.textContent = "You are always my favorite person! ❤️";

    // Replay Button
    const replayButton = document.createElement("button");

    replayButton.classList.add("quiz-option");
    replayButton.textContent = "Play Again ↻";

    replayButton.style.textAlign = "center";
    replayButton.style.background =
        "linear-gradient(135deg, #ff4f9a, #d946ef)";

    replayButton.style.border = "none";
    replayButton.style.marginTop = "15px";

    replayButton.addEventListener("click", restartQuiz);

    optionsContainer.appendChild(replayButton);

};


// Restart Quiz
const restartQuiz = () => {

    currentQuestion = 0;
    score = 0;

    showQuestion();

};


// Start Quiz
showQuestion();



// ================================
// LOVE LETTER INTERACTION
// ================================

const openLetterBtn = document.getElementById("open-letter");
const closeLetterBtn = document.getElementById("close-letter");
const loveLetter = document.getElementById("love-letter-content");
const letterEnvelope = document.querySelector(".letter-envelope");

openLetterBtn.addEventListener("click", () => {
    loveLetter.style.zIndex = "4";
    loveLetter.style.visibility = "visible";
    loveLetter.style.opacity = "1";

    loveLetter.style.transform = "translate(-50%, -50%) scale(1)";
    loveLetter.style.transition = "all 0.6s ease";

    letterEnvelope.style.opacity = "0";
    letterEnvelope.style.transform = "scale(0.8)";
    letterEnvelope.style.transition = "all 0.5s ease";
});

closeLetterBtn.addEventListener("click", () => {
    loveLetter.style.opacity = "0";
    loveLetter.style.visibility = "hidden";
    loveLetter.style.transform = "translate(-50%, -50%) scale(0.8)";

    letterEnvelope.style.opacity = "1";
    letterEnvelope.style.transform = "scale(1)";
});




// ================================
// FINAL SURPRISE INTERACTION
// ================================

const surpriseButton = document.getElementById("surprise-button");
const surpriseMessage = document.getElementById("surprise-message");

surpriseButton.addEventListener("click", () => {
    surpriseMessage.style.display = "block";

    surpriseButton.textContent = "Surprise Revealed! 💖";

    surpriseButton.disabled = true;

    surpriseButton.style.opacity = "0.7";
    surpriseButton.style.cursor = "default";

    surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});



// ================================
// HERO BUTTON NAVIGATION
// ================================

const startAdventureBtn = document.getElementById("start-adventure");
const quizSection = document.getElementById("quiz");

startAdventureBtn.addEventListener("click", () => {
    quizSection.scrollIntoView({
        behavior: "smooth"
    });
});


// Music Player
const backgroundMusic = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const musicMute = document.getElementById("music-mute");
const musicVolume = document.getElementById("music-volume");

// Initial volume
backgroundMusic.volume = 0.5;

// Play and Pause
musicToggle.addEventListener("click", () => {
    if (backgroundMusic.paused) {
        backgroundMusic.play();
        musicToggle.textContent = "Ⅱ";
    } else {
        backgroundMusic.pause();
        musicToggle.textContent = "▶";
    }
});

// Volume Control
musicVolume.addEventListener("input", () => {
    backgroundMusic.volume = musicVolume.value;

    if (backgroundMusic.volume === 0) {
        musicMute.textContent = "🔇";
    } else {
        musicMute.textContent = "🔊";
    }
});

// Mute and Unmute
musicMute.addEventListener("click", () => {
    backgroundMusic.muted = !backgroundMusic.muted;

    musicMute.textContent = backgroundMusic.muted ? "🔇" : "🔊";
});
