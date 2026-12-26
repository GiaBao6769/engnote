import { marked } from "../node_modules/marked/lib/marked.esm.js";

import katex from "../node_modules/katex/dist/katex.mjs";
import markedKatex from "../node_modules/marked-katex-extension/lib/index.esm.js";


import { getJson, getComponent, params} from "./main.js"
import {putEntry, getEntry, deleteEntry} from "./db.js"

const title = document.getElementById("TITLE");
const dates = document.getElementById("DATES");
const uploadDate = document.getElementById("UPLOAD-DATE");
const updateDate = document.getElementById("UPDATE-DATE");
const contentSection = document.getElementById("CONTENT");
const authors = document.getElementById("AUTHORS");
const desc = document.getElementById("DESC");
const loadingSection = document.getElementById("LOADING-SECTION");

// JSON
const indirectPathJson = await getJson("./indirect_path.json");
//


const quizParse = "q1"
// q1-{quizBlockId}-{questionId}

// get the URL path of the md file
let mdPath = "articles/";

if (params.get("p")){
    mdPath += params.get("p");
}
else{
    const indirectPath = params.get("ip");

    mdPath += indirectPathJson[indirectPath];
}

// intialize latex parser for marked
marked.use(markedKatex({
    throwOnError: false
}));

// intialize renderer for md
const renderer = new marked.Renderer();
renderer.listitem = function (token) {
    let content = "";
    let inlineTokens = [];

    const flushInline = () => {
        if (inlineTokens.length) {
            content += `<p>${this.parser.parseInline(inlineTokens)}</p>\n`;
            inlineTokens = [];
        }
    };

    for (const child of token.tokens) {
        if (child.type === "text") {
            inlineTokens.push(child);
        } else {
            flushInline();
            content += this.parser.parse([child]);
        }
    }

    flushInline();

    return `<li>${content}</li>\n`;
};

renderer.image = function ({href, title, text}) {
    const imagePath = `${mdPath}/../${href}`
    return `<img src="${imagePath}" alt="${text}" ${
        title ? `title="${title}"` : ""
    }>`;
};

const [metadata, content] = await processMd(mdPath)

// Parse the md to the page
await renderArticle(metadata, content)
    .then(() => {
        renderArticleSummary();
        loadingSection.classList.add("hidden");

    })
    .catch(error => {
        console.error(error);
        loadingSection.textContent = "Không thể truy xuất bài viết.";
    });



// rename to a better name
async function processMd(mdPath){
    const res = await fetch(mdPath);
    if (!res.ok){
        throw new Error(
            `Failed to load article: ${res.status}`         
        );
    }
    const md = await res.text();

    const match = md.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);

    if (!match) {
        console.error("Metadata not found");
        return [{}, md];
    }

    const metadataText = match[1];
    const content = md.slice(match[0].length);

    const metadata = {};

    for (const line of metadataText.split(/\r?\n/)) {
        const colon = line.indexOf(":");
        if (colon === -1) continue;

        const key = line.slice(0, colon).trim();
        const value = line.slice(colon + 1).trim();

        metadata[key] = value.replace(/^["']|["']$/g, "").replace(/\\n/g, "\n");
    }

    // console.log(metadata);

    return [metadata, content];
}


async function renderArticle(metadata, content){

    // console.log(metadata);
    document.title = metadata["title"] ?? "N/A";
    title.innerText = metadata["title"] ?? "N/A";

    if (metadata["type"] != "test"){
        uploadDate.innerText = metadata["upload-date"] ?? "N/A";
        updateDate.innerText = metadata["update-date"] ?? "N/A";
        dates.classList.remove("hidden");
    }


    // if (metadata["description"]){
    //     desc.innerText = metadata["description"];
    //     desc.classList.remove("hidden");
    // }


    const authorsText = metadata["authors"] ?? "N/A";

    for (const author of authorsText.split(",")){
        const li = document.createElement("li");
        li.innerHTML = marked.parseInline(author.trim());
        authors.appendChild(li);
    }

    const html = await marked.parse(content, {renderer });
    contentSection.innerHTML = html;
}

function renderArticleSummary(){
    const contentSummary = document.getElementById("CUSTOM-CONTENT-SUMMARY") || document.getElementById("CONTENT-SUMMARY");

    const headings = contentSection.querySelectorAll(":scope > h1, h2, h3");

    if (!headings || headings.length === 0) return;

    let headingId = 0;

    headings.forEach(heading => {
        const sumHeading = heading.cloneNode(true);
        sumHeading.innerText = "";
        
        const a = document.createElement("a");
        a.innerHTML = heading.innerHTML;

        heading.id = `heading_${headingId}`;
        heading.classList.add("scroll-margin"); // [note]
        a.href = `#heading_${headingId}`;
        headingId += 1;
        
        sumHeading.appendChild(a);
        contentSummary.appendChild(sumHeading);
    });

    contentSummary.classList.remove("hidden");
}













////////// MULTIPLE CHOICE QUIZZES //////////

function getMCDBQuizId(quizId){
    const articleId = params.get("ip") || metadata["id"]; //switch place
    return `${articleId}_${quizId}`;
}

function getFillDBQuizId(quizId){
    const articleId = params.get("ip") || metadata["id"];
    return `${articleId}_${quizId}`;
}


function saveMultipleChoices(quizId, answers) {
    // putMC(answers);
    // console.log(quizId, answers);

    // console.log("saving", answers);
    putEntry("multiple-choice",
            {
                'quiz_id': getMCDBQuizId(quizId),
                'answers': answers
            });
}



async function loadSavedMultipleChoices(quiz){
    
    const quizId = quiz.dataset.quizId;
    const data = await getEntry("multiple-choice", getMCDBQuizId(quizId));

    if (!data) return false;

    const userAnswers = data.answers;

    // console.log("MC", userAnswers);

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


    quiz.querySelectorAll(".quiz-option")
        .forEach(label => {
            label.classList.remove("correctOption", "incorrectOption");
            const input = label.querySelector("input");
            input.checked = false;
        });

    const quizId = quiz.dataset.quizId;
    deleteEntry("multiple-choice", getMCDBQuizId(quizId));
}

async function renderMultipleChoice() {
    const quizzes = contentSection.querySelectorAll("quiz");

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
            const questionText = question.querySelector("p").innerHTML.trim();

            const options = question.querySelectorAll("ul > li");
            const fieldset = document.createElement("fieldset");
    
            fieldset.dataset.quizId = `${quizParse}-${questionId}`;

            const quizStatement = document.createElement("div");
            quizStatement.innerHTML = `${questionText}`;
            quizStatement.classList.add("quiz-statement");


            fieldset.append(quizStatement);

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
                optionLetter.textContent = `${letter}`;
                optionLetter.classList.add("optionLetter");

                const optionContent = document.createElement("span");
                optionContent.innerHTML = marked.parseInline(optionText);

                label.append(input, optionLetter, optionContent);
                fieldset.append(label);
            });

            question.replaceWith(fieldset);
        });

        const ols = quiz.querySelectorAll("ol");
        ols.forEach(ol => {
            const div = document.createElement("div");
            div.replaceChildren(...ol.childNodes);
            ol.replaceWith(div);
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

function saveFillQuiz(quizId, userAnswers){
    putEntry("fill-in",
            {
                'quiz_id': getFillDBQuizId(quizId),
                'answers': userAnswers
            });
}

async function loadFillQuizzes(questions, quizBlockId){
    const data = await getEntry("fill-in",getFillDBQuizId(quizBlockId));

    if (!data) return false;

    const userAnswers = data.answers;

    if (!userAnswers) return false;

    const answers = userAnswers.split(";;");

    questions.forEach((question, questionId) => {

        const input = question.querySelector(".fill-in-box");

        input.value = answers[questionId];
    });

    return true;
}   

function resetFillQuizzes(questions, quizId){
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

    deleteEntry("fill-in", getFillDBQuizId(quizId));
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
            fixBox.textContent = `(${answers[questionId]})`;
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

function renderFillQuizzes(){
    const quizBlocks = document.querySelectorAll("fill-quiz");

    quizBlocks.forEach(async (quizBlock, quizId) => {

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
            resetFillQuizzes(questions, quizId);
            submitButton.classList.remove("disabled-button");
        });

        quizBlock.appendChild(submitButton);
        quizBlock.appendChild(resetButton);

        if (await loadFillQuizzes(questions, quizId)){
            submitFillQuizzes(quizId, questions, answers, false);
        }


    });
}

function createElementWithClasses(element, classes){
    const ele = document.createElement(element);
    for (const _class of classes){
        ele.classList.add(_class);
    }
    return ele;
}


function renderTFQuizzes(){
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

renderMultipleChoice();
renderFillQuizzes();
renderTFQuizzes();


