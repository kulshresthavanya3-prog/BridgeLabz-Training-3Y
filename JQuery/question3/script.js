
// 1. Select all questions
let questions = document.querySelectorAll(".question");

// 2. Click question to toggle answer
questions.forEach(function(question) {

    question.addEventListener("click", function() {

        let answer = question.nextElementSibling;

        if (answer.style.display === "block") {
            answer.style.display = "none";
        }
        else {
            answer.style.display = "block";
        }

    });

    // 3. Double click to collapse all answers
    question.addEventListener("dblclick", function() {

        let answers = document.querySelectorAll(".answer");

        answers.forEach(function(answer) {
            answer.style.display = "none";
        });

    });

});

// 4. Focus on input to highlight parent question
let inputs = document.querySelectorAll("input");

inputs.forEach(function(input) {

    input.addEventListener("focus", function() {

        let parent = input.closest(".faq-item");
        parent.querySelector(".question").classList.add("highlight");

    });

    // 5. Blur from input to reset background
    input.addEventListener("blur", function() {

        let parent = input.closest(".faq-item");
        parent.querySelector(".question").classList.remove("highlight");

    });

});
