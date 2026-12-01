let optionA = document.getElementById("optionA");
let optionB = document.getElementById("optionB");
let result = document.getElementById("result")

optionA.addEventListener("click", function(){
    result.innerHTML = "You selected Option A!"
});

optionB.addEventListener("click", function(){
    result.innerHTML = "You selected Option B!"
});