/* =========================================
   TRUECHECK JAVASCRIPT
========================================= */


/* =========================================
   MOBILE MENU
========================================= */

const mobileMenuBtn =
    document.getElementById("mobileMenuBtn");

const navMenu =
    document.getElementById("navMenu");


mobileMenuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("mobile-open");

});


/* Close mobile menu when clicking a link */

const navLinks =
    document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("mobile-open");

    });

});


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections =
    document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================================
   QUIZ DATA
========================================= */

const quizQuestions = [

    {
        question:
            "A viral post claims that drinking a glass of water before bed can prevent all diseases.",

        answer: "fake",

        explanation:
            "Correct! The claim is misleading and provides no reliable evidence. Extraordinary health claims should always be checked against trustworthy medical sources.",

        source:
            "Posted on: Social Media"
    },

    {
        question:
            "A news article cites an official government report, provides the author's name, publication date, and links directly to the original report.",

        answer: "real",

        explanation:
            "Correct! Providing an identifiable author, date, and original source makes the information easier to verify. However, you should still check the original report yourself.",

        source:
            "Posted on: News Website"
    }

];


let currentQuestion = 0;


/* =========================================
   QUIZ ELEMENTS
========================================= */

const quizQuestion =
    document.getElementById("quizQuestion");

const quizFeedback =
    document.getElementById("quizFeedback");

const questionNumber =
    document.getElementById("questionNumber");

const progressFill =
    document.getElementById("progressFill");

const quizButtons =
    document.querySelectorAll(".quiz-btn");


/* =========================================
   LOAD QUESTION
========================================= */

function loadQuestion() {

    const question =
        quizQuestions[currentQuestion];


    quizQuestion.textContent =
        question.question;


    questionNumber.textContent =
        `${currentQuestion + 1} / ${quizQuestions.length}`;


    const progress =
        ((currentQuestion + 1) /
            quizQuestions.length) * 100;


    progressFill.style.width =
        `${progress}%`;


    quizFeedback.textContent = "";

    quizFeedback.style.color = "";


    quizButtons.forEach(button => {

        button.disabled = false;

        button.style.opacity = "1";

        button.style.cursor = "pointer";

    });

}


/* =========================================
   CHECK ANSWER
========================================= */

quizButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedAnswer =
            button.dataset.answer;


        const correctAnswer =
            quizQuestions[currentQuestion].answer;


        const feedback =
            quizQuestions[currentQuestion].explanation;


        quizButtons.forEach(btn => {

            btn.disabled = true;

            btn.style.cursor = "default";

        });


        if (
            selectedAnswer === correctAnswer
        ) {

            quizFeedback.textContent =
                `✓ Correct! ${feedback}`;

            quizFeedback.style.color =
                "#86EFAC";


            button.style.background =
                "rgba(22, 163, 74, 0.3)";

        } else {

            quizFeedback.textContent =
                `✕ Not quite. ${feedback}`;

            quizFeedback.style.color =
                "#FCA5A5";


            button.style.background =
                "rgba(220, 38, 38, 0.3)";

        }


        /* Move to next question */

        setTimeout(() => {

            if (
                currentQuestion <
                quizQuestions.length - 1
            ) {

                currentQuestion++;

                loadQuestion();

            } else {

                quizFeedback.textContent +=
                    " 🎉 Challenge completed!";

            }

        }, 3000);

    });

});


/* =========================================
   INITIALIZE
========================================= */

loadQuestion()