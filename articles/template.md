---
title: "Template"
description: ""
authors: "***Real*** Gia Bao, Wyfar"
upload-date: "12/10/2026"
update-date: "17/10/2026"
type: ""
id: ""
thumbnail: ""
---

<!-- 

#![ id = onboarding-form ]
#![ post-url = /api/onboard ]

position* = ChoiceInput(
  | question = What's your position?
  | choices = Product Manager, Software Engineer, Founder, Other
)

::: [{$ position $}]
{% if position == "Other" %}
positionOther* = TextInput(
  | question = Other
  | labelStyle = classic
)
{% endif %}
:::

--- |> 50%

referralSource* = ChoiceInput(
  | question = How did you hear about us?
  | choices = Twitter, LinkedIn, Friend, Other
)
```

---

### Popular Markdown Form Builders
* **[Forms.md](https://forms.md/)**: A developer-first, open-source Typeform alternative that turns Markdown-like text into multi-step, themeable interactive web forms.
* **[Formdown](https://formdown.dev/)**: Transforms Markdown documents into interactive web forms with `@field` syntax and real-time data binding.
* **[Markform](https://github.com/jlevy/markform)**: A structured text format designed for human readability, machine parsing, and AI agent tool calls.

<FollowUp>
If you'd like, let me know:
* What kind of **form** you are trying to make (e.g., survey, contact form, onboarding)
* Where you plan to **host or render** it

I can help you draft the exact syntax you need.
</FollowUp>

 -->

 # QUIZZES

 ## 1. Multiple choices

 <quiz data-quiz-version='1'>
 
 1. This is the first question
	- A. Choices 1 (correct)
	- B. Choices 2
	- C. Choices 3
	- D. Choices 4

2. This is the second question
	- A. Choices 1
	- B. Choices 2 (correct)
	- C. Choices 3
	- D. Choices 4

3. This is the third question
	- A. Choices 1
	- B. Choices 2
	- C. Choices 3 (correct)


<details>
	<summary><b>Đáp án</b></summary>
	<p>1. A 2. B 3. C</p>
</details>

</quiz>

## 2. True/False


<tf-quiz>

1. Statement 1
	- True
	- False
2. Statement 2
	- True
	- False
3. Statement 3
	- True
	- False
4. Statement 4
	- True
	- False
5. Statement 5
	- True
	- False

</tf-quiz>

## 3. Fill in the blanks

<fill-quiz>

<div class="word-box"> 

- obey the rules
- kindergarten
- enroll in
- classmate
- keep up with the lesson
- make progress
- canteen
- fail an exam

</div>

<div class="question-box">

1. Students can <span>_______</span> in English by practising regularly.

2. All students must <span>_______</span> of their school.

3. My younger brother will <span>_______</span> kindergarten next year.

4. If you don't study hard, you may <span>_______</span>.

5. We usually have lunch at the school <span>_______</span>.

6. She studies hard every day to <span>_______</span>.

7. My <span>_______</span> often helps me with difficult exercises.

8. Children usually start attending <span>_______</span> at the age of three or four.

</div>

<details>

<summary><b>Đáp án</b></summary>

1. make progress
2. obey the rules
3. enroll in
4. fail an exam
5. canteen
6. keep up with the lesson
7. classmate
8. kindergarten

</details>



</fill-quiz>
