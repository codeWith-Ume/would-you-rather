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
        optionA: "Walk at night",
        optionB: "sleep in day",
    },
    {   optionA: "To have a better tech skill",
        optionB: "To have a good communication skill"
    },
    {
        optionA: "Travel to the past in your school",
        optionB: "Travel to the future"
    }
];  
