// Die Fragen sind jetzt abwechselnd sortiert: Gast -> Bräutigam -> Gast -> Bräutigam...
const questions = [
    // 1. Frage (GÄSTE)
    {
        question: "[FÜR DIE GÄSTE] Was bedeutet es traditionell, wenn die Braut bei der Hochzeit 'etwas Altes, etwas Neues, etwas Geliehenes, etwas Blaues' trägt?",
        answers: [
            { text: "Es bringt der Ehe finanzielles Glück.", correct: false },
            { text: "Es symbolisiert Kontinuität, Zukunft, Glück und Treue.", correct: true },
            { text: "Es schützt das Paar vor bösen Schwiegermüttern.", correct: false },
            { text: "Es ist eine alte Moderegel aus Frankreich.", correct: false }
        ],
        explanation: "Das Alte steht für den Lebensabschnitt als Single, das Neue für die Zukunft, das Geliehene für Freundschaft und das Blaue (meistens das Strumpfband) für die Treue!"
    },
    // 2. Frage (BRÄUTIGAM)
    {
        question: "[FÜR DEN BRÄUTIGAM] An welcher Hand wird der Ehering in Deutschland traditionell getragen?",
        answers: [
            { text: "An der linken Hand", correct: false },
            { text: "An der rechten Hand", correct: true },
            { text: "Egal, Hauptsache er passt", correct: false },
            { text: "Am linken Mittelfinger", correct: false }
        ],
        explanation: "In den meisten Ländern trägt man ihn links (näher am Herzen), aber in Deutschland, Österreich und Polen ist traditionell die rechte Hand die 'Ringhand'!"
    },
    // 3. Frage (GÄSTE)
    {
        question: "[FÜR DIE GÄSTE] In welchem Land wirft man traditionell mit Reis auf das frischgebackene Brautpaar?",
        answers: [
            { text: "Ursprünglich im alten Rom / Asien als Fruchtbarkeitssymbol.", correct: true },
            { text: "Nur in Hollywood-Filmen aus den 90ern.", correct: false },
            { text: "In Island, um den harten Winter zu vertreiben.", correct: false },
            { text: "In Italien, um eine gute Pasta-Ehe zu garantieren.", correct: false }
        ],
        explanation: "Der Reis gilt in vielen Kulturen als Symbol für Fruchtbarkeit, Wohlstand und eine kinderreiche, glückliche Ehe."
    },
    // 4. Frage (BRÄUTIGAM)
    {
        question: "[FÜR DEN BRÄUTIGAM] Angenommen, deine Zukünftige hat ihren Geburtstag vergessen. Welches Datum darfst DU ab jetzt NIEMALS vergessen?",
        answers: [
            { text: "Das Datum des ersten Kusses", correct: false },
            { text: "Das Hochzeitsdatum", correct: true },
            { text: "Das Datum des Antrags", correct: false },
            { text: "Den Geburtstag der Schwiegermutter", correct: false }
        ],
        explanation: "Klar, alle Daten sind wichtig. Aber das Hochzeitsdatum zu vergessen ist der absolute Endgegner für jeden Ehemann. Schreib es dir am besten gleich in den Kalender!"
    },
    // 5. Frage (GÄSTE)
    {
        question: "[FÜR DIE GÄSTE] Welches Jubiläum feiert ein Ehepaar nach genau 12,5 Jahren Ehe?",
        answers: [
            { text: "Die Hölzerne Hochzeit", correct: false },
            { text: "Die Blecherne Hochzeit", correct: false },
            { text: "Die Petersilienhochzeit", correct: true },
            { text: "Die Kupferne Hochzeit", correct: false }
        ],
        explanation: "Nach der Hälfte zur Silberhochzeit (25 Jahre) feiert man die Petersilienhochzeit. Die Petersilie soll symbolisieren, dass die Ehe frisch und würzig bleiben soll!"
    },
    // 6. Frage (BRÄUTIGAM)
    {
        question: "[FÜR DEN BRÄUTIGAM] Was ist laut einer bekannten Statistik der häufigste Grund für Streitigkeiten im ersten Ehejahr?",
        answers: [
            { text: "Die Finanzen und das Geld", correct: false },
            { text: "Die Aufteilung der Hausarbeit", correct: true },
            { text: "Wo der nächste Urlaub hingeht", correct: false },
            { text: "Das Fernsehprogramm am Abend", correct: false }
        ],
        explanation: "Die ungleiche oder unklare Aufteilung von Kochen, Putzen und Wäschewaschen führt statistisch gesehen im ersten Jahr am häufigsten zu Reibereien. Ein guter Grund, direkt einen Haushaltsplan aufzustellen!"
    },
    // 7. Frage (GÄSTE)
    {
        question: "[FÜR DIE GÄSTE] Woher stammt der Begriff 'Flitterwochen' (Honeymoon) ursprünglich?",
        answers: [
            { text: "Vom Trinken von Honigwein (Met) im ersten Ehemat.", correct: true },
            { text: "Weil man früher Bienenwachskerzen zur Hochzeit schenkte.", correct: false },
            { text: "Ein Marketing-Gag einer Fluggesellschaft.", correct: false },
            { text: "Weil die Braut traditionell Honigkuchen backen musste.", correct: false }
        ],
        explanation: "Im Mittelalter war es Brauch, dass das Brautpaar im ersten Monat nach der Hochzeit täglich Honigwein (Met) trank, dem eine aphrodisierende Wirkung nachgesagt wurde."
    },
    // 8. Frage (BRÄUTIGAM)
    {
        question: "[FÜR DEN BRÄUTIGAM] Was symbolisiert das traditionelle Zersägen eines Baumstammes direkt nach der Trauung?",
        answers: [
            { text: "Dass der Bräutigam handwerklich geschickt sein muss.", correct: false },
            { text: "Die erste gemeinsame Hürde und Gleichberechtigung in der Ehe.", correct: true },
            { text: "Dass das Paar bald ein Haus bauen soll.", correct: false },
            { text: "Ein Opferritual für Waldgeister.", correct: false }
        ],
        explanation: "Das Brautpaar muss den Stamm gemeinsam mit einer Zweimannsäge durchsägen. Das symbolisiert, dass man anstehende Probleme in der Ehe nur durch Kooperation und Teamwork bewältigt."
    },
    // 9. Frage (GÄSTE)
    {
        question: "[FÜR DIE GÄSTE] Welcher JGA-Klassiker ist rechtlich gesehen eigentlich verboten, wenn man keine Genehmigung hat?",
        answers: [
            { text: "Das Tragen von peinlichen Kostümen.", correct: false },
            { text: "Der Verkauf von Schnaps und Küssen aus dem Bauchladen.", correct: true },
            { text: "Das laute Singen in der Fußgängerzone.", correct: false },
            { text: "Mehr als 5 Kneipen an einem Abend zu besuchen.", correct: false }
        ],
        explanation: "Der gewerbliche Verkauf aus einem Bauchladen ohne Reisegewerbekarte oder Sondernutzungserlaubnis ist streng genommen eine Ordnungswidrigkeit. Aber beim JGA drückt das Ordnungsamt meistens beide Augen zu! 😉"
    },
    // 10. Frage (BRÄUTIGAM)
    {
        question: "[FÜR DEN BRÄUTIGAM] Letzte Frage, mein Lieber: Welches Kleidungsstück der Braut wird um Mitternacht traditionell unter den unverheirateten Männern versteigert oder geworfen?",
        answers: [
            { text: "Der Schleier", correct: false },
            { text: "Der Brautschuh", correct: false },
            { text: "Das Strumpfband", correct: true },
            { text: "Der Brautstrauß (der ist nur für Frauen)", correct: false }
        ],
        explanation: "Das Strumpfband! Der Bräutigam nimmt es der Braut (oft mit den Zähnen) ab, und es wird unter den Junggesellen geworfen. Wer es fängt, heiratet angeblich als Nächstes!"
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const explanationContainer = document.getElementById('explanation-container');
const explanationText = document.getElementById('explanation-text');
const nextButton = document.getElementById('next-btn');
const quizBox = document.getElementById('quiz-box');
const resultBox = document.getElementById('result-box');
const scoreText = document.getElementById('score-text');

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion(questions[currentQuestionIndex]);
}

function showQuestion(question) {
    questionElement.innerText = question.question;
    answerButtonsElement.innerHTML = '';
    explanationContainer.classList.add('hide');
    
    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    
    if (isCorrect) {
        selectedButton.classList.add('correct');
        score++;
    } else {
        selectedButton.classList.add('wrong');
        Array.from(answerButtonsElement.children).forEach(button => {
            if (button.dataset.correct === "true") {
                button.classList.add('correct');
            }
        });
    }
    
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
    });
    
    explanationText.innerText = questions[currentQuestionIndex].explanation;
    explanationContainer.classList.remove('hide');
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion(questions[currentQuestionIndex]);
    } else {
        showResult();
    }
});

function showResult() {
    quizBox.classList.add('hide');
    resultBox.classList.remove('hide');
    scoreText.innerText = `Ihr habt im Team ${score} von ${questions.length} Punkten geholt. Der JGA kann weitergehen! 🍻`;
}

startQuiz();