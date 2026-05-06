const sentence = "JavaScript is fun and easy to learn";

let startTime, endTime;

const sentenceEl = document.getElementById("sentence");
const input = document.getElementById("input");
const result = document.getElementById("result");

sentenceEl.innerHTML = sentence
    .split("")
    .map(char => `<span>${char}</span>`)
    .join("");

input.addEventListener("focus", function() {
    startTime = new Date().getTime();
});

input.addEventListener("input", function() {

    const enteredText = input.value.split("");
    const spans = sentenceEl.querySelectorAll("span");

    let completed = true;

    spans.forEach((span, index) => {

        const char = enteredText[index];

        if (char == null) {
            span.classList.remove("correct", "wrong");
            completed = false;

        } else if (char === span.innerText) {
            span.classList.add("correct");
            span.classList.remove("wrong");

        } else {
            span.classList.add("wrong");
            span.classList.remove("correct");
            completed = false;
        }
    });

    if (completed && input.value === sentence) {

        endTime = new Date().getTime();

        let timeTaken = (endTime - startTime) / 1000;

        let words = sentence.split(" ").length;

        let speed = Math.round((words / timeTaken) * 60);

        result.innerText =
            "Typing Speed: " + speed + " WPM";
    }
});