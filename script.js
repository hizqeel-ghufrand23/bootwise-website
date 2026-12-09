// BOOTWISE JavaScriptttttttttttttttt
// Each feature runs only on the page that needs it.

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const mainNavigation = document.getElementById("main-navigation");

if (menuToggle && mainNavigation) {
    menuToggle.addEventListener("click", function () {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        mainNavigation.classList.toggle("is-open", !isOpen);
    });
}

// BOOT MATERIAL TABS
const materialTabs = document.querySelectorAll("[data-material]");
const materialPanels = document.querySelectorAll("[data-material-panel]");

if (materialTabs.length && materialPanels.length) {
    materialTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            const selectedMaterial = tab.dataset.material;

            materialTabs.forEach(function (item) {
                item.setAttribute("aria-pressed", String(item === tab));
            });

            materialPanels.forEach(function (panel) {
                panel.hidden = panel.dataset.materialPanel !== selectedMaterial;
            });
        });
    });
}

// QUIZ QUESTIONS AND ANSWER SCORES
const quizQuestions = [
    {
        title: "Which boot style do you like most?",
        answers: [
            { label: "Clean and classic", scores: { chelsea: 3, chukka: 1 } },
            { label: "Relaxed and casual", scores: { chukka: 3, chelsea: 1 } },
            { label: "Rugged and bold", scores: { combat: 3, work: 1 } },
            { label: "Distinctive and Western", scores: { western: 4 } },
            { label: "Outdoor and practical", scores: { hiking: 4 } },
            { label: "Practical workwear", scores: { work: 3, safety: 1 } }
        ]
    },
    {
        title: "Where will you mainly wear your boots?",
        answers: [
            { label: "Everyday activities and outings", scores: { chelsea: 3, chukka: 2, western: 1 } },
            { label: "A workplace that requires protective footwear", scores: { safety: 8 }, safetyRequired: true },
            { label: "Work or daily tasks without a safety requirement", scores: { work: 5, combat: 1 } },
            { label: "Hiking trails and outdoor activities", scores: { hiking: 6 } },
            { label: "Casual events and personal styling", scores: { chelsea: 2, chukka: 2, western: 2 } }
        ]
    },
    {
        title: "Which boot fastening do you prefer?",
        answers: [
            { label: "Slip-on with no laces", scores: { chelsea: 3 } },
            { label: "Lace-up so I can adjust it", scores: { chukka: 1, combat: 2, hiking: 1, work: 1, safety: 1 } },
            { label: "Pull-on with a taller shaft", scores: { western: 3, work: 1 } },
            { label: "No preference", scores: { chelsea: 1, chukka: 1, western: 1, hiking: 1, work: 1, combat: 1, safety: 1 } }
        ]
    },
    {
        title: "What matters most to you?",
        answers: [
            { label: "Versatility for different outfits", scores: { chelsea: 3, chukka: 2 } },
            { label: "Comfort and support outdoors", scores: { hiking: 4 } },
            { label: "Durability for demanding tasks", scores: { work: 4, combat: 1 } },
            { label: "Protective features for workplace hazards", scores: { safety: 8 }, safetyRequired: true },
            { label: "A distinctive look", scores: { western: 3, combat: 1 } }
        ]
    },
    {
        title: "Which overall look appeals to you?",
        answers: [
            { label: "Minimal and timeless", scores: { chelsea: 3 } },
            { label: "Simple and relaxed", scores: { chukka: 3 } },
            { label: "Rugged lace-up", scores: { combat: 3 } },
            { label: "Traditional Western", scores: { western: 3 } },
            { label: "Technical outdoor", scores: { hiking: 3 } },
            { label: "Practical workwear", scores: { work: 2, safety: 1 } }
        ]
    }
];

// INFORMATION DISPLAYED FOR EACH QUIZ RESULT
const bootResults = {
    chelsea: {
        name: "Chelsea Boots",
        file: "chelsea-boots.html",
        image: "chelsea-boots.jpg",
        description: "A close-fitting ankle boot with elastic side panels and a slip-on design.",
        reason: "Your choices lean toward a clean, versatile look and easy everyday wear. Chelsea boots are a useful style to explore for that combination."
    },
    chukka: {
        name: "Chukka / Desert Boots",
        file: "chukka-desert-boots.html",
        image: "chukka-desert-boots.jpg",
        description: "A relaxed ankle-height lace-up style with a simple shape.",
        reason: "Your choices lean toward casual styling and a straightforward lace-up design. Chukka or desert boots are a good style to explore."
    },
    western: {
        name: "Cowboy / Western Boots",
        file: "western-boots.html",
        image: "western-boots.jpg",
        description: "A distinctive pull-on style with a taller shaft and shaped heel.",
        reason: "Your answers show a preference for a distinctive Western look. Western boots are the closest match in this guide."
    },
    hiking: {
        name: "Hiking Boots",
        file: "hiking-boots.html",
        image: "hiking-boots.jpg",
        description: "Outdoor footwear designed with trail use, traction, and support in mind.",
        reason: "Your answers prioritize outdoor activities and practical support. Hiking boots are the most relevant style to explore."
    },
    work: {
        name: "Work Boots",
        file: "work-boots.html",
        image: "work-boots.jpg",
        description: "Durable footwear designed for workwear and demanding everyday tasks.",
        reason: "Your choices focus on durability and practical workwear without indicating a specific protective-footwear requirement."
    },
    combat: {
        name: "Combat / Lace-Up Boots",
        file: "combat-boots.html",
        image: "combat-boots.jpg",
        description: "A structured lace-up style with a rugged appearance.",
        reason: "Your choices lean toward a bold, rugged appearance and an adjustable lace-up design. Combat boots are a suitable style to explore."
    },
    safety: {
        name: "Safety Boots",
        file: "safety-boots.html",
        image: "safety-boots.jpg",
        description: "Protective footwear designed for specified workplace hazards.",
        reason: "You indicated that workplace protective footwear is required or is your main priority. Verify the boot's standard, markings, and suitability for the exact hazards before choosing it."
    }
};

// QUIZ PAGE ELEMENTS
const startQuizButton = document.getElementById("start-quiz");
const quizForm = document.getElementById("quiz-form");
const quizStart = document.getElementById("quiz-start");
const questionContainer = document.getElementById("question-container");
const questionCount = document.getElementById("question-count");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");
const progressTrack = document.getElementById("progress-track");
const backQuestionButton = document.getElementById("back-question");
const nextQuestionButton = document.getElementById("next-question");
const quizError = document.getElementById("quiz-error");

let currentQuestion = 0;
let quizAnswers = [];

// DISPLAY THE CURRENT QUESTION
function renderQuizQuestion() {
    const question = quizQuestions[currentQuestion];
    const percent = Math.round(((currentQuestion + 1) / quizQuestions.length) * 100);

    questionCount.textContent = "QUESTION " + (currentQuestion + 1) + " OF " + quizQuestions.length;
    progressPercent.textContent = percent + "%";
    progressFill.style.width = percent + "%";
    progressTrack.setAttribute("aria-valuenow", String(percent));
    questionContainer.innerHTML = "";

    const legend = document.createElement("legend");
    legend.textContent = question.title;
    questionContainer.appendChild(legend);

    question.answers.forEach(function (answer, index) {
        const label = document.createElement("label");
        label.className = "quiz-option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "quiz-answer";
        input.value = String(index);
        input.checked = quizAnswers[currentQuestion] === index;

        const answerText = document.createElement("span");
        answerText.textContent = answer.label;

        label.append(input, answerText);
        questionContainer.appendChild(label);
    });

    backQuestionButton.disabled = currentQuestion === 0;
    nextQuestionButton.textContent = currentQuestion === quizQuestions.length - 1
        ? "See My Result →"
        : "Next →";
    quizError.hidden = true;
}

// CALCULATE THE BEST-MATCH BOOT STYLE
function calculateRecommendation() {
    const scores = {
        chelsea: 0,
        chukka: 0,
        western: 0,
        hiking: 0,
        work: 0,
        combat: 0,
        safety: 0
    };

    let safetyRequired = false;

    quizAnswers.forEach(function (answerIndex, questionIndex) {
        const answer = quizQuestions[questionIndex].answers[answerIndex];

        Object.keys(answer.scores).forEach(function (key) {
            scores[key] += answer.scores[key];
        });

        if (answer.safetyRequired) {
            safetyRequired = true;
        }
    });

    // A workplace safety requirement takes priority over style scores.
    if (safetyRequired) {
        return "safety";
    }

    const highestScore = Math.max.apply(null, Object.values(scores));
    let candidates = Object.keys(scores).filter(function (key) {
        return scores[key] === highestScore;
    });

    // Resolve ties using intended use, overall look, style, and fastening.
    const tieBreakQuestions = [1, 4, 0, 2, 3];

    tieBreakQuestions.forEach(function (questionIndex) {
        if (candidates.length <= 1 || quizAnswers[questionIndex] === undefined) {
            return;
        }

        const chosenAnswer = quizQuestions[questionIndex].answers[quizAnswers[questionIndex]];
        const bestPreferenceScore = Math.max.apply(null, candidates.map(function (key) {
            return chosenAnswer.scores[key] || 0;
        }));

        if (bestPreferenceScore > 0) {
            candidates = candidates.filter(function (key) {
                return (chosenAnswer.scores[key] || 0) === bestPreferenceScore;
            });
        }
    });

    // Use this order only if the answers still produce a complete tie.
    const tieBreakOrder = ["hiking", "work", "combat", "western", "chelsea", "chukka", "safety"];

    return tieBreakOrder.find(function (key) {
        return candidates.includes(key);
    }) || "chelsea";
}

// START THE QUIZ AND HANDLE ITS CONTROLS
if (
    startQuizButton && quizForm && quizStart && questionContainer &&
    questionCount && progressPercent && progressFill && progressTrack &&
    backQuestionButton && nextQuestionButton && quizError
) {
    startQuizButton.addEventListener("click", function () {
        currentQuestion = 0;
        quizAnswers = [];
        quizStart.hidden = true;
        quizForm.hidden = false;
        renderQuizQuestion();
    });

    nextQuestionButton.addEventListener("click", function () {
        const selectedAnswer = questionContainer.querySelector('input[name="quiz-answer"]:checked');

        if (!selectedAnswer) {
            quizError.hidden = false;
            return;
        }

        quizAnswers[currentQuestion] = Number(selectedAnswer.value);

        if (currentQuestion < quizQuestions.length - 1) {
            currentQuestion += 1;
            renderQuizQuestion();
        } else {
            const recommendation = calculateRecommendation();
            localStorage.setItem("bootwise-recommendation", recommendation);
            window.location.href = "quiz-result.html";
        }
    });

    backQuestionButton.addEventListener("click", function () {
        if (currentQuestion > 0) {
            currentQuestion -= 1;
            renderQuizQuestion();
        }
    });
}

// DISPLAY THE QUIZ RESULT
const resultContent = document.getElementById("result-content");
const noResult = document.getElementById("no-result");

if (resultContent && noResult) {
    const recommendationKey = localStorage.getItem("bootwise-recommendation");
    const recommendation = bootResults[recommendationKey];

    if (recommendation) {
        const resultName = document.getElementById("result-name");
        const resultDescription = document.getElementById("result-description");
        const resultReason = document.getElementById("result-reason");
        const resultImage = document.getElementById("result-image-photo");
        const exploreResult = document.getElementById("explore-result");

        resultContent.hidden = false;
        noResult.hidden = true;

        resultName.textContent = recommendation.name;
        resultDescription.textContent = recommendation.description;
        resultReason.textContent = recommendation.reason;
        resultImage.src = "images/boots/" + recommendation.image;
        resultImage.alt = recommendation.name + " recommended boot";
        exploreResult.href = "boots/" + recommendation.file;
    }
}