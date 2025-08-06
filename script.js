//selecting dom elements 
const startButton = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const endScreen = document.getElementById('end-screen');
const questionText = document.getElementById('question-text');
const currentQuestionSpan = document.getElementById('current-question');
const currentScore = document.getElementById('current-score');

const answerContainer = document.getElementById('answer-container');
const progressBar = document.getElementById('progress');
const totalCorrectAnswersSpan = document.getElementById('total-correct-answers');
const totalQuestionSpan = document.getElementById('total-questions');
const resultMessage = document.getElementById('result-message');
const restartButton = document.getElementById('restart-btn');


const quizData = [
  {
    question: "What is the capital of France?",
    answers: [
      { answer: "Berlin", correct: false },
      { answer: "Madrid", correct: false },
      { answer: "Paris", correct: true },
      { answer: "Rome", correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { answer: "Earth", correct: false },
      { answer: "Mars", correct: true },
      { answer: "Jupiter", correct: false },
      { answer: "Venus", correct: false }
    ]
  },
  {
    question: "Which language is used to style web pages?",
    answers: [
      { answer: "HTML", correct: false },
      { answer: "CSS", correct: true },
      { answer: "JavaScript", correct: false },
      { answer: "Python", correct: false }
    ]
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    answers: [
      { answer: "Charles Dickens", correct: false },
      { answer: "William Shakespeare", correct: true },
      { answer: "Mark Twain", correct: false },
      { answer: "Jane Austen", correct: false }
    ]
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { answer: "Atlantic Ocean", correct: false },
      { answer: "Indian Ocean", correct: false },
      { answer: "Pacific Ocean", correct: true },
      { answer: "Arctic Ocean", correct: false }
    ]
  }
];



//quiz state vars
let score = 0;
let currentQuestIndex = 0;
let totalQuestions = quizData.length;
let answerdisabled = false;
let progress = 0
let percentage = 0;




const startQuiz = () => {
   //resetting all the state vars
    score = 0;
    currentQuestIndex= 0;
    progress = 0
    

    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    loadQuestion();
}

startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);


function loadQuestion(){
   answerdisabled = false;
   questionText.textContent=quizData[currentQuestIndex].question;
   answerContainer.innerHTML = "";
   currentQuestionSpan.textContent=currentQuestIndex+1;
   currentScore.textContent = score;
   
   //apending answerbtn to the container

   quizData[currentQuestIndex].answers.forEach(answer => {
     
     const answerBtn = document.createElement('button');
     answerBtn.textContent = answer.answer;
     answerBtn.dataset.iscorrect = answer.correct;
     answerBtn.classList.add('answer-btn');
     answerBtn.addEventListener('click', selectAnswer)
     answerContainer.appendChild(answerBtn);
   });
   
   
}

function selectAnswer(event){
  if(answerdisabled)return;

  answerdisabled = true;
  const selectedBtn = event.target;


  Array.from(answerContainer.children).forEach((button, index)=>{
   if(button.dataset.iscorrect === 'true'){
      button.classList.add('correct');
   }else if(button === selectedBtn){
    button.classList.add('incorrect');
   }
   
  });

  if(selectedBtn.dataset.iscorrect === 'true'){
    score++;
    currentScore.textContent = score;
    percentage = (score/totalQuestions)*100;
  }

   progress = ((currentQuestIndex+1)/totalQuestions)*100;    
    console.log(progress + '%');
    progressBar.style.width = progress+'%';


setTimeout(() => {
  currentQuestIndex++;
  if(currentQuestIndex<quizData.length){
    loadQuestion()
  }else{
    loadResultScreen();
  }
}, 1000);
  

}


function loadResultScreen(){
  quizScreen.classList.remove('active');
  endScreen.classList.add('active');

  totalCorrectAnswersSpan.textContent = score;
  totalQuestionSpan.textContent = totalQuestions;

 if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz(){
  endScreen.classList.remove('active');
  startScreen.classList.add('active')
}