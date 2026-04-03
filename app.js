var questions = [
  {
    question: "Q1: What is const used for?",
    opt1: "Fix value",
    opt2: "Global variable",
    opt3: "Only numbers",
    opt4: "Without value",
    answer: "Fix value",
  },
  {
    question: "Q2: Which method adds at end?",
    opt1: "pop()",
    opt2: "push()",
    opt3: "shift()",
    opt4: "unshift()",
    answer: "push()",
  },
  {
    question: "Q3: === means?",
    opt1: "Same",
    opt2: "Value + type",
    opt3: "Only type",
    opt4: "Only number",
    answer: "Value + type",
  },
];

var index = 0;
var score = 0;

// LOGIN FUNCTION
function login(){
    var email = document.getElementById("email").value;
    var pass = document.getElementById("password").value;

    if(email !== "" && pass !== ""){
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("quizSection").style.display = "block";
        renderQuiz();
    }
    // alert hata diya ❌
}

// RENDER QUIZ
function renderQuiz(){
    var quizContainer = document.getElementById("quizContainer");
    var option = document.getElementsByName("option");

    // previous answer check
    if(index > 0){
        for(var i=0; i<option.length; i++){
            if(option[i].checked){
                if(option[i].value == questions[index-1].answer){
                    score++;
                }
            }
        }
    }

    // quiz end
    


    if(index >= questions.length){
    var percentage = (score / questions.length) * 100;

    quizContainer.innerHTML = `
        <h2 class="text-center">Your Score: ${score}/${questions.length}</h2>
        <h3 class="text-center">Percentage: ${Math.round(percentage)}%</h3>
    `;
    return;
}

    // check last question
    var isLast = index === questions.length - 1;

    quizContainer.innerHTML = `
        <p class="question fw-bold">${questions[index].question}</p>

        <label><input type="radio" name="option" value="${questions[index].opt1}"> ${questions[index].opt1}</label>
        <label><input type="radio" name="option" value="${questions[index].opt2}"> ${questions[index].opt2}</label>
        <label><input type="radio" name="option" value="${questions[index].opt3}"> ${questions[index].opt3}</label>
        <label><input type="radio" name="option" value="${questions[index].opt4}"> ${questions[index].opt4}</label>

        <div class="d-flex justify-content-between mt-3">
            <button class="btn btn-secondary" onclick="prevQuestion()">Previous</button>
            <button class="btn btn-${isLast ? 'success' : 'primary'}" onclick="renderQuiz()">
                ${isLast ? 'Submit' : 'Next'}
            </button>
        </div>
    `;

    index++;
}

// PREVIOUS BUTTON
function prevQuestion(){
    if(index > 1){
        index -= 2;
        renderQuiz();
    }
}