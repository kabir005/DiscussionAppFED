const questionForm = document.getElementById('questionForm');
const questionList = document.getElementById('questionList');
const questionFormBox = document.getElementById('questionFormBox');
const questionDisplayBox = document.getElementById('questionDisplayBox');
const showTitle = document.getElementById('showTitle');
const showQuestion = document.getElementById('showQuestion');
const responseList = document.getElementById('responseList');
const responseForm = document.getElementById('responseForm');
const resolveBtn = document.getElementById('resolveBtn');

let currentQuestionDiv = null;

function showQuestionForm() {
  document.getElementById("questionFormBox").style.display = "block";
  document.getElementById("questionDisplayBox").style.display = "none";
}


questionForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const question = document.getElementById('question').value;

  const questionDiv = document.createElement('div');
  questionDiv.className = 'question-item';
  questionDiv.textContent = title;
  questionDiv.addEventListener('click', function() {
    showTitle.textContent = title;
    showQuestion.textContent = question;
    questionFormBox.style.display = 'none';
    questionDisplayBox.style.display = 'block';
    responseList.innerHTML = '';
    currentQuestionDiv = questionDiv;
  });

  questionList.appendChild(questionDiv);

  questionForm.reset();
});

responseForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const comment = document.getElementById('comment').value;

  const responseDiv = document.createElement('div');
  responseDiv.innerHTML = `<strong>${name}</strong>: ${comment}`;
  responseList.appendChild(responseDiv);

  responseForm.reset();
});

resolveBtn.addEventListener('click', function() {
  if (currentQuestionDiv) {
    currentQuestionDiv.remove();
    currentQuestionDiv = null;
  }
  questionDisplayBox.style.display = 'none';
  questionFormBox.style.display = 'block';
});
