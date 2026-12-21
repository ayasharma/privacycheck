let button = document.querySelector("#calculate");
let result = document.querySelector("#score");

function calculateScore() {

    let answers = document.querySelectorAll("input:checked");
    let score = 0;

    if (answers.length < 10) {
        result.textContent = "Please answer all 10 questions!";
        return;
    }

    for (let i = 0; i < answers.length; i++) {
        score = score + Number(answers[i].value);
    }

    if (score >= 80) {
        result.textContent = score + "/100 - Great privacy habits! Check out the resources page to brush up on ways to stay safe online. :)";
    }
    else if (score >= 50) {
        result.textContent = score + "/100 - Some room for improvement. Be sure to check out our resources page to learn how to keep yourself safe online!";
    }
    else {
        result.textContent = score + "/100 - Review our resources to improve your privacy habits!";
    }
}

button.addEventListener("click", calculateScore);