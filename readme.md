# ABSTRACT 

## ABOUT THIS REPOSITORY

## SCRIPTS

### HTML

### CSS Stylesheets

### Javascript

### Database

IndexedDB

### Json

- articles.json
- indirect_path.json

## Naming convention

## URL Parameters

### Article

- p - regular path
- ip - indirect path

### Permissions

c - category: in _articles_ and _all_article_

p: article being rendered in _article.html_

per - permission: permissions in _article.html_
    - per=r: users can't access the main page, used for people who don't understand how a website works and you don't want them to find out about other things in your page.

    - per=private: no one can read [ ]

    - per=r: read but unable to access [x]

### Pathname

### Articles

Articles are written in markdown are stored in _articles_ folder (path: /articles). Markdown files are parsed with the library _marked_.

For the time being, there is no multi-language article.

Standard path name for articles:

Single language article: __{file_name}.md__

Multi-language article: **{file_name}.{language}.md**

Language abbreviation convention:

- English: en
- Vietnamese: vn

For example:

- single language article: *present_simple.md*
- multi-language article: *present_simple.en.md*, *present_simple.vn.md*


# Elements in an article

## Metadata

**Metadata** includes these datas:

- **title**
- **description** (optional)
- **upload-date** (optional)
- **update-date** (optional)
- **thumbnail** (optional): path from root 
- __tags__ (optional): tags of the articles

## Content

### Quiz

There are currently 3 types of quizzes:

- Mutiple choices
    - Accept only one choice for each question in the quiz.
    - Each choice is attached to a letter, preferably _A, B, C, D_.

- Fill-in quizzes
    - 
    - Accept alternative answers for a question in the quiz, wrritten in _"A | B"_

- True / False
    - _If you want to create types of problems involve true, false and not given options, use multiple choices format._

<!-- - Short answers -->

The answers for each quiz is wrrriten in `details` tags at the end of the `quiz` (check `template.md` for formatting).

Every quiz should contain:

- `data-quiz-id: {quiz_id}`: the id of the quiz, if a new quiz is added, increase the id
- `data-version: {current_version}` to indicate the version of the quiz, if the quiz is updated or changed, increment the version of the quiz.


<!--  -->

### IndexedDB for quizzes

Each type of quiz has a separate index in the database.

`keyPath: {quizId}`

#### Multiple choice quizzes

Store name: "multiple-choice"

Answers in each quiz are concreted together to "AB_CD", '_' represents unchosen question.

#### Fill-in quizzes

Store name: "fill-in"

Fill-in answers in each quiz are concreted with ';'

# III. HOW TO CONTRIBUTE 

This repository is completely open-source, you can clone it and use for your own project. If you want to contribute to this, please first contact me via the email address: _hgiabao6729@gmail.com_

