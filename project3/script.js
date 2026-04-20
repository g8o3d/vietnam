// Глобальные переменные
let currentMode = '';
let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let totalQuestions = 10;
let timer = 0;
let timerInterval = null;
let questions = [];

// Данные для разных режимов
const gameData = {
    math: {
        title: '➕ Математика',
        generateQuestions: () => {
            const questions = [];
            for (let i = 0; i < totalQuestions; i++) {
                const num1 = Math.floor(Math.random() * 10) + 1;
                const num2 = Math.floor(Math.random() * 10) + 1;
                const operations = ['+', '-', '×'];
                const operation = operations[Math.floor(Math.random() * operations.length)];

                let answer;
                let question;

                if (operation === '+') {
                    answer = num1 + num2;
                    question = `${num1} + ${num2} = ?`;
                } else if (operation === '-') {
                    const bigger = Math.max(num1, num2);
                    const smaller = Math.min(num1, num2);
                    answer = bigger - smaller;
                    question = `${bigger} - ${smaller} = ?`;
                } else {
                    answer = num1 * num2;
                    question = `${num1} × ${num2} = ?`;
                }

                const wrongAnswers = generateWrongAnswers(answer, 3);
                const allAnswers = shuffle([answer, ...wrongAnswers]);

                questions.push({
                    question: question,
                    correctAnswer: answer,
                    answers: allAnswers
                });
            }
            return questions;
        }
    },

    reading: {
        title: '📚 Чтение',
        questions: [
            {
                question: 'Какая первая буква в слове "Дом"?',
                correctAnswer: 'Д',
                answers: ['Д', 'О', 'М', 'А']
            },
            {
                question: 'Сколько букв в слове "Кот"?',
                correctAnswer: '3',
                answers: ['2', '3', '4', '5']
            },
            {
                question: 'Какая буква пропущена: "М_ма"?',
                correctAnswer: 'А',
                answers: ['А', 'О', 'У', 'И']
            },
            {
                question: 'Какое слово начинается на букву "С"?',
                correctAnswer: 'Солнце',
                answers: ['Солнце', 'Луна', 'Море', 'Река']
            },
            {
                question: 'Сколько слогов в слове "Ма-ши-на"?',
                correctAnswer: '3',
                answers: ['1', '2', '3', '4']
            },
            {
                question: 'Какая последняя буква в слове "Книга"?',
                correctAnswer: 'А',
                answers: ['А', 'Г', 'И', 'К']
            },
            {
                question: 'Выбери гласную букву:',
                correctAnswer: 'А',
                answers: ['А', 'Б', 'В', 'Г']
            },
            {
                question: 'Выбери согласную букву:',
                correctAnswer: 'М',
                answers: ['А', 'Е', 'М', 'У']
            },
            {
                question: 'Какое слово означает животное?',
                correctAnswer: 'Собака',
                answers: ['Собака', 'Стол', 'Стул', 'Окно']
            },
            {
                question: 'Сколько букв в алфавите?',
                correctAnswer: '33',
                answers: ['30', '33', '35', '40']
            }
        ]
    },

    colors: {
        title: '🎨 Цвета',
        questions: [
            {
                question: 'Какого цвета помидор?',
                image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop',
                correctAnswer: 'Красный',
                answers: ['Красный', 'Зелёный', 'Синий', 'Жёлтый']
            },
            {
                question: 'Какого цвета банан?',
                image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop',
                correctAnswer: 'Жёлтый',
                answers: ['Красный', 'Зелёный', 'Синий', 'Жёлтый']
            },
            {
                question: 'Какого цвета апельсин?',
                image: 'https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?w=400&h=400&fit=crop',
                correctAnswer: 'Оранжевый',
                answers: ['Оранжевый', 'Зелёный', 'Синий', 'Фиолетовый']
            },
            {
                question: 'Какого цвета клубника?',
                image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop',
                correctAnswer: 'Красная',
                answers: ['Красная', 'Зелёная', 'Синяя', 'Жёлтая']
            },
            {
                question: 'Какого цвета виноград?',
                image: 'https://images.unsplash.com/photo-1599819177925-0e17a992648f?w=400&h=400&fit=crop',
                correctAnswer: 'Фиолетовый',
                answers: ['Красный', 'Зелёный', 'Фиолетовый', 'Жёлтый']
            },
            {
                question: 'Какого цвета киви?',
                image: 'https://images.unsplash.com/photo-1585059895524-72359e06133a?w=400&h=400&fit=crop',
                correctAnswer: 'Зелёный',
                answers: ['Красный', 'Зелёный', 'Синий', 'Жёлтый']
            },
            {
                question: 'Какого цвета лимон?',
                image: 'https://images.unsplash.com/photo-1590502593747-42a996133562?w=400&h=400&fit=crop',
                correctAnswer: 'Жёлтый',
                answers: ['Красный', 'Зелёный', 'Жёлтый', 'Синий']
            },
            {
                question: 'Какого цвета морковь?',
                image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop',
                correctAnswer: 'Оранжевая',
                answers: ['Оранжевая', 'Зелёная', 'Синяя', 'Фиолетовая']
            },
            {
                question: 'Какого цвета арбуз внутри?',
                image: 'https://images.unsplash.com/photo-1587411768941-6dc7e322f651?w=400&h=400&fit=crop',
                correctAnswer: 'Красный',
                answers: ['Красный', 'Зелёный', 'Синий', 'Жёлтый']
            },
            {
                question: 'Какого цвета черника?',
                image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&h=400&fit=crop',
                correctAnswer: 'Синяя',
                answers: ['Красная', 'Зелёная', 'Синяя', 'Жёлтая']
            }
        ]
    },

    animals: {
        title: '🐶 Животные',
        questions: [
            {
                question: 'Кто это?',
                image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop',
                correctAnswer: 'Собака',
                answers: ['Собака', 'Кошка', 'Волк', 'Лиса']
            },
            {
                question: 'Кто это?',
                image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop',
                correctAnswer: 'Кошка',
                answers: ['Собака', 'Кошка', 'Тигр', 'Лев']
            },
            {
                question: 'Кто это большое животное?',
                image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400&h=400&fit=crop',
                correctAnswer: 'Слон',
                answers: ['Слон', 'Жираф', 'Бегемот', 'Носорог']
            },
            {
                question: 'Кто это - король джунглей?',
                image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&h=400&fit=crop',
                correctAnswer: 'Лев',
                answers: ['Тигр', 'Лев', 'Гепард', 'Пантера']
            },
            {
                question: 'Кто прыгает и ест морковку?',
                image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&h=400&fit=crop',
                correctAnswer: 'Заяц',
                answers: ['Заяц', 'Лиса', 'Волк', 'Белка']
            },
            {
                question: 'Кто это милое животное?',
                image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&h=400&fit=crop',
                correctAnswer: 'Панда',
                answers: ['Медведь', 'Панда', 'Коала', 'Енот']
            },
            {
                question: 'Кто это красивая птица?',
                image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=400&fit=crop',
                correctAnswer: 'Попугай',
                answers: ['Попугай', 'Орёл', 'Сова', 'Ворона']
            },
            {
                question: 'Кто это быстрое животное?',
                image: 'https://images.unsplash.com/photo-1551316679-9c6ae9dec224?w=400&h=400&fit=crop',
                correctAnswer: 'Лошадь',
                answers: ['Корова', 'Лошадь', 'Зебра', 'Олень']
            },
            {
                question: 'Кто это полосатое животное?',
                image: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=400&h=400&fit=crop',
                correctAnswer: 'Зебра',
                answers: ['Лошадь', 'Зебра', 'Жираф', 'Антилопа']
            },
            {
                question: 'Кто это пушистая белка?',
                image: 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?w=400&h=400&fit=crop',
                correctAnswer: 'Белка',
                answers: ['Белка', 'Хомяк', 'Мышь', 'Бурундук']
            }
        ]
    },

    animated: {
        title: '🎬 Анимации',
        questions: [
            {
                question: 'Что делает этот щенок?',
                image: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcHRkZmRxeWRyd2RxcWxvY3lwdG9rOWcxYjN3N3g0Z3I0OWx5aGtzeCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/ICOgUNjpvO0PC/giphy.gif',
                correctAnswer: 'Играет',
                answers: ['Играет', 'Спит', 'Ест', 'Бегает']
            },
            {
                question: 'Что делает этот котёнок?',
                image: 'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif',
                correctAnswer: 'Играет',
                answers: ['Спит', 'Играет', 'Ест', 'Прыгает']
            },
            {
                question: 'Что делает эта панда?',
                image: 'https://media.giphy.com/media/EatwJZRUIv41G/giphy.gif',
                correctAnswer: 'Кувыркается',
                answers: ['Спит', 'Ест', 'Кувыркается', 'Прыгает']
            },
            {
                question: 'Что делает этот котик?',
                image: 'https://media.giphy.com/media/vFKqnCdLPNOKc/giphy.gif',
                correctAnswer: 'Машет',
                answers: ['Машет', 'Спит', 'Прыгает', 'Бегает']
            },
            {
                question: 'Что делает этот пингвин?',
                image: 'https://media.giphy.com/media/H4uE6w9G1uK4M/giphy.gif',
                correctAnswer: 'Танцует',
                answers: ['Спит', 'Ест', 'Танцует', 'Плавает']
            },
            {
                question: 'Что делает эта сова?',
                image: 'https://media.giphy.com/media/sL7f3rb1Hz2bm/giphy.gif',
                correctAnswer: 'Танцует',
                answers: ['Летает', 'Танцует', 'Спит', 'Ест']
            },
            {
                question: 'Что делает этот хомяк?',
                image: 'https://media.giphy.com/media/euuaEUzySu64g/giphy.gif',
                correctAnswer: 'Ест',
                answers: ['Спит', 'Бегает', 'Ест', 'Прыгает']
            },
            {
                question: 'Что делает этот слон?',
                image: 'https://media.giphy.com/media/3o6Zt9y2JCjc450T3q/giphy.gif',
                correctAnswer: 'Играет',
                answers: ['Спит', 'Играет', 'Ест', 'Плавает']
            },
            {
                question: 'Что делает этот щенок?',
                image: 'https://media.giphy.com/media/xT77XWum9yH7zNkFW0/giphy.gif',
                correctAnswer: 'Бегает',
                answers: ['Спит', 'Ест', 'Прыгает', 'Бегает']
            },
            {
                question: 'Что делает этот попугай?',
                image: 'https://media.giphy.com/media/Ll2fajzk9DgaY/giphy.gif',
                correctAnswer: 'Танцует',
                answers: ['Летает', 'Танцует', 'Спит', 'Ест']
            }
        ]
    }
};

// Вспомогательные функции
function shuffle(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function generateWrongAnswers(correct, count) {
    const wrong = [];
    while (wrong.length < count) {
        const offset = Math.floor(Math.random() * 10) - 5;
        const wrongAnswer = correct + offset;
        if (wrongAnswer !== correct && wrongAnswer >= 0 && !wrong.includes(wrongAnswer)) {
            wrong.push(wrongAnswer);
        }
    }
    return wrong;
}

// Запуск игры
function startGame(mode) {
    currentMode = mode;
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    timer = 0;

    // Получаем вопросы для выбранного режима
    if (mode === 'math') {
        questions = gameData[mode].generateQuestions();
    } else {
        questions = shuffle([...gameData[mode].questions]).slice(0, totalQuestions);
    }

    // Скрываем меню, показываем игру
    document.getElementById('gameMenu').style.display = 'none';
    document.getElementById('gameArea').style.display = 'block';
    document.getElementById('resultScreen').style.display = 'none';

    // Устанавливаем заголовок
    document.getElementById('gameTitle').textContent = gameData[mode].title;

    // Запускаем таймер
    startTimer();

    // Показываем первый вопрос
    showQuestion();

    // Создаём частицы
    createParticles();
}

function startTimer() {
    timer = 0;
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timer++;
        document.getElementById('timer').textContent = timer;
    }, 1000);
}

function showQuestion() {
    if (currentQuestion >= questions.length) {
        endGame();
        return;
    }

    const q = questions[currentQuestion];

    // Показываем вопрос
    document.getElementById('questionText').textContent = q.question;

    // Показываем изображение если есть
    const imageElement = document.getElementById('questionImage');
    if (q.image) {
        if (q.image.startsWith('http')) {
            // Это URL реального изображения
            imageElement.src = q.image;
            imageElement.alt = q.correctAnswer;
            imageElement.style.display = 'block';
        } else {
            // Это эмоджи (для режима математики или чтения)
            imageElement.style.display = 'none';
        }
    } else {
        imageElement.style.display = 'none';
    }

    // Генерируем кнопки ответов
    const answersArea = document.getElementById('answersArea');
    answersArea.innerHTML = '';

    q.answers.forEach(answer => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(answer, q.correctAnswer, btn);
        answersArea.appendChild(btn);
    });

    // Очищаем feedback
    document.getElementById('feedback').textContent = '';
    document.getElementById('feedback').className = 'feedback';

    // Обновляем прогресс
    updateProgress();
}

function checkAnswer(selected, correct, btn) {
    const isCorrect = selected === correct;
    const feedback = document.getElementById('feedback');

    // Отключаем все кнопки
    const allButtons = document.querySelectorAll('.answer-btn');
    allButtons.forEach(b => b.disabled = true);

    if (isCorrect) {
        btn.classList.add('correct');
        feedback.textContent = '🎉 Правильно! Молодец!';
        feedback.className = 'feedback correct';
        score += 10;
        correctAnswers++;
        playSound('correct');
    } else {
        btn.classList.add('wrong');
        feedback.textContent = '❌ Неправильно. Попробуй ещё!';
        feedback.className = 'feedback wrong';
        playSound('wrong');

        // Подсвечиваем правильный ответ
        allButtons.forEach(b => {
            if (b.textContent === correct) {
                b.classList.add('correct');
            }
        });
    }

    // Обновляем счёт
    document.getElementById('score').textContent = score;
    document.getElementById('correct').textContent = correctAnswers;

    // Переходим к следующему вопросу через 2 секунды
    setTimeout(() => {
        currentQuestion++;
        showQuestion();
    }, 2000);
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('currentQuestion').textContent = currentQuestion + 1;
    document.getElementById('totalQuestions').textContent = questions.length;
}

function endGame() {
    clearInterval(timerInterval);

    // Скрываем игровую область
    document.getElementById('gameArea').style.display = 'none';

    // Показываем результаты
    document.getElementById('resultScreen').style.display = 'block';
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalCorrect').textContent = correctAnswers;
    document.getElementById('finalTotal').textContent = questions.length;
    document.getElementById('finalTime').textContent = timer;

    // Сообщение в зависимости от результата
    const percentage = (correctAnswers / questions.length) * 100;
    const messageElement = document.getElementById('resultMessage');

    if (percentage === 100) {
        messageElement.textContent = '🌟 Идеально! Ты супер умный! 🌟';
    } else if (percentage >= 80) {
        messageElement.textContent = '🎉 Отлично! Ты очень хорошо справился! 🎉';
    } else if (percentage >= 60) {
        messageElement.textContent = '👍 Хорошо! Продолжай учиться! ��';
    } else {
        messageElement.textContent = '💪 Неплохо! Попробуй ещё раз! 💪';
    }

    createCelebration();
}

function restartGame() {
    startGame(currentMode);
}

function backToMenu() {
    clearInterval(timerInterval);
    document.getElementById('gameMenu').style.display = 'block';
    document.getElementById('gameArea').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'none';

    // Сбрасываем счёт
    score = 0;
    correctAnswers = 0;
    document.getElementById('score').textContent = '0';
    document.getElementById('correct').textContent = '0';
}

function createParticles() {
    const particles = document.getElementById('particles');
    particles.innerHTML = '';

    const emojis = ['⭐', '✨', '🌟', '💫', '🎈', '🎨', '🎯', '🎪'];

    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particles.appendChild(particle);
    }
}

function createCelebration() {
    const particles = document.getElementById('particles');
    particles.innerHTML = '';

    const celebrationEmojis = ['🎉', '🎊', '🥳', '🎈', '🌟', '⭐', '✨', '🏆'];

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '100%';
        particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        particles.appendChild(particle);
    }
}

function playSound(type) {
    // Создаём простой звуковой эффект через Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    if (type === 'correct') {
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } else {
        oscillator.frequency.value = 200;
        oscillator.type = 'sawtooth';
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    }
}

// Инициализация при загрузке страницы
window.onload = function() {
    createParticles();
};
