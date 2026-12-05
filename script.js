
// ============================================
// QUIZMASTER - NEON BLUE EDITION
// COMPLETE JAVASCRIPT
// ============================================


// 1. QUESTION BANK
// ============================================

const questionBank = {
    easy: [
        {
            topic: "Programming",
            question: "Which language is commonly used for AI and Machine Learning?",
            options: ["HTML", "Python", "CSS", "XML"],
            answer: 1,
            explanation: "Python is widely used in AI and Machine Learning because of its powerful libraries."
        },
        {
            topic: "Web Development",
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Tool Multi Language",
                "Home Text Markup Language"
            ],
            answer: 0,
            explanation: "HTML stands for Hyper Text Markup Language. It structures web pages."
        },
        {
            topic: "Programming",
            question: "Which keyword is used to define a function in Python?",
            options: ["function", "define", "def", "fun"],
            answer: 2,
            explanation: "The def keyword is used to define a function in Python."
        },
        {
            topic: "Artificial Intelligence",
            question: "What does AI stand for?",
            options: [
                "Automated Internet",
                "Artificial Intelligence",
                "Advanced Information",
                "Applied Interface"
            ],
            answer: 1,
            explanation: "AI means Artificial Intelligence, which enables machines to perform intelligent tasks."
        },
        {
            topic: "Database",
            question: "Which language is used to query relational databases?",
            options: ["HTML", "CSS", "SQL", "Python"],
            answer: 2,
            explanation: "SQL stands for Structured Query Language. It is used to manage relational databases."
        }
    ],

    medium: [
        {
            topic: "Programming",
            question: "Which data structure follows the LIFO principle?",
            options: ["Queue", "Stack", "Tree", "Graph"],
            answer: 1,
            explanation: "Stack follows Last In, First Out (LIFO)."
        },
        {
            topic: "Web Development",
            question: "Which JavaScript method converts JSON text into an object?",
            options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
            answer: 1,
            explanation: "JSON.parse() converts a JSON string into a JavaScript object."
        },
        {
            topic: "Database",
            question: "Which normal form removes partial dependencies?",
            options: ["1NF", "2NF", "3NF", "BCNF"],
            answer: 1,
            explanation: "Second Normal Form (2NF) removes partial dependencies."
        },
        {
            topic: "Artificial Intelligence",
            question: "Which type of Machine Learning uses labelled training data?",
            options: [
                "Unsupervised Learning",
                "Reinforcement Learning",
                "Supervised Learning",
                "Deep Learning only"
            ],
            answer: 2,
            explanation: "Supervised Learning trains models using labelled examples."
        },
        {
            topic: "Data Science",
            question: "What is the median of 3, 5, 7, 9, 11?",
            options: ["5", "7", "9", "11"],
            answer: 1,
            explanation: "The median is the middle value of an ordered dataset. Here it is 7."
        },
        {
            topic: "Computer Science",
            question: "Which protocol is commonly used to transfer web pages?",
            options: ["FTP", "HTTP", "SMTP", "SSH"],
            answer: 1,
            explanation: "HTTP is the protocol used for transferring web resources."
        },
        {
            topic: "Programming",
            question: "Which symbol is used for a single-line comment in Python?",
            options: ["//", "/*", "#", "<!--"],
            answer: 2,
            explanation: "Python uses the # symbol for single-line comments."
        },
        {
            topic: "Data Analytics",
            question: "Which Power BI component is used to create interactive reports?",
            options: ["Power BI Desktop", "Notepad", "Paint", "File Explorer"],
            answer: 0,
            explanation: "Power BI Desktop is used to build interactive reports and data visualizations."
        },
        {
            topic: "Computer Science",
            question: "Which operating system component manages processes?",
            options: ["Compiler", "Kernel", "Browser", "Database"],
            answer: 1,
            explanation: "The operating system kernel manages processes, memory and system resources."
        },
        {
            topic: "Aptitude",
            question: "What is 25% of 240?",
            options: ["40", "50", "60", "80"],
            answer: 2,
            explanation: "25% of 240 = 240 × 25 / 100 = 60."
        }
    ],

    hard: [
        {
            topic: "Programming",
            question: "What is the time complexity of binary search on a sorted array?",
            options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
            answer: 1,
            explanation: "Binary search halves the search space in every step, giving O(log n) time complexity."
        },
        {
            topic: "Artificial Intelligence",
            question: "Which algorithm is commonly used for classification?",
            options: ["K-Means", "Linear Regression", "Decision Tree", "PCA"],
            answer: 2,
            explanation: "Decision Trees can be used for classification by splitting data based on feature conditions."
        },
        {
            topic: "Database",
            question: "Which SQL clause is used to filter grouped records?",
            options: ["WHERE", "ORDER BY", "HAVING", "DISTINCT"],
            answer: 2,
            explanation: "HAVING filters groups after the GROUP BY operation."
        },
        {
            topic: "Data Science",
            question: "What is the main purpose of Principal Component Analysis?",
            options: [
                "Increase the number of features",
                "Reduce dimensionality",
                "Delete all missing values",
                "Convert labels into text"
            ],
            answer: 1,
            explanation: "PCA reduces dimensionality while retaining as much data variance as possible."
        },
        {
            topic: "Programming",
            question: "Which Java feature supports runtime polymorphism?",
            options: ["Method overriding", "Method overloading only", "Constructors", "Packages"],
            answer: 0,
            explanation: "Method overriding allows a subclass to provide its own implementation of a parent method."
        },
        {
            topic: "Computer Science",
            question: "Which OSI layer is responsible for routing?",
            options: ["Transport", "Network", "Session", "Physical"],
            answer: 1,
            explanation: "The Network layer handles logical addressing and routing."
        },
        {
            topic: "Data Science",
            question: "What is the standard deviation a measure of?",
            options: [
                "Central value",
                "Data dispersion",
                "Data type",
                "Sample size"
            ],
            answer: 1,
            explanation: "Standard deviation measures how spread out values are from the mean."
        },
        {
            topic: "Artificial Intelligence",
            question: "Which neural network is particularly suitable for image recognition?",
            options: ["CNN", "RNN", "Decision Tree", "Naive Bayes"],
            answer: 0,
            explanation: "Convolutional Neural Networks (CNNs) are especially effective for image data."
        },
        {
            topic: "Database",
            question: "Which SQL command permanently removes a table structure?",
            options: ["DELETE", "REMOVE", "DROP", "CLEAR"],
            answer: 2,
            explanation: "DROP TABLE removes the table structure and its data."
        },
        {
            topic: "Web Development",
            question: "Which JavaScript feature allows asynchronous operations to be handled more cleanly?",
            options: ["Callbacks only", "Promises", "CSS Grid", "HTML Forms"],
            answer: 1,
            explanation: "Promises represent the eventual completion or failure of asynchronous operations."
        },
        {
            topic: "Data Analytics",
            question: "Which DAX function evaluates an expression in a modified filter context?",
            options: ["SUM", "COUNT", "CALCULATE", "FORMAT"],
            answer: 2,
            explanation: "CALCULATE evaluates an expression under modified filter conditions in DAX."
        },
        {
            topic: "Computer Science",
            question: "Which condition is necessary for deadlock to occur?",
            options: [
                "Mutual exclusion",
                "Circular wait",
                "Hold and wait",
                "All of these"
            ],
            answer: 3,
            explanation: "Deadlock requires four conditions: mutual exclusion, hold and wait, no preemption and circular wait."
        },
        {
            topic: "Programming",
            question: "What is the output of len(set([1, 2, 2, 3, 3])) in Python?",
            options: ["5", "4", "3", "2"],
            answer: 2,
            explanation: "A set stores unique values only. The unique values are 1, 2 and 3."
        },
        {
            topic: "Aptitude",
            question: "A train travels 180 km in 3 hours. What is its average speed?",
            options: ["50 km/h", "55 km/h", "60 km/h", "65 km/h"],
            answer: 2,
            explanation: "Speed = Distance / Time = 180 / 3 = 60 km/h."
        },
        {
            topic: "Artificial Intelligence",
            question: "Which technique is commonly used to prevent overfitting in neural networks?",
            options: ["Dropout", "Increasing noise without control", "Removing validation data", "Using only training accuracy"],
            answer: 0,
            explanation: "Dropout randomly disables some neurons during training to reduce overfitting."
        }
    ]
};


// 2. LEVEL SETTINGS
// ============================================

const levelSettings = {
    easy: {
        name: "LEVEL 01 - EASY",
        title: "EASY CHALLENGE",
        time: 15,
        count: 5,
        next: "medium"
    },
    medium: {
        name: "LEVEL 02 - MEDIUM",
        title: "MEDIUM CHALLENGE",
        time: 20,
        count: 10,
        next: "hard"
    },
    hard: {
        name: "LEVEL 03 - HARD",
        title: "HARD CHALLENGE",
        time: 25,
        count: 15,
        next: null
    }
};


// 3. LOAD SAVED PROGRESS
// ============================================

let savedProgress = {};

try {
    savedProgress = JSON.parse(
        localStorage.getItem("quizMasterProgress")
    ) || {};
} catch (error) {
    savedProgress = {};
}

let unlockedLevels = Array.isArray(savedProgress.unlockedLevels)
    ? savedProgress.unlockedLevels
    : ["easy"];

let totalXP = Number(savedProgress.totalXP) || 0;
let profileName = savedProgress.profileName || "Quiz Explorer";
let totalQuizzes = Number(savedProgress.totalQuizzes) || 0;
let totalCorrectAnswers = Number(savedProgress.totalCorrectAnswers) || 0;
let totalAttemptedQuestions = Number(savedProgress.totalAttemptedQuestions) || 0;

let earnedBadges = Array.isArray(savedProgress.earnedBadges)
    ? savedProgress.earnedBadges
    : [];

let subjectStats = savedProgress.subjectStats &&
    typeof savedProgress.subjectStats === "object"
    ? savedProgress.subjectStats
    : {};


// 4. QUIZ VARIABLES
// ============================================

let currentLevel = "easy";
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval = null;
let answered = false;
let selectedTopic = "All Topics";
let lastQuizLevel = "easy";
// ============================================
// CERTIFICATE DATA
// ============================================

let latestCertificateData = null;

// 5. GENERAL HELPERS
// ============================================

function getElement(id) {
    return document.getElementById(id);
}

function setText(id, value) {
    const element = getElement(id);
    if (element) element.textContent = value;
}

function hideElement(id) {
    const element = getElement(id);
    if (element) element.classList.add("hidden");
}

function showElement(id) {
    const element = getElement(id);
    if (element) element.classList.remove("hidden");
}

function saveProgress() {
    const progress = {
        unlockedLevels,
        totalXP,
        profileName,
        totalQuizzes,
        totalCorrectAnswers,
        totalAttemptedQuestions,
        earnedBadges,
        subjectStats
    };

    try {
        localStorage.setItem(
            "quizMasterProgress",
            JSON.stringify(progress)
        );
    } catch (error) {
        console.error("Unable to save progress:", error);
    }
}

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function getAllTopics() {
    return [
        ...new Set(
            Object.values(questionBank)
                .flat()
                .map(question => question.topic)
        )
    ];
}

function getTopicQuestionCount(topic, level = null) {
    const levels = level
        ? [questionBank[level] || []]
        : Object.values(questionBank);

    return levels.reduce((total, questions) => {
        if (topic === "All Topics") {
            return total + questions.length;
        }

        return total + questions.filter(
            question => question.topic === topic
        ).length;
    }, 0);
}


// 6. ACHIEVEMENTS
// ============================================

const achievementList = [
    {
        id: "firstQuiz",
        icon: "🎯",
        title: "First Quiz",
        description: "Complete your first quiz."
    },
    {
        id: "firstVictory",
        icon: "🏆",
        title: "First Victory",
        description: "Score at least 60% in a quiz."
    },
    {
        id: "perfectScore",
        icon: "💎",
        title: "Perfect Score",
        description: "Get 100% in any quiz."
    },
    {
        id: "quizAddict",
        icon: "🔥",
        title: "Quiz Addict",
        description: "Complete 5 quizzes."
    },
    {
        id: "xpHunter",
        icon: "⚡",
        title: "XP Hunter",
        description: "Earn 500 total XP."
    },
    {
        id: "quizChampion",
        icon: "👑",
        title: "Quiz Champion",
        description: "Pass the Hard level."
    }
];

function checkAchievements(percentage, passed) {
    const newlyUnlocked = [];

    if (totalQuizzes >= 1) {
        newlyUnlocked.push("firstQuiz");
    }

    if (passed) {
        newlyUnlocked.push("firstVictory");
    }

    if (percentage === 100) {
        newlyUnlocked.push("perfectScore");
    }

    if (totalQuizzes >= 5) {
        newlyUnlocked.push("quizAddict");
    }

    if (totalXP >= 500) {
        newlyUnlocked.push("xpHunter");
    }

    if (currentLevel === "hard" && passed) {
        newlyUnlocked.push("quizChampion");
    }

    const unlockedNow = [];

    newlyUnlocked.forEach(id => {
        if (!earnedBadges.includes(id)) {
            earnedBadges.push(id);

            const badge = achievementList.find(
                item => item.id === id
            );

            if (badge) {
                unlockedNow.push(`${badge.icon} ${badge.title}`);
            }
        }
    });

    renderAchievements();

    if (unlockedNow.length > 0) {
        alert(
            "🏅 NEW BADGE UNLOCKED!\n\n" +
            unlockedNow.join("\n")
        );
    }
}

function renderAchievements() {
    const grid = getElement("achievementGrid");

    if (!grid) return;

    grid.innerHTML = "";

    achievementList.forEach(badge => {
        const unlocked = earnedBadges.includes(badge.id);

        const card = document.createElement("div");

        card.className = unlocked
            ? "achievement-card unlocked"
            : "achievement-card";

        const icon = document.createElement("div");
        icon.className = "achievement-icon";
        icon.textContent = badge.icon;

        const title = document.createElement("h3");
        title.textContent = badge.title;

        const description = document.createElement("p");
        description.textContent = badge.description;

        const status = document.createElement("span");
        status.className = "achievement-status";
        status.textContent = unlocked
            ? "✓ UNLOCKED"
            : "🔒 LOCKED";

        card.append(icon, title, description, status);
        grid.appendChild(card);
    });

    setText(
        "badgeProgress",
        `${earnedBadges.length} / ${achievementList.length}`
    );
}


// 7. PROFILE
// ============================================

function saveProfile() {
    const input = getElement("usernameInput");

    if (!input) return;

    const newName = input.value.trim();

    if (!newName) {
        alert("Please enter your name!");
        return;
    }

    profileName = newName;

    saveProgress();
    updateProfile();

    alert("Profile updated successfully! ⚡");
}

function updateProfile() {
    setText("displayName", profileName);
    setText("profileXP", totalXP);
    setText("profileQuizzes", totalQuizzes);
    setText("profileBadges", earnedBadges.length);

    const input = getElement("usernameInput");

    if (input && document.activeElement !== input) {
        input.value = profileName === "Quiz Explorer"
            ? ""
            : profileName;
    }

    const accuracy = totalAttemptedQuestions > 0
        ? Math.round(
            (totalCorrectAnswers / totalAttemptedQuestions) * 100
        )
        : 0;

    setText("profileAccuracy", accuracy + "%");

    let rank = "🌱 Beginner";

    if (totalXP >= 1000) {
        rank = "👑 Quiz Champion";
    } else if (totalXP >= 500) {
        rank = "🔥 Expert";
    } else if (totalXP >= 200) {
        rank = "⚡ Intermediate";
    }

    setText("profileRank", rank);

    const avatar = getElement("profileAvatar");

    if (avatar) {
        avatar.textContent = profileName.charAt(0).toUpperCase();
    }

    renderAchievements();
}

function updateXP() {
    setText("totalPoints", totalXP + " XP");
}


// 8. SUBJECT SELECTION
// ============================================

function selectTopic(topic, button) {
    selectedTopic = topic;

    document.querySelectorAll(".topic-card").forEach(card => {
        card.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    } else {
        const selectedButton = document.querySelector(
            `.topic-card[data-topic="${topic}"]`
        );

        if (selectedButton) {
            selectedButton.classList.add("active");
        }
    }

    const questionCount = getTopicQuestionCount(topic);

    setText(
        "selectedTopicName",
        topic === "All Topics" ? "🌐 All Topics" : topic
    );

    setText("selectedTopicCount", questionCount);

    setText(
        "selectedTopicDescription",
        topic === "All Topics"
            ? "Practice questions from all available subjects."
            : `Practice questions focused on ${topic}.`
    );

    renderSubjectStats();
}


// 9. SUBJECT-WISE SCORE TRACKING
// ============================================

function updateSubjectStats(topic, percentage, correct, total, level) {
    if (!subjectStats[topic]) {
        subjectStats[topic] = {
            quizzes: 0,
            bestScore: 0,
            totalCorrect: 0,
            totalQuestions: 0,
            averageAccuracy: 0,
            lastLevel: level
        };
    }

    const stats = subjectStats[topic];

    stats.quizzes++;
    stats.totalCorrect += correct;
    stats.totalQuestions += total;
    stats.bestScore = Math.max(stats.bestScore, percentage);
    stats.averageAccuracy = Math.round(
        (stats.totalCorrect / stats.totalQuestions) * 100
    );
    stats.lastLevel = level;

    saveProgress();
    renderSubjectStats();
}

function renderSubjectStats() {
    const topicsSection = getElement("topics");

    if (!topicsSection) return;

    let panel = getElement("subjectStatsPanel");

    if (!panel) {
        panel = document.createElement("div");
        panel.id = "subjectStatsPanel";

        panel.style.maxWidth = "1050px";
        panel.style.margin = "30px auto";
        panel.style.padding = "22px";
        panel.style.border = "1px solid rgba(0, 191, 255, 0.25)";
        panel.style.borderRadius = "14px";
        panel.style.background = "rgba(0, 191, 255, 0.05)";

        const heading = document.createElement("h3");
        heading.textContent = "📊 SUBJECT PERFORMANCE";
        heading.style.color = "#00d9ff";
        heading.style.marginBottom = "18px";

        const grid = document.createElement("div");
        grid.id = "subjectStatsGrid";
        grid.style.display = "grid";
        grid.style.gridTemplateColumns =
            "repeat(auto-fit, minmax(180px, 1fr))";
        grid.style.gap = "14px";

        panel.append(heading, grid);

        const selectedInfo = topicsSection.querySelector(
            ".selected-topic-info"
        );

        if (selectedInfo) {
            selectedInfo.insertAdjacentElement("afterend", panel);
        } else {
            topicsSection.appendChild(panel);
        }
    }

    const grid = getElement("subjectStatsGrid");

    if (!grid) return;

    grid.innerHTML = "";

    const topics = getAllTopics();

    topics.forEach(topic => {
        const stats = subjectStats[topic];

        const card = document.createElement("div");

        card.style.padding = "16px";
        card.style.border = "1px solid rgba(0, 191, 255, 0.2)";
        card.style.borderRadius = "10px";
        card.style.background = "rgba(0, 0, 0, 0.25)";

        const title = document.createElement("h4");
        title.textContent = topic;
        title.style.color = "#00d9ff";
        title.style.marginBottom = "10px";

        const quizzes = document.createElement("p");
        quizzes.textContent = `Quizzes: ${stats ? stats.quizzes : 0}`;

        const best = document.createElement("p");
        best.textContent = `Best score: ${stats ? stats.bestScore : 0}%`;

        const average = document.createElement("p");
        average.textContent =
            `Average accuracy: ${stats ? stats.averageAccuracy : 0}%`;

        [quizzes, best, average].forEach(item => {
            item.style.color = "#b8d7e8";
            item.style.fontSize = "12px";
            item.style.marginTop = "7px";
        });

        card.append(title, quizzes, best, average);
        grid.appendChild(card);
    });
}


// 10. START LEVEL
// ============================================

function startLevel(level) {
    if (!levelSettings[level]) return;

    if (!unlockedLevels.includes(level)) {
        alert(
            "🔒 Complete the previous level with at least 60% to unlock this level!"
        );
        return;
    }

    currentLevel = level;
    lastQuizLevel = level;

    const settings = levelSettings[level];

    let questions = [...questionBank[level]];

    if (selectedTopic !== "All Topics") {
        questions = questions.filter(
            question => question.topic === selectedTopic
        );
    }

    if (questions.length === 0) {
        alert(
            `No ${level} questions are available for ${selectedTopic}. Try another level or select All Topics.`
        );
        return;
    }

    questions = shuffleArray(questions);

    currentQuestions = selectedTopic === "All Topics"
        ? questions.slice(0, settings.count)
        : questions;

    currentQuestionIndex = 0;
    score = 0;
    answered = false;

    hideElement("levels");
    hideElement("topics");
    hideElement("profile");
    hideElement("achievements");
    hideElement("resultSection");

    showElement("quizSection");

    setText("quizLevelLabel", settings.name);
    setText("quizTitle", settings.title);

    showQuestion();

    window.scrollTo({
        top: getElement("quizSection").offsetTop - 85,
        behavior: "smooth"
    });
}


// 11. DISPLAY QUESTION
// ============================================

function showQuestion() {
    clearInterval(timerInterval);

    answered = false;

    const question = currentQuestions[currentQuestionIndex];

    if (!question) return;

    const totalQuestions = currentQuestions.length;

    setText(
        "questionCounter",
        `QUESTION ${currentQuestionIndex + 1} / ${totalQuestions}`
    );

    setText("questionText", question.question);
    setText("questionTopic", question.topic.toUpperCase());
    setText("questionDifficulty", currentLevel.toUpperCase());

    const progress =
        (currentQuestionIndex / totalQuestions) * 100;

    const progressFill = getElement("progressFill");

    if (progressFill) {
        progressFill.style.width = progress + "%";
    }

    hideElement("explanationBox");
    hideElement("nextButton");

    const optionsContainer = getElement("optionsContainer");

    if (!optionsContainer) return;

    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option-btn";
        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsContainer.appendChild(button);
    });

    startTimer();
}


// 12. TIMER
// ============================================

function startTimer() {
    clearInterval(timerInterval);

    timeLeft = levelSettings[currentLevel].time;

    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeLeft--;

        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerText = getElement("timerText");

    if (!timerText) return;

    timerText.textContent = `⏱ ${timeLeft}s`;

    timerText.classList.toggle("warning", timeLeft <= 5);
}


// 13. ANSWER SELECTION
// ============================================

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const question = currentQuestions[currentQuestionIndex];

    const optionButtons =
        document.querySelectorAll(".option-btn");

    optionButtons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === question.answer) {
        score++;

        optionButtons[selectedIndex].classList.add("correct");

        showExplanation(
            "✓ Correct Answer!",
            question.explanation
        );
    } else {
        optionButtons[selectedIndex].classList.add("wrong");
        optionButtons[question.answer].classList.add("correct");

        showExplanation(
            "✕ Incorrect Answer!",
            question.explanation
        );
    }

    showElement("nextButton");
}


// 14. TIMEOUT
// ============================================

function handleTimeout() {
    if (answered) return;

    answered = true;

    const question = currentQuestions[currentQuestionIndex];

    const optionButtons =
        document.querySelectorAll(".option-btn");

    optionButtons.forEach(button => {
        button.disabled = true;
    });

    optionButtons[question.answer].classList.add("correct");

    showExplanation(
        "⏰ Time's Up!",
        "The correct answer is " +
        question.options[question.answer] +
        ". " + question.explanation
    );

    showElement("nextButton");
}


// 15. EXPLANATION
// ============================================

function showExplanation(title, explanation) {
    setText("feedbackTitle", title);
    setText("explanationText", explanation);

    showElement("explanationBox");
}


// 16. NEXT QUESTION
// ============================================

function nextQuestion() {
    if (!answered) return;

    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        finishLevel();
    }
}



// ============================================
// 17. FINISH QUIZ
// ============================================

function finishLevel() {
    clearInterval(timerInterval);

    const totalQuestions = currentQuestions.length;

    if (totalQuestions === 0) return;

    const percentage = Math.round(
        (score / totalQuestions) * 100
    );

    const wrongAnswers = totalQuestions - score;
    const earnedXP = score * 10;
    const passed = percentage >= 60;

    const completedTopic = selectedTopic;

    // ========================================
    // CERTIFICATE DATA
    // ========================================

    latestCertificateData = passed ? {
        studentName: profileName,
        level: currentLevel,
        subject: completedTopic,
        score: score,
        totalQuestions: totalQuestions,
        percentage: percentage,
        earnedXP: earnedXP,
        completionDate: new Date().toLocaleDateString("en-IN"),
        certificateID: "QM-" + Date.now().toString(36).toUpperCase()
    } : null;

    // Show certificate only if passed
    if (passed) {
        showElement("certificateArea");
    } else {
        hideElement("certificateArea");
    }

    // ========================================
    // UPDATE OVERALL PROFILE
    // ========================================

    totalQuizzes++;
    totalCorrectAnswers += score;
    totalAttemptedQuestions += totalQuestions;
    totalXP += earnedXP;

    // ========================================
    // SUBJECT-WISE PERFORMANCE
    // ========================================

    const topicsInQuiz = [
        ...new Set(currentQuestions.map(question => question.topic))
    ];

    if (completedTopic === "All Topics") {

        topicsInQuiz.forEach(topic => {

            const topicQuestions = currentQuestions.filter(
                question => question.topic === topic
            );

            updateSubjectStats(
                topic,
                percentage,
                0,
                topicQuestions.length,
                currentLevel
            );

        });

    } else {

        updateSubjectStats(
            completedTopic,
            percentage,
            score,
            totalQuestions,
            currentLevel
        );

    }

    // ========================================
    // LEVEL UNLOCKING
    // ========================================

    let unlockMessage = "";

    if (passed && levelSettings[currentLevel].next) {

        const nextLevel = levelSettings[currentLevel].next;

        if (!unlockedLevels.includes(nextLevel)) {
            unlockedLevels.push(nextLevel);
        }

        unlockMessage =
            "🎉 Congratulations! " +
            nextLevel.toUpperCase() +
            " LEVEL UNLOCKED!";

    } else if (passed && currentLevel === "hard") {

        unlockMessage =
            "👑 Amazing! You completed all three levels!";

    } else {

        unlockMessage =
            "💡 You need at least 60% to unlock the next level. Try again!";

    }

    // ========================================
    // RESULT SCREEN
    // ========================================

    setText("resultIcon", passed ? "🏆" : "💪");

    setText(
        "resultTitle",
        passed ? "CHALLENGE PASSED!" : "KEEP PRACTISING!"
    );

    setText(
        "resultMessage",
        passed
            ? `Excellent work, ${profileName}! You completed this challenge.`
            : `Good effort, ${profileName}! Practice makes progress.`
    );

    setText(
        "resultScore",
        `${score} / ${totalQuestions}`
    );

    setText(
        "resultPercentage",
        percentage + "% Accuracy"
    );

    setText("correctAnswers", score);
    setText("wrongAnswers", wrongAnswers);
    setText("earnedXP", earnedXP);
    setText("unlockMessage", unlockMessage);

    // ========================================
    // ACHIEVEMENTS AND SAVE
    // ========================================

    checkAchievements(percentage, passed);

    saveProgress();
    updateXP();
    updateProfile();
    updateLevelLocks();

    // ========================================
    // DISPLAY RESULT
    // ========================================

    hideElement("quizSection");
    showElement("resultSection");

    window.scrollTo({
        top: getElement("resultSection").offsetTop - 85,
        behavior: "smooth"
    });
}



// 18. LEVEL LOCKS
// ============================================

function updateLevelLocks() {
    const levels = ["easy", "medium", "hard"];

    levels.forEach(level => {
        const button = getElement(level + "Button");
        const status = getElement(level + "Status");

        const unlocked = unlockedLevels.includes(level);

        if (button) {
            button.disabled = !unlocked;
        }

        if (status) {
            status.textContent = unlocked
                ? "✓ UNLOCKED"
                : "🔒 LOCKED";
        }
    });
}


// 19. RESTART QUIZ
// ============================================

function restartQuiz() {
    clearInterval(timerInterval);

    hideElement("quizSection");
    hideElement("resultSection");

    showElement("levels");
    showElement("topics");
    showElement("profile");
    showElement("achievements");

    updateProfile();
    renderSubjectStats();

    window.scrollTo({
        top: getElement("levels").offsetTop - 85,
        behavior: "smooth"
    });
}


// 20. RETAKE QUIZ
// ============================================

function retakeQuiz() {
    startLevel(lastQuizLevel);
}


// 21. EXIT QUIZ
// ============================================

function exitQuiz() {
    const confirmExit = confirm(
        "Are you sure you want to exit this quiz? Your current quiz score will not be saved."
    );

    if (confirmExit) {
        clearInterval(timerInterval);
        restartQuiz();
    }
}


// 22. INITIALIZE APPLICATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    updateXP();
    updateProfile();
    updateLevelLocks();

    selectTopic("All Topics");
    renderSubjectStats();
    renderAchievements();

    console.log("⚡ QuizMaster loaded successfully!");
    console.log("Profile system initialized!");
    console.log("Subject tracking initialized!");
    console.log("Easy: 5 questions");
    console.log("Medium: 10 questions");
    console.log("Hard: 15 questions");
});

// ============================================
// PREMIUM NEON BLUE PDF CERTIFICATE
// ============================================

function downloadCertificate() {

    if (!latestCertificateData) {
        alert("Complete a quiz with at least 60% to earn a certificate!");
        return;
    }

    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert("PDF library not loaded. Refresh the page and try again.");
        return;
    }

    const data = latestCertificateData;
    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
    });

    const pageWidth = 297;
    const pageHeight = 210;

    // Background
    pdf.setFillColor(4, 13, 29);
    pdf.rect(0, 0, pageWidth, pageHeight, "F");

    // Outer border
    pdf.setDrawColor(0, 191, 255);
    pdf.setLineWidth(1.5);
    pdf.rect(7, 7, 283, 196);

    // Inner border
    pdf.setDrawColor(212, 175, 55);
    pdf.setLineWidth(0.6);
    pdf.rect(12, 12, 273, 186);

    // Brand
    pdf.setTextColor(0, 217, 255);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);

    pdf.text("QUIZMASTER", 148.5, 29, {
        align: "center"
    });

    // Subtitle
    pdf.setTextColor(190, 210, 230);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);

    pdf.text(
        "NEON BLUE EDITION | LEARN. PRACTICE. ACHIEVE.",
        148.5,
        37,
        { align: "center" }
    );

    // Certificate title
    pdf.setTextColor(220, 185, 90);
    pdf.setFont("times", "bold");
    pdf.setFontSize(27);

    pdf.text(
        "CERTIFICATE OF ACHIEVEMENT",
        148.5,
        62,
        { align: "center" }
    );

    // Separator
    pdf.setDrawColor(0, 191, 255);
    pdf.line(75, 70, 222, 70);

    // Intro
    pdf.setTextColor(210, 225, 240);
    pdf.setFont("times", "italic");
    pdf.setFontSize(14);

    pdf.text(
        "This certificate is proudly presented to",
        148.5,
        85,
        { align: "center" }
    );

    // Student name
    pdf.setTextColor(0, 217, 255);
    pdf.setFont("times", "bold");
    pdf.setFontSize(25);

    const studentName = pdf.splitTextToSize(
        String(data.studentName || "Quiz Explorer"),
        230
    );

    pdf.text(studentName, 148.5, 101, {
        align: "center"
    });

    // Achievement
    pdf.setTextColor(210, 225, 240);
    pdf.setFont("times", "normal");
    pdf.setFontSize(13);

    pdf.text(
        "For successfully completing the QuizMaster challenge",
        148.5,
        119,
        { align: "center" }
    );

    // Subject
    pdf.setTextColor(220, 185, 90);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);

    pdf.text(
        `SUBJECT: ${String(data.subject).toUpperCase()}`,
        148.5,
        133,
        { align: "center" }
    );

    // Level
    pdf.setTextColor(0, 217, 255);

    pdf.text(
        `LEVEL: ${String(data.level).toUpperCase()}`,
        148.5,
        143,
        { align: "center" }
    );

    // Score details
    pdf.setTextColor(240, 245, 255);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);

    pdf.text(
        `SCORE: ${data.score} / ${data.totalQuestions}`,
        65,
        162,
        { align: "center" }
    );

    pdf.text(
        `ACCURACY: ${data.percentage}%`,
        148.5,
        162,
        { align: "center" }
    );

    pdf.text(
        `XP EARNED: ${data.earnedXP}`,
        232,
        162,
        { align: "center" }
    );

    // Footer separator
    pdf.setDrawColor(0, 191, 255);
    pdf.line(35, 173, 262, 173);

    pdf.setTextColor(190, 205, 220);
    pdf.setFontSize(9);

    pdf.text(
        `Completion Date: ${data.completionDate}`,
        22,
        185
    );

    pdf.text(
        `Certificate ID: ${data.certificateID}`,
        275,
        185,
        { align: "right" }
    );

    // Footer brand
    pdf.setTextColor(220, 185, 90);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);

    pdf.text(
        "QUIZMASTER | KEEP LEARNING, KEEP ACHIEVING",
        148.5,
        194,
        { align: "center" }
    );

    // Download PDF
    const safeName = String(data.studentName || "Student")
        .replace(/[^a-z0-9]/gi, "_");

    pdf.save(
        `QuizMaster_Certificate_${safeName}_${data.level}.pdf`
    );
}
