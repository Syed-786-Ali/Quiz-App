const question =[
    {
    Question : "Who is the founder of pakistan?",
    answer : [
        {
            text: "Allama Iqbal ",correct:false
        },
        {text: "Quaid -e- Azam", correct:true},
           {text: "Mehtaab Khan", correct:false},
              {text: "Shafqat Ali", correct:false}
        ]
},
   {
    Question : "What is the national flower of pakistan?",
    answer : [
        {
            text: "jasmien ",correct:true
        },
        {text: "chameli", correct:false
        },
           {text: "Qulaab", correct:false},
              {text: "Black rose", correct:false}
              
        ]
}
   
]



const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextbutton = document.getElementById("next");

let currentquestionIndex = 0;
let score = 0;
function startQuiz (){
    currentquestionIndex = 0;
    score = 0;
    nextbutton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    let currenQuestion = Question[currentquestionIndex];
    let Question = currentquestionIndex+1;
    questionElement.innerHTML= QuestionNo = ". " + currenQuestion.question;
     currenQuestion.answer.forEach(answers)
}


startQuiz ();