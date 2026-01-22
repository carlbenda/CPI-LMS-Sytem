// ================================================================
// CUMILLA POLYTECHNIC INSTITUTE - EXAM INTERFACE
// MCQ exam participation logic with timer and navigation
// ================================================================

'use strict';

const ExamInterface = {
    examData: null,
    answers: {},
    timeRemaining: 0,
    timerInterval: null,
    isSubmitting: false
};

// ============================================================
// INITIALIZE EXAM
// ============================================================
function initializeExam(examData) {
    ExamInterface.examData = examData;
    ExamInterface.timeRemaining = examData.duration * 60; // Convert minutes to seconds
    ExamInterface.answers = {};

    renderQuestions();
    renderQuestionNavigation();
    startTimer();
    preventPageRefresh();
    enterFullScreen();
}

// ============================================================
// TIMER FUNCTIONALITY
// ============================================================
function startTimer() {
    updateTimerDisplay();

    ExamInterface.timerInterval = setInterval(function () {
        ExamInterface.timeRemaining--;
        updateTimerDisplay();

        // Warning at 5 minutes
        if (ExamInterface.timeRemaining === 300) {
            showToast('5 minutes remaining!', 'warning');
            document.querySelector('.exam-timer').classList.add('timer-warning');
        }

        // Critical warning at 1 minute
        if (ExamInterface.timeRemaining === 60) {
            showToast('1 minute remaining!', 'error');
            document.querySelector('.exam-timer').classList.add('timer-critical');
        }

        // Auto submit when time is up
        if (ExamInterface.timeRemaining <= 0) {
            clearInterval(ExamInterface.timerInterval);
            autoSubmitExam();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const hours = Math.floor(ExamInterface.timeRemaining / 3600);
    const minutes = Math.floor((ExamInterface.timeRemaining % 3600) / 60);
    const seconds = ExamInterface.timeRemaining % 60;

    const display = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    const timerElement = document.querySelector('.exam-timer-display');
    if (timerElement) {
        timerElement.textContent = display;
    }
}

// ============================================================
// QUESTION RENDERING
// ============================================================
function renderQuestions() {
    const container = document.querySelector('.exam-questions-container');
    if (!container) return;

    container.innerHTML = '';

    ExamInterface.examData.questions.forEach(function (question, index) {
        const questionElement = createQuestionElement(question, index);
        container.appendChild(questionElement);
    });

    // Show first question
    showQuestion(0);
}

function createQuestionElement(question, index) {
    const div = document.createElement('div');
    div.className = 'exam-question';
    div.setAttribute('data-question-id', index);

    let optionsHTML = '';
    question.options.forEach(function (option, optIndex) {
        optionsHTML += `
      <label class="exam-option">
        <input 
          type="radio" 
          name="question_${index}" 
          value="${optIndex}"
          onchange="saveAnswer(${index}, ${optIndex})"
        >
        <span class="option-label">${String.fromCharCode(65 + optIndex)}</span>
        <span class="option-text">${option}</span>
      </label>
    `;
    });

    div.innerHTML = `
    <div class="question-header">
      <span class="question-number">Question ${index + 1} of ${ExamInterface.examData.questions.length}</span>
      <span class="question-marks">${question.marks} mark(s)</span>
    </div>
    <div class="question-text">${question.text}</div>
    <div class="question-options">
      ${optionsHTML}
    </div>
    <div class="question-actions">
      <button class="btn btn-outline btn-sm" onclick="markForReview(${index})">
        <i class="bi bi-flag"></i> Mark for Review
      </button>
      <button class="btn btn-outline btn-sm" onclick="clearAnswer(${index})">
        <i class="bi bi-x-circle"></i> Clear Answer
      </button>
    </div>
  `;

    return div;
}

function showQuestion(index) {
    const questions = document.querySelectorAll('.exam-question');
    questions.forEach(function (q, i) {
        q.style.display = i === index ? 'block' : 'none';
    });

    ExamInterface.currentQuestion = index;
    updateNavigationHighlight();
}

// ============================================================
// QUESTION NAVIGATION
// ============================================================
function renderQuestionNavigation() {
    const container = document.querySelector('.question-nav-grid');
    if (!container) return;

    container.innerHTML = '';

    ExamInterface.examData.questions.forEach(function (question, index) {
        const btn = document.createElement('button');
        btn.className = 'question-nav-btn';
        btn.textContent = index + 1;
        btn.setAttribute('data-question-index', index);
        btn.onclick = function () {
            showQuestion(index);
        };

        container.appendChild(btn);
    });
}

function updateNavigationHighlight() {
    const buttons = document.querySelectorAll('.question-nav-btn');

    buttons.forEach(function (btn, index) {
        btn.classList.remove('active', 'answered', 'marked');

        if (index === ExamInterface.currentQuestion) {
            btn.classList.add('active');
        }

        if (ExamInterface.answers[index] !== undefined) {
            btn.classList.add('answered');
        }

        if (ExamInterface.markedForReview && ExamInterface.markedForReview[index]) {
            btn.classList.add('marked');
        }
    });
}

// ============================================================
// ANSWER MANAGEMENT
// ============================================================
function saveAnswer(questionIndex, optionIndex) {
    ExamInterface.answers[questionIndex] = optionIndex;
    updateNavigationHighlight();
    updateAnswerSummary();
}

function clearAnswer(questionIndex) {
    delete ExamInterface.answers[questionIndex];
    const radio = document.querySelector(`input[name="question_${questionIndex}"]:checked`);
    if (radio) {
        radio.checked = false;
    }
    updateNavigationHighlight();
    updateAnswerSummary();
}

function markForReview(questionIndex) {
    if (!ExamInterface.markedForReview) {
        ExamInterface.markedForReview = {};
    }

    ExamInterface.markedForReview[questionIndex] = !ExamInterface.markedForReview[questionIndex];
    updateNavigationHighlight();

    const message = ExamInterface.markedForReview[questionIndex]
        ? 'Question marked for review'
        : 'Review mark removed';
    showToast(message, 'info', 2000);
}

function updateAnswerSummary() {
    const answeredCount = Object.keys(ExamInterface.answers).length;
    const totalQuestions = ExamInterface.examData.questions.length;
    const unansweredCount = totalQuestions - answeredCount;

    const summaryElement = document.querySelector('.answer-summary');
    if (summaryElement) {
        summaryElement.innerHTML = `
      <div class="summary-item">
        <span class="summary-value">${answeredCount}</span>
        <span class="summary-label">Answered</span>
      </div>
      <div class="summary-item">
        <span class="summary-value">${unansweredCount}</span>
        <span class="summary-label">Unanswered</span>
      </div>
    `;
    }
}

// ============================================================
// NAVIGATION CONTROLS
// ============================================================
function previousQuestion() {
    if (ExamInterface.currentQuestion > 0) {
        showQuestion(ExamInterface.currentQuestion - 1);
    }
}

function nextQuestion() {
    if (ExamInterface.currentQuestion < ExamInterface.examData.questions.length - 1) {
        showQuestion(ExamInterface.currentQuestion + 1);
    }
}

// ============================================================
// EXAM SUBMISSION
// ============================================================
function submitExam() {
    if (ExamInterface.isSubmitting) return;

    const answered = Object.keys(ExamInterface.answers).length;
    const total = ExamInterface.examData.questions.length;
    const unanswered = total - answered;

    let message = `You have answered ${answered} out of ${total} questions.`;
    if (unanswered > 0) {
        message += `\n${unanswered} question(s) are unanswered.`;
    }
    message += '\n\nAre you sure you want to submit?';

    confirm(message, function () {
        performSubmission();
    });
}

function autoSubmitExam() {
    showToast('Time is up! Auto-submitting exam...', 'warning', 3000);
    setTimeout(function () {
        performSubmission();
    }, 2000);
}

function performSubmission() {
    if (ExamInterface.isSubmitting) return;

    ExamInterface.isSubmitting = true;
    clearInterval(ExamInterface.timerInterval);

    // Show loading
    const submitBtn = document.querySelector('.exam-submit-btn');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner"></span> Submitting...';
    }

    // Simulate submission (replace with actual API call)
    setTimeout(function () {
        // Laravel Blade integration point:
        // Make POST request to submit route with ExamInterface.answers

        showSubmissionSuccess();
    }, 2000);
}

function showSubmissionSuccess() {
    const container = document.querySelector('.exam-container');
    if (!container) return;

    container.innerHTML = `
    <div class="exam-success-message">
      <div class="success-icon">
        <i class="bi bi-check-circle"></i>
      </div>
      <h2>Exam Submitted Successfully!</h2>
      <p>Your answers have been recorded. Results will be available soon.</p>
      <button class="btn btn-primary" onclick="window.location.href='/student/dashboard'">
        Back to Dashboard
      </button>
    </div>
  `;
}

// ============================================================
// PREVENT PAGE REFRESH
// ============================================================
function preventPageRefresh() {
    window.addEventListener('beforeunload', function (e) {
        if (!ExamInterface.isSubmitting) {
            e.preventDefault();
            e.returnValue = 'Your exam is in progress. Are you sure you want to leave?';
            return e.returnValue;
        }
    });

    // Disable F5 and Ctrl+R
    document.addEventListener('keydown', function (e) {
        if ((e.key === 'F5') || (e.ctrlKey && e.key === 'r')) {
            if (!ExamInterface.isSubmitting) {
                e.preventDefault();
                showToast('Page refresh is disabled during exam', 'warning');
            }
        }
    });
}

// ============================================================
// FULLSCREEN MODE
// ============================================================
function enterFullScreen() {
    const elem = document.documentElement;

    if (elem.requestFullscreen) {
        elem.requestFullscreen().catch(function () {
            console.log('Fullscreen request failed');
        });
    }
}

function exitFullScreen() {
    if (document.exitFullscreen) {
        document.exitFullscreen();
    }
}

// Export to global scope
window.initializeExam = initializeExam;
window.saveAnswer = saveAnswer;
window.clearAnswer = clearAnswer;
window.markForReview = markForReview;
window.previousQuestion = previousQuestion;
window.nextQuestion = nextQuestion;
window.submitExam = submitExam;
