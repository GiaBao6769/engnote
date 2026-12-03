import { getJson, getComponent, params } from "./main.js"
import { putEntry, getEntry, deleteEntry } from "./db.js"


function saveMultipleChoices(quizId, answers) {
    // putMC(answers);
    // console.log(quizId, answers);

    // console.log("saving", answers);
    const articleId = params.get("ip");
    putEntry("multiple-choice",
            {
                'quiz_id': `${articleId}_${quizId}`,
                'answers': answers
            });

}

async function loadSavedMultipleChoices(quiz){

    // console.log("loading");
    const articleId = params.get("ip");

    // console.log(`${articleId}_${quizId}`)
    const quizId = quiz.dataset.quizId;
    const data = await getEntry("multiple-choice",`${articleId}_${quizId}`);
    if (!data) return false;

    const userAnswers = data.answers;

    if (!userAnswers) return false;

    const questions = quiz.querySelectorAll("fieldset");

    questions.forEach((question, questionId) => {
        const options = question.querySelectorAll('input[type="radio"]');

        options.forEach((option, optionId) => {
            if (option.value == userAnswers[questionId]){
                option.checked = true;
            }
        });
    });

    return true;
}


function submitMultipleChoices(quiz, save=true) {

    const correctAnswers = quiz.dataset.correctAnswers;

    const questions = quiz.querySelectorAll("fieldset");

    let correctAnsCnt = 0;
    let userAnswers = "";

    questions.forEach((question, questionId) => {
        question.disabled = true;

        const options = question.querySelectorAll('input[type="radio"]');

        let thisAnswer = "_"; //need renaming

        options.forEach((input) => {
            const label = input.closest("label");

            if (input.checked){
                thisAnswer = input.value;
            }

            if (input.value == correctAnswers[questionId]) {
                label.classList.add("correctOption");
                if (input.checked){
                    correctAnsCnt += 1;
                }
            } 
            else if (input.checked){
                label.classList.add("incorrectOption");
            }
        });
        userAnswers += thisAnswer; 
    });

    if (save) saveMultipleChoices(quiz.dataset.quizId, userAnswers);
}

function resetMultipleChoices(quiz){
    quiz.querySelectorAll("fieldset")
        .forEach((fieldset) => {
            fieldset.disabled = false;
        });


    quiz.querySelectorAll(".correctOption, .incorrectOption")
        .forEach(label => {
            label.classList.remove("correctOption", "incorrectOption");
            const input = label.querySelector("input");
            input.checked = false;
        });

    const quizId = quiz.dataset.quizId;
    const articleId = params.get("ip");

    deleteEntry("multiple-choice", `${articleId}_${quizId}`);
}

export async function renderMultipleChoice() {
    const quizzes = contentSection.querySelectorAll("quiz");

    if (quizzes === null) return;

    // get each quizBlock to convert to radio buttons
    quizzes.forEach(async (quiz, quizId) => {
        // get the answers from details tags in md
        const details = quiz.querySelector("details");
        const correctAnswers = details.querySelector("p").innerHTML.replace(/[^A-D]/g, "");

        details.classList.add("hidden");

        quiz.dataset.correctAnswers = correctAnswers;
        quiz.dataset.quizId = `${quizId}`;

        const questions = quiz.querySelectorAll("ol > li");

        questions.forEach((question, questionId) => {

            const questionText = question.querySelector("p").textContent.trim();

            const options = question.querySelectorAll("ul > li");
            const fieldset = document.createElement("fieldset");
    
            fieldset.dataset.quizId = `${quizParse}-${questionId}`;

            const p = document.createElement("p");
            p.innerText = `${questionId+1}. ${questionText}`;

            fieldset.append(p);

            options.forEach((option) => {
                const text = option.textContent.trim();
                const match = text.match(/^([A-D])\.\s*(.*)$/);
                if (!match) return;

                // This can be detached to a distinct function
                const [, letter, optionText] = match;

                const input = document.createElement("input");
                input.type = "radio";
                input.name = `${quizParse}-${quizId}-${questionId}`;
                input.value = letter;
                // 
                const label = document.createElement("label");
                label.classList.add("quiz-option");

                const optionLetter = document.createElement("p");
                optionLetter.textContent = letter;
                optionLetter.classList.add("optionLetter");

                const optionContent = document.createElement("span");
                optionContent.innerHTML = marked.parseInline(optionText);

                label.append(input, optionLetter, optionContent);
                fieldset.append(label);
            });

            question.replaceWith(fieldset);

        });

        const submitButton = document.createElement("button");
        submitButton.type = "button";
        submitButton.textContent = "Nộp bài";

        const resetButton = document.createElement("button");
        resetButton.type = "button"; 
        resetButton.textContent = "Làm lại";

        submitButton.classList.add("formButton");
        resetButton.classList.add("formButton");
        
        submitButton .addEventListener("click", () => {
            submitMultipleChoices(quiz);
        });
        
        resetButton.addEventListener("click", () => {
            resetMultipleChoices(quiz);
        });
        quiz.append(submitButton, resetButton);

        if (await loadSavedMultipleChoices(quiz)){
            submitMultipleChoices(quiz, false);
        }


    });
}



//========== FILL QUiZZES ==========//

function getFillDBQuizId(quizId){
    const articleId = params.get("ip");
    return `${articleId}_${quizId}`;
}

function saveFillQuiz(quizId, userAnswers){
    console.log(userAnswers);
    putEntry("fill-in",
            {
                'quiz_id': getFillDBQuizId(quizId),
                'answers': userAnswers
            });
}

function loadFillQuizzes(questions, quizBlockId){
    const string = localStorage.getItem(`fill-quiz${quizBlockId}`);

    const userAnswers = "";

    questions.forEach((question, questionId) => {

        const input = question.querySelector(".fill-in-box");

        const answer = input.value;
        // add refine

        if (answer == answers[questionId]){
            question.classList.add("correctOption");
        }
        else if (answer === ""){
            question.classList.add("incorrectOption");
        }
        else{
            question.classList.add("incorrectOption");
            input.value = answers[questionId];
        }

        input.disabled = true;

        // input.classList.add("chosen");
    });
}   

function resetFillQuizzes(questions){
    questions.forEach((question) =>{

        const input = question.querySelector(".fill-in-box");
        input.value = "";

        const fixBox = question.querySelector(".fix-box");

        fixBox.textContent = "";

        question.classList.remove("correctOption");
        question.classList.remove("incorrectOption");
        question.classList.remove("correctOption");

        input.disabled = false;

    });
}

function submitFillQuizzes(quizId, questions, answers, save=true){

    let userAnswers = "";

    questions.forEach((question, questionId) => {

        const input = question.querySelector(".fill-in-box");
        const answer = input.value.replace(/\s+/g, ' ').trim();

        const fixBox = question.querySelector(".fix-box");

        userAnswers += answer + ';;';

        //  fix later for white space
        if (answers[questionId].split(" | ").includes(answer)){
            question.classList.add("correctOption");
        }
        else{
            question.classList.add("incorrectOption");
            fixBox.textContent = answers[questionId];
        }
        input.value = answer;
        input.disabled = true;
    });

    saveFillQuiz(quizId, userAnswers);
}

export function renderFillQuizzes(){
    const quizBlocks = document.querySelectorAll("fill-quiz");

    quizBlocks.forEach((quizBlock, quizId) => {

        // quizBlocks.dataset["QUIZ_ID"] = GLOBAL_QUIZ_ID;
        // GLOBAL_QUIZ_ID += 1;

        const questionBox = quizBlock.querySelector(".question-box");
        const questions = questionBox.querySelectorAll("ol > li");

        const details = quizBlock.querySelector("details");

        details.classList.add("hidden");

        const ps = details.querySelector("ol").querySelectorAll("p");

        const answers = []

        ps.forEach(p => {
            answers.push(p.innerHTML);
        });
        
        questions.forEach((question, questionId) => {

            // console.log(question);

            const input = document.createElement("input");
            input.type = "text";
            input.autocapitalize = "none";
            input.name = `quiz-${quizId}-question${questionId}`;
            input.classList.add("fill-in-box");

            const fixBox = document.createElement("span");
            fixBox.classList.add("fix-box");

            const span = question.querySelector("span");

            span.classList.add("fill-space");

            span.replaceChildren(input, fixBox);

        });
        
        const submitButton = document.createElement("button");
        const resetButton = document.createElement("button");

        submitButton.classList.add("formButton");
        submitButton.innerText = "Nộp bài"

        resetButton.classList.add("formButton");
        resetButton.innerText = "Làm bài"
        
        submitButton.addEventListener("click", () => {
            // console.log("submitted fill quizzes");

            if (submitButton.classList.contains("disabled-button")) return;

            submitFillQuizzes(quizId, questions, answers);

            submitButton.classList.add("disabled-button");
        });

        resetButton.addEventListener("click", () => {
            // console.log("reset");
            resetFillQuizzes(questions);
            submitButton.classList.remove("disabled-button");
        });

        quizBlock.appendChild(submitButton);
        quizBlock.appendChild(resetButton);


    });
}

function createElementWithClasses(element, classes){
    const ele = document.createElement(element);
    for (const _class of classes){
        ele.classList.add(_class);
    }
    return ele;
}


export function renderTFQuizzes(){
    const quizBlocks = document.querySelectorAll("tf-quiz");

    quizBlocks.forEach((quizBlock, quizBlockId) => {

        const ols = quizBlock.querySelector("ol");

        const statements = ols.querySelectorAll(":scope > li")

        // console.log(statements);

        const table = document.createElement("div");
        
        statements.forEach((statement, statementId) => {
            // console.log(statement);

            const statementDiv = document.createElement("div");
            statementDiv.classList.add("statement");
            const p = document.createElement("p");

            p.innerText = statement.querySelector("p").innerText;
            
            const tfDiv = document.createElement("div");
            tfDiv.classList.add("tf-div");

            const tinput = document.createElement("input");
            tinput.type="radio";
            tinput.name = `${quizBlockId}-${statementId}`;
            tinput.value = "true";

            const finput = document.createElement("input");
            finput.type="radio";
            finput.name = `${quizBlockId}-${statementId}`;
            finput.value = "false";
            
            tfDiv.appendChild(tinput);
            tfDiv.appendChild(finput);
            
            statementDiv.appendChild(p);
            statementDiv.appendChild(tfDiv);
            
            table.append(statementDiv);
        });

        quizBlock.appendChild(table);

    });
}