const btn1 = document.getElementById("option1");
const btn2 = document.getElementById("option2");
const btn3 = document.getElementById("option3");
const btn4 = document.getElementById("option4");
const question = document.querySelector(".Frage");
const answer = document.querySelector(".answer");
const nextBtn = document.getElementById("nextBtn");

let questionsnote = [];
let indexQuestion = 0;
const Questions = {
    question1: {
        question: "Was ist die Hauptstadt von Frankreich?",
        options: ["Berlin", "Madrid", "Paris", "Rom"],
        answer: 2
    },
    question2: {
        question: "Was ist die Hauptstadt von Deutschland?",
        options: ["Berlin", "Madrid", "Paris", "Rom"],
        answer: 0,
    },
    question3: {
        question: "Was ist die Hauptstadt von Spanien?",
        options: ["Berlin", "Madrid", "Paris", "Rom"],
        answer: 1,
    },
    question4: {
        question: "Was ist die Hauptstadt von Italien?",
        options: ["Berlin", "Madrid", "Paris", "Rom"],
        answer: 3,
    }
};

function DisplayQuestion() {
    const allQuestions = Object.values(Questions);
    const currentQuestion = allQuestions[indexQuestion];

    question.textContent = currentQuestion.question;

    const Buttons = [btn1, btn2, btn3, btn4];

    Buttons.forEach((btn, i) => {
        btn.textContent = currentQuestion.options[i];

        // Alte Listener entfernen (wichtig!)
        btn.replaceWith(btn.cloneNode(true));
        Buttons[i] = document.getElementById(btn.id);

        Buttons[i].addEventListener("click", () => {
            if (i === currentQuestion.answer) {
                answer.textContent = "Richtig!";
                answer.style.background = "#2ecc71";
                answer.style.display = "block";

                questionsnote.push(1);
                
            } else {
                answer.textContent = "Falsch!";
                answer.style.background = "red";
                answer.style.background = "block"
                questionsnote.push(0);
            }
        });
    });
}
function nextQuestion(){
    const allQuestions = Object.values(Questions);
    const lenghtQuestions = allQuestions.length - 1;
    nextBtn.addEventListener("click",() => {
        if(indexQuestion < lenghtQuestions){
            indexQuestion++;
            DisplayQuestion();
        }else{
            indexQuestion = 0;
            DisplayQuestion();
        }
    });
}
nextQuestion();
DisplayQuestion();
