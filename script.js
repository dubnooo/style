// Дані вікторини про котів з картинками
const questions = [
    {
        question: "Який це стиль на вашу думку?",
        image: "https://b2buacdn.aza.moda/pdp-gallery-lg/31/00/00/29/82/3100002982223/8.jpg",
        answers: [
            { text: "Casual", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Classic", correct: true, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Grunge", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Goth", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
        ]
    },
    {
        question: "Який це стиль на вашу думку?",
        image: "https://i.pinimg.com/236x/b4/65/7b/b4657b5f07f7468f62ce0afd4d4ccc96.jpg", // Зображення Сфінкса
        answers: [
            { text: "Y2K", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Clean Girl", correct: false, img:  "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Grunge", correct: true, img:  "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Old Money", correct: false, img:  "https://emojio.ru/images/apple-b/1f642.png" },
        ]
    },
    {
        question: "Який це стиль на вашу думку?",
        image: "https://www.sugarplumstore.net/cdn/shop/files/file-34cfdc62ee-original-_1.jpg?v=1700650993", // Зображення Мейн-куна
        answers: [
            { text: "Boho", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Soft Girl ", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Coquette", correct: true, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Old Money", correct: false, img:"https://emojio.ru/images/apple-b/1f642.png" },
        ]
    },
    {
        question: "Який це стиль на вашу думку?",
        image: "https://i.pinimg.com/736x/2c/0d/6a/2c0d6a2549adeba9b05c2911f73dd69d.jpg", // Зображення Британської короткошерстої
        answers: [
            { text: "Clean Girl", correct: true, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Old Money", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Dark Academia", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Goth ", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
        ]
    },
    {
        question: "Який це стиль на вашу думку?",
        image: "https://i.pinimg.com/736x/3f/ea/40/3fea4050fed2028802d2ed963c66c1da.jpg", // Зображення Американського керла
        answers: [
            { text: "Goth ", correct: true, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Old Money", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Preppy", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Y2K", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
        ]
    },
    {
        question: "Який це стиль на вашу думку?",
        image: "https://tudocommoda.com/wp-content/uploads/2023/06/Fonte-Pinterest-1-7.jpg", // Зображення Манчкіна
        answers: [
            { text: "Preppy", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Y2K", correct: true, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Soft Girl", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Boho", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
        ]
    },
    {
        question: "Який це стиль на вашу думку?",
        image: "https://i.etsystatic.com/25968646/r/il/ef1a28/4126150454/il_570xN.4126150454_le20.jpg", // Зображення Бенгальського кота
        answers: [
            { text: "Indie Sleaze", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Techwear", correct: false, img:"https://emojio.ru/images/apple-b/1f642.png"},
            { text: "Boho", correct: true, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Preppy", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
        ]
    },
    {
        question: "Який це стиль на вашу думку?",
        image: "https://alessandrotoscani.com/cdn/shop/articles/4_1024x.png?v=1721058518", // Зображення Перського кота
        answers: [
            { text: "Light Academia", correct: false, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Soft Girl", correct: false, img:"https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Old Money", correct: true, img: "https://emojio.ru/images/apple-b/1f642.png" },
            { text: "Y2K", correct: false, img:"https://emojio.ru/images/apple-b/1f642.png" },
        ]
    }
];


// --- Ініціалізація та DOM-елементи ---


let currentQuestionIndex = 0;
let score = 0;


const body = document.body;
const startScreen = document.getElementById('start-screen');
const quizBox = document.getElementById('quiz-box');
const resultBox = document.getElementById('result-box');
const startButton = document.getElementById('start-button');
const questionImage = document.getElementById('question-image');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-button');
const restartButton = document.getElementById('restart-button');
const scoreText = document.getElementById('score-text');
const progressBar = document.getElementById('progress-bar');
const themeToggleButton = document.getElementById('theme-toggle');


// --- Функції перемикання екранів та анімації ---


/**
 * Перемикає відображення екранів з анімацією.
 * @param {HTMLElement} hideScreen - Екран, який потрібно приховати.
 * @param {HTMLElement} showScreen - Екран, який потрібно показати.
 */
function switchScreen(hideScreen, showScreen) {
    // 1. Приховуємо старий екран
    hideScreen.classList.remove('active');
    hideScreen.classList.add('hidden');


    // 2. Через короткий час (для CSS-анімації) показуємо новий
    setTimeout(() => {
        hideScreen.style.display = 'none';
        showScreen.style.display = 'block';


        setTimeout(() => {
            showScreen.classList.remove('hidden');
            showScreen.classList.add('active');
        }, 10); // Невелика затримка для плавного відображення
    }, 400); // Час, що відповідає transition в CSS
}




// --- Функції логіки вікторини ---


function updateProgressBar() {
    const progress = (currentQuestionIndex / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
}


function showQuestion() {
    resetState();
    updateProgressBar();


    const currentQuestion = questions[currentQuestionIndex];
   
    questionText.innerText = currentQuestion.question;
    questionImage.src = currentQuestion.image;
    questionImage.style.display = 'block';


    // Створення кнопок-зображень
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.classList.add('btn', 'answer-btn', 'answer-with-image');
       
        // Створюємо контейнер для відповіді (текст + картинка)
        button.innerHTML = `
            <img src="${answer.img}" alt="${answer.text}" class="answer-img">
            <span>${answer.text}</span>
        `;
       
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}


// ... (Функції resetState, selectAnswer, handleNextButton, showResult залишаються схожими)


function resetState() {
    nextButton.disabled = true;
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}


function selectAnswer(e) {
    // Шукаємо батьківську кнопку, оскільки клік може бути на img або span
    const selectedButton = e.target.closest('.answer-btn');
    const isCorrect = selectedButton.dataset.correct === "true";


    if (isCorrect) {
        selectedButton.classList.add('correct');
        score++;
    } else {
        selectedButton.classList.add('incorrect');
    }


    // Блокування всіх кнопок і підсвітка правильної
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add('correct');
        }
        button.disabled = true;
    });


    nextButton.disabled = false;
}


function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}


function showResult() {
    updateProgressBar();
    switchScreen(quizBox, resultBox);
    scoreText.innerHTML = `Твої знання котячих порід оцінюються в **${score}** з **${questions.length}**!`;
}


function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    switchScreen(startScreen, quizBox); // Перемикаємося зі стартового на квіз
    startButton.classList.remove('pulse-anim'); // Вимикаємо анімацію пульсу
    showQuestion();
}


// --- Функція зміни теми ---


function toggleTheme() {
    if (body.classList.contains('light-theme')) {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        themeToggleButton.innerText = "💡 Світлий фон";
    } else {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeToggleButton.innerText = "🌙 Темний фон";
    }
}


// --- Обробники подій ---


startButton.addEventListener('click', startQuiz);
nextButton.addEventListener('click', handleNextButton);
restartButton.addEventListener('click', () => {
    switchScreen(resultBox, startScreen); // Повернення на стартовий екран
    startButton.classList.add('pulse-anim');
});
themeToggleButton.addEventListener('click', toggleTheme);
