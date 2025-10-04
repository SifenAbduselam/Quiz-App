const questions = [ {

    question: "why is sifen so lovely?",
    answers: [
        {text: "beautiful", correct: false},
        {text: "All", correct: true},
        {text: "clever", correct: false},
        {text: "kind", correct: false},
  ]
} , {
    question:"why sifen is so successful?",

    answers: [
        {text:"consistent", correct: false},
        {text:"All", correct: true},
        {text:"never give up", correct: false},
        {text:"genius", correct: false},
    ]
}

]

// we are grabbing elements in the html

const questionElement = document.getElementById("question")
const answerButtons = document.getElementById("answer-buttons")
const nextButton = document.getElementById("next-btn")

// now we are creating to var to store the question index and the score 

let currentQuestionIndex ;
let score;

function startQuiz() {
    currentQuestionIndex = 0
    score = 0
    
    nextButton.innerHTML = "NEXT"

    showQuestion()
}

function showQuestion() {

    resetState()
    const currentQuestion = questions[currentQuestionIndex]
    const  questionNumber = currentQuestionIndex + 1

    questionElement.innerHTML = questionNumber + ":" + currentQuestion.question


    // currentQuestion.answers.forEach( answer => {
    //     const button = document.createElement("button")
    //     button.innerHTML = answer.text
    //     button.classList.add("btn")
    //     answerButtons.appendChild(button)

    //     if(answer.correct){
    //         button.dataset.correct = answer.correct
    //     }
    //     button.addEventListener("click", selectAnswer)

     

    // })


    
}

// 25:05



// i stiill dont understand this 

function resetState() {
      nextButton.style.display = "none"
      while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild)
      }
}


// This oart is to check if the selected answer is correct or not 

// function selectAnswer(e) {
//     const selectedBtn = e.target 
//     // the exact button the user clicked 
//     const isCorrect = selectedBtn.dataset.correct === true

//     if(isCorrect){
//         selectedBtn.classList.add("correct")

//     } else {
//         selectedBtn.classList.add("incorrect")
//     }
    
//     }

startQuiz()

