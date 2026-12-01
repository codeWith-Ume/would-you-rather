let optionA = document.getElementById("optionA");
let optionB = document.getElementById("optionB");
let result = document.getElementById("result")
let nextQuestion = document.getElementById("nextQuestion")

optionA.addEventListener("click", function(){
    result.innerHTML = "You selected Option A!"
});

optionB.addEventListener("click", function(){
    result.innerHTML = "You selected Option B!"
});

let questions = [
    {
        optionA: "abc",
        optionB: "cde",
    },
    {   optionA: "To have a better tech skill",
        optionB: "To have a good communication skill"
    },
    {
        optionA: "Travel to the past in your school",
        optionB: "Travel to the future"
    },
    {
        optionA: "Help others to win a competition",
        optionB: "Win same competetion for your own"
    },
    {
        optionA: "Always know the truth but never be able to share it with anyone",
        optionB: "Never know the truth but have everyone truly understand you"
    },
    {
        optionA: "Have a one-hour conversation with your best childhood self",
        optionB: "Have a one-hour conversation with your self at 80"
    },
    {
        optionA: "Master a new skill instantly but forget one cherished memory",
        optionB: "Learn nothing new and keep everything exactly as it is"
    },
    {
        optionA: "Always do work you love but earn very little",
        optionB: "Do work that pays well but bores you"
    },
    {
        optionA: "Watch your closest people live a day in a life that isn't yours",
        optionB: "Never see even one year of their lives"
    },
    {
        optionA: "Solve a major world problem in your lifetime but never get credit for it",
        optionB: "Become famous while the problem remains unsolved"
    },
    {
        optionA: "Get a second chance at every mistake but remember each one vividly",
        optionB: "Forget your mistakes but also lose the lessons they taught you"
    },
    {
        optionA: "Have vast knowledge but find some things hard to understand",
        optionB: "Have limited knowledge but grasp everything simply"
    },
    {
        optionA: "Know your life's purpose from the start but face a hard path",
        optionB: "Have an easy path with no idea where it leads"
    },
    {
        optionA: "Never feel something new again (like new love, new grief, or new passion)",
        optionB: "Feel everything so intensely that it exhausts you"
    }
];  

let currentQuestion = 0;
function showQuestion() {

    optionA.innerText = questions[currentQuestion].optionA;
    optionB.innerText = questions[currentQuestion].optionB;

    result.innerText = "";

    previousQuestion.disabled = currentQuestion === 0;
    nextQuestion.disabled = currentQuestion === questions.length - 1;

}

showQuestion();
nextQuestion.addEventListener("click", function() {

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        result.innerText = "You have completed your questions!";
    }

});

previousQuestion.addEventListener("click", function() {

    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }

});

