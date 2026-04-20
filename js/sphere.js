// Массив ответов: классические (только Да/Нет) и расширенные
const classicAnswers = ["ДА", "НЕТ"];
const magicAnswers = [
    "ДА", "НЕТ", "БЕЗУСЛОВНО", "АБСОЛЮТНО НЕТ",
    "ВСЕ ЗНАКИ УКАЗЫВАЮТ НА ДА", "НЕ РАССЧИТЫВАЙ",
    "СЛЕДУЕТ ДОВЕРИТЬСЯ — ДА", "МОЙ ОТВЕТ — НЕТ",
    "ОПРЕДЕЛЁННО ДА", "ОТРИЦАТЕЛЬНО", "ВЕРОЯТНО ДА", "МАЛОВЕРОЯТНО"
];

// Переменная для хранения выбранного режима: true = только Да/Нет, false = магический
let classicModeOnly = true;  // по умолчанию классический

// Переменная для хранения загруженных случайных вопросов
let randomQuestionsList = [];

// DOM элементы
const magicBall = document.getElementById('magicBall');
const answerDisplay = document.getElementById('answerDisplay');
const questionInput = document.getElementById('questionInput');
const askBtn = document.getElementById('askBtn');
const clearBtn = document.getElementById('clearBtn');
const randomBtn = document.getElementById('randomBtn');
const backBtn = document.getElementById('backBtn');
const modeToggle = document.getElementById('modeToggle');
const modeStatus = document.getElementById('modeStatus');

// --- Загрузка настроек из localStorage ---
function loadSettings() {
    const savedMode = localStorage.getItem('magicBall_classicMode');
    if (savedMode !== null) {
        classicModeOnly = savedMode === 'true';
    } else {
        classicModeOnly = true; // по умолчанию классический
    }
    // Обновляем UI переключателя
    if (modeToggle) modeToggle.checked = classicModeOnly;
    updateModeStatus();
}

// --- Сохранение настроек ---
function saveSettings() {
    localStorage.setItem('magicBall_classicMode', classicModeOnly);
}

// --- Обновление текста статуса режима ---
function updateModeStatus() {
    if (modeStatus) {
        modeStatus.textContent = classicModeOnly ? "Классический (Да/Нет)" : "Магический (с вариациями)";
    }
}

// --- Переключение режима ---
function toggleMode() {
    classicModeOnly = !classicModeOnly;
    saveSettings();
    updateModeStatus();
    if (navigator.vibrate) navigator.vibrate(30);
    // Небольшая визуальная обратная связь – моргание шара
    magicBall.classList.add('flash');
    setTimeout(() => magicBall.classList.remove('flash'), 200);
}

// --- Получение случайного ответа в зависимости от режима ---
function getRandomAnswer() {
    if (classicModeOnly) {
        return classicAnswers[Math.floor(Math.random() * classicAnswers.length)];
    } else {
        return magicAnswers[Math.floor(Math.random() * magicAnswers.length)];
    }
}

// --- Загрузка вопросов из JSON (без изменений) ---
async function loadRandomQuestions() {
    try {
        const response = await fetch('questions.json');
        if (!response.ok) throw new Error('Не удалось загрузить вопросы');
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
            randomQuestionsList = data;
            console.log(`Загружено ${randomQuestionsList.length} случайных вопросов`);
        } else {
            randomQuestionsList = [
                "Будет ли завтра хорошая погода?",
                "Стоит ли сегодня принять важное решение?",
                "Ждёт ли меня успех в новом деле?"
            ];
        }
    } catch (error) {
        console.error('Ошибка загрузки questions.json:', error);
        randomQuestionsList = [
            "Будет ли завтра хорошая погода?",
            "Стоит ли сегодня принять важное решение?",
            "Ждёт ли меня успех в новом деле?",
            "Сбудутся ли мои мечты?",
            "Этот человек искренен со мной?"
        ];
    }
}

// --- Анимация шара (без изменений) ---
function animateBall() {
    return new Promise((resolve) => {
        magicBall.classList.add('shake');
        magicBall.classList.add('flash');
        setTimeout(() => {
            magicBall.classList.remove('shake');
            magicBall.classList.remove('flash');
            resolve();
        }, 400);
    });
}

// --- Основной вопрос (использует getRandomAnswer) ---
async function askQuestion() {
    let question = questionInput.value.trim();
    if (question === "") {
        answerDisplay.style.transform = "scale(1.1)";
        answerDisplay.textContent = "?";
        setTimeout(() => answerDisplay.style.transform = "", 200);
        if (navigator.vibrate) navigator.vibrate(100);
        questionInput.placeholder = "Напиши вопрос!";
        setTimeout(() => questionInput.placeholder = "Задай вопрос, на который можно ответить «Да» или «Нет»...", 1500);
        return;
    }

    if (navigator.vibrate) navigator.vibrate(50);
    await animateBall();

    const answer = getRandomAnswer();
    answerDisplay.style.transform = "scale(0.9)";
    answerDisplay.textContent = answer;
    setTimeout(() => {
        answerDisplay.style.transform = "scale(1)";
    }, 100);

    // ---- НОВЫЙ БЛОК: отправка данных боту ----
    if (window.Telegram && Telegram.WebApp) {
        const payload = {
            question: question,
            answer: answer
        };
        Telegram.WebApp.sendData(JSON.stringify(payload));
    }
    // -----------------------------------------

    console.log(`Вопрос: ${question} → Ответ: ${answer} (режим: ${classicModeOnly ? "классический" : "магический"})`);
}

// --- Случайный вопрос (без изменений) ---
function setRandomQuestion() {
    if (!randomQuestionsList.length) {
        loadRandomQuestions().then(() => {
            if (randomQuestionsList.length) {
                const randomIndex = Math.floor(Math.random() * randomQuestionsList.length);
                questionInput.value = randomQuestionsList[randomIndex];
            } else {
                questionInput.value = "Стоит ли попробовать что-то новое?";
            }
            if (navigator.vibrate) navigator.vibrate(20);
            questionInput.focus();
        });
        return;
    }
    const randomIndex = Math.floor(Math.random() * randomQuestionsList.length);
    questionInput.value = randomQuestionsList[randomIndex];
    if (navigator.vibrate) navigator.vibrate(20);
    questionInput.focus();
}

// --- Очистка поля ---
function clearQuestion() {
    questionInput.value = "";
    questionInput.focus();
    answerDisplay.style.transform = "scale(0.8)";
    answerDisplay.textContent = "?";
    setTimeout(() => answerDisplay.style.transform = "", 150);
    if (navigator.vibrate) navigator.vibrate(20);
}

// --- Назад в меню ---
function goBack() {
    window.location.href = 'index.html';
}

// --- Инициализация событий ---
askBtn.addEventListener('click', askQuestion);
clearBtn.addEventListener('click', clearQuestion);
randomBtn.addEventListener('click', setRandomQuestion);
magicBall.addEventListener('click', askQuestion);
backBtn.addEventListener('click', goBack);
if (modeToggle) {
    modeToggle.addEventListener('change', toggleMode);
}

questionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        askQuestion();
    }
});

// --- Приветствие ---
setTimeout(() => {
    answerDisplay.textContent = "✨";
    setTimeout(() => answerDisplay.textContent = "?", 1000);
}, 300);

// --- Загрузка данных при старте ---
loadSettings();
loadRandomQuestions();