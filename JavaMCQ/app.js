// State management
let state = {
  currentIndex: 0,
  userAnswers: {}, // { [questionId]: 'A' | 'B' | ... }
  userNotes: {}, // { [questionId]: 'custom note text' }
  bookmarks: new Set(),
  mode: 'study', // 'study' | 'exam'
  activeSection: 'all', // 'all' | '1mark' | '2mark'
  activeFilter: 'all', // 'all' | 'wrong' | 'correct' | 'unanswered' | 'bookmarked' | 'notes'
  activeTopic: 'all',
  searchQuery: '',
  theme: 'light',
  soundEnabled: true,
  fontSize: 16,
  streak: 0,
  sessionSeconds: 0,
  timerPaused: false,
  examSubmitted: false
};

// Local storage key
const STORAGE_KEY = 'JAVA_MCQ_APP_DATA_V2';

// DOM Elements
const qNumberBadge = document.getElementById('qNumberBadge');
const sectionBadge = document.getElementById('sectionBadge');
const topicBadge = document.getElementById('topicBadge');
const bookmarkBtn = document.getElementById('bookmarkBtn');
const questionText = document.getElementById('questionText');
const codeContainer = document.getElementById('codeContainer');
const codeContent = document.getElementById('codeContent');
const optionsList = document.getElementById('optionsList');
const explanationPanel = document.getElementById('explanationPanel');
const verdictBanner = document.getElementById('verdictBanner');
const justificationText = document.getElementById('justificationText');
const optionsBreakdownSection = document.getElementById('optionsBreakdownSection');
const optionsBreakdownList = document.getElementById('optionsBreakdownList');
const dryRunSection = document.getElementById('dryRunSection');
const dryRunStepsList = document.getElementById('dryRunStepsList');
const conceptText = document.getElementById('conceptText');

const questionNoteInput = document.getElementById('questionNoteInput');
const scratchpadSaveStatus = document.getElementById('scratchpadSaveStatus');
const addNoteTagBtn = document.getElementById('addNoteTagBtn');
const addTrapTagBtn = document.getElementById('addTrapTagBtn');
const clearNoteBtn = document.getElementById('clearNoteBtn');

const cardClearChoiceBtn = document.getElementById('cardClearChoiceBtn');
const inlineClearBtn = document.getElementById('inlineClearBtn');
const clearChoiceBtn = document.getElementById('clearChoiceBtn');
const clearAllBtn = document.getElementById('clearAllBtn');

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const jumpInput = document.getElementById('jumpInput');
const jumpBtn = document.getElementById('jumpBtn');

const streakCountEl = document.getElementById('streakCount');
const sessionTimerText = document.getElementById('sessionTimerText');
const timerPauseBtn = document.getElementById('timerPauseBtn');
const soundToggleBtn = document.getElementById('soundToggleBtn');
const fontSizeDecBtn = document.getElementById('fontSizeDecBtn');
const fontSizeIncBtn = document.getElementById('fontSizeIncBtn');
const cheatSheetBtn = document.getElementById('cheatSheetBtn');

const progressBarFill = document.getElementById('progressBarFill');
const progressPercentText = document.getElementById('progressPercentText');
const statTotalSolved = document.getElementById('statTotalSolved');
const statCorrect = document.getElementById('statCorrect');
const statWrong = document.getElementById('statWrong');

const questionGrid = document.getElementById('questionGrid');
const paletteCountBadge = document.getElementById('paletteCountBadge');
const paletteSearchInput = document.getElementById('paletteSearchInput');
const filterSelect = document.getElementById('filterSelect');
const filterTabs = document.querySelectorAll('.filter-tab');
const sectionPills = document.querySelectorAll('.section-pill');
const sidebarSecBtns = document.querySelectorAll('.sidebar-sec-btn');

const modeStudyBtn = document.getElementById('modeStudyBtn');
const modeExamBtn = document.getElementById('modeExamBtn');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const toastEl = document.getElementById('toast');

const finishExamBtn = document.getElementById('finishExamBtn');
const resetProgressBtn = document.getElementById('resetProgressBtn');
const scorecardModal = document.getElementById('scorecardModal');
const closeScorecardBtn = document.getElementById('closeScorecardBtn');
const retryWrongBtn = document.getElementById('retryWrongBtn');

const confirmModal = document.getElementById('confirmModal');
const confirmModalTitle = document.getElementById('confirmModalTitle');
const confirmModalDesc = document.getElementById('confirmModalDesc');
const cancelConfirmBtn = document.getElementById('cancelConfirmBtn');
const okConfirmBtn = document.getElementById('okConfirmBtn');

const cheatSheetModal = document.getElementById('cheatSheetModal');
const cheatSheetList = document.getElementById('cheatSheetList');
const closeCheatSheetBtn = document.getElementById('closeCheatSheetBtn');
const printCheatSheetBtn = document.getElementById('printCheatSheetBtn');

let currentConfirmAction = null;

// Web Audio API Sound Synthesizer
let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playSound(type) {
  if (!state.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'correct') {
      // Pleasant Major Chord Chime
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === 'wrong') {
      // Soft Low Error Double-Beep
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(180, now + 0.12);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'click') {
      // Crisp subtle tap
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  } catch (e) {
    // Audio fallback if unsupported
  }
}

// Confirmation Dialog Helper
function showConfirmDialog(title, desc, onConfirm) {
  if (confirmModalTitle) confirmModalTitle.textContent = title;
  if (confirmModalDesc) confirmModalDesc.textContent = desc;
  currentConfirmAction = onConfirm;
  if (confirmModal) confirmModal.classList.add('open');
}

function hideConfirmDialog() {
  if (confirmModal) confirmModal.classList.remove('open');
  currentConfirmAction = null;
}

// Initialize Application
function init() {
  loadFromStorage();
  populateTopicFilter();
  setupEventListeners();
  applyTheme(state.theme);
  applyFontSize(state.fontSize);
  syncSectionUI();
  updateSoundUI();
  renderQuestion();
  renderGrid();
  updateProgress();
  startSessionTimer();
}

// Session Study Timer with Pause / Resume Support
function startSessionTimer() {
  setInterval(() => {
    if (!state.timerPaused) {
      state.sessionSeconds++;
      const mins = String(Math.floor(state.sessionSeconds / 60)).padStart(2, '0');
      const secs = String(state.sessionSeconds % 60).padStart(2, '0');
      if (sessionTimerText) sessionTimerText.textContent = `${mins}:${secs}`;
    }
  }, 1000);
}

function toggleTimerPause() {
  state.timerPaused = !state.timerPaused;
  const timerBadge = document.getElementById('sessionTimerBadge');
  if (timerPauseBtn) {
    timerPauseBtn.textContent = state.timerPaused ? '▶️' : '⏸️';
    timerPauseBtn.title = state.timerPaused ? 'Resume Timer' : 'Pause Timer';
  }
  if (timerBadge) {
    if (state.timerPaused) timerBadge.classList.add('paused');
    else timerBadge.classList.remove('paused');
  }
  playSound('click');
  showToast(state.timerPaused ? '⏱️ Study Timer Paused' : '⏱️ Study Timer Resumed');
}

// Load / Save State
function saveToStorage() {
  const data = {
    currentIndex: state.currentIndex,
    userAnswers: state.userAnswers,
    userNotes: state.userNotes,
    bookmarks: Array.from(state.bookmarks),
    mode: state.mode,
    activeSection: state.activeSection,
    theme: state.theme,
    soundEnabled: state.soundEnabled,
    fontSize: state.fontSize,
    streak: state.streak,
    examSubmitted: state.examSubmitted
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      state.currentIndex = data.currentIndex || 0;
      state.userAnswers = data.userAnswers || {};
      state.userNotes = data.userNotes || {};
      state.bookmarks = new Set(data.bookmarks || []);
      state.mode = data.mode || 'study';
      state.activeSection = data.activeSection || 'all';
      state.theme = data.theme || 'light';
      state.soundEnabled = data.soundEnabled !== undefined ? data.soundEnabled : true;
      state.fontSize = data.fontSize || 16;
      state.streak = data.streak || 0;
      state.examSubmitted = !!data.examSubmitted;
    }
  } catch (e) {
    console.error('Failed to load state', e);
  }
}

// Synchronize Section Pills and Sidebar Buttons
function syncSectionUI() {
  sectionPills.forEach(pill => {
    if (pill.dataset.section === state.activeSection) {
      pill.classList.add('active');
    } else {
      pill.classList.remove('active');
    }
  });

  sidebarSecBtns.forEach(btn => {
    if (btn.dataset.section === state.activeSection) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function setActiveSection(sec) {
  state.activeSection = sec;
  syncSectionUI();
  playSound('click');

  const currentQ = questionsData[state.currentIndex];
  if (sec === '1mark' && currentQ.id > 50) {
    state.currentIndex = 0; // Q1
  } else if (sec === '2mark' && currentQ.id <= 50) {
    state.currentIndex = 50; // Q51
  }

  renderQuestion();
  renderGrid();
  updateProgress();
  saveToStorage();

  const names = {
    'all': 'All 100 Questions',
    '1mark': 'Section A (1-Mark MCQs: Q1-Q50)',
    '2mark': 'Section B (2-Mark MCQs: Q51-Q100)'
  };
  showToast(`Switched to ${names[sec]}`);
}

// Populate Topic Filter Dropdown according to Syllabus Order
function populateTopicFilter() {
  const syllabusOrder = [
    "Introduction to JAVA",
    "Java Basics",
    "Control Statements",
    "Working with Arrays",
    "Classes & Objects",
    "Inheritance",
    "Abstract Methods & Classes, Packages & Interfaces",
    "Strings, StringBuffer, StringBuilder & StringTokenizer",
    "Exception Handling",
    "Collections Framework (ArrayList)"
  ];
  
  filterSelect.innerHTML = '<option value="all">All Topics (100 Questions)</option>';
  
  syllabusOrder.forEach(topic => {
    const count = questionsData.filter(q => q.topic === topic).length;
    if (count > 0) {
      const opt = document.createElement('option');
      opt.value = topic;
      opt.textContent = `${topic} (${count})`;
      filterSelect.appendChild(opt);
    }
  });
}

// Robust Single-Pass Syntax Highlighter for Java code
function highlightJava(code) {
  if (!code) return '';
  
  const keywords = new Set([
    'class', 'extends', 'implements', 'interface', 'abstract', 'final',
    'static', 'public', 'private', 'protected', 'void', 'new', 'super',
    'this', 'try', 'catch', 'finally', 'throw', 'throws', 'import',
    'package', 'for', 'if', 'else', 'return', 'null', 'true', 'false'
  ]);

  const types = new Set([
    'int', 'boolean', 'char', 'float', 'double', 'long', 'short', 'byte',
    'String', 'StringBuilder', 'StringBuffer', 'StringTokenizer', 'ArrayList',
    'Integer', 'Shape', 'Circle', 'Printable', 'Test', 'Parent', 'Child',
    'A', 'B', 'C', 'Exception', 'ArithmeticException', 'ArrayIndexOutOfBoundsException',
    'NumberFormatException', 'IOException', 'Object', 'List', 'Set', 'Map'
  ]);

  const tokenRegex = /(\/\/[^\r\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b[a-zA-Z_]\w*\b)|(\b\d+\b)|([^\s\w"'/]+|\s+)/g;

  return code.replace(tokenRegex, (match, comment, str, ident, num) => {
    if (comment) {
      return `<span class="hl-comment">${escapeHtml(comment)}</span>`;
    }
    if (str) {
      return `<span class="hl-str">${escapeHtml(str)}</span>`;
    }
    if (ident) {
      if (keywords.has(ident)) {
        return `<span class="hl-kw">${ident}</span>`;
      }
      if (types.has(ident)) {
        return `<span class="hl-type">${ident}</span>`;
      }
      return escapeHtml(ident);
    }
    if (num) {
      return `<span class="hl-num">${num}</span>`;
    }
    return escapeHtml(match);
  });
}

// Render Current Question
function renderQuestion() {
  const q = questionsData[state.currentIndex];
  if (!q) return;

  // Header meta
  qNumberBadge.textContent = `Q ${q.id} / 100`;
  sectionBadge.textContent = q.section;
  topicBadge.textContent = q.topic;
  if (streakCountEl) streakCountEl.textContent = state.streak;

  // Bookmark status
  if (state.bookmarks.has(q.id)) {
    bookmarkBtn.classList.add('active');
    bookmarkBtn.innerHTML = '★ Bookmarked';
  } else {
    bookmarkBtn.classList.remove('active');
    bookmarkBtn.innerHTML = '☆ Bookmark';
  }

  // Clear choice buttons visibility / state
  const userAnswer = state.userAnswers[q.id];
  const isAnswered = userAnswer !== undefined;

  if (cardClearChoiceBtn) {
    cardClearChoiceBtn.style.display = isAnswered ? 'inline-flex' : 'none';
  }
  if (inlineClearBtn) {
    inlineClearBtn.style.display = isAnswered ? 'inline-flex' : 'none';
  }
  if (clearChoiceBtn) {
    clearChoiceBtn.disabled = !isAnswered;
  }

  // Question text
  questionText.textContent = q.question;

  // Code Block
  if (q.code && q.code.trim()) {
    codeContainer.style.display = 'block';
    codeContent.innerHTML = highlightJava(q.code);
  } else {
    codeContainer.style.display = 'none';
    codeContent.innerHTML = '';
  }

  // Options
  optionsList.innerHTML = '';
  const showFeedback = state.mode === 'study' ? isAnswered : (state.examSubmitted && isAnswered);

  q.options.forEach(opt => {
    const optEl = document.createElement('div');
    optEl.className = 'option-item';
    optEl.dataset.key = opt.key;

    let badgeIcon = '';

    if (showFeedback) {
      if (opt.key === q.correct) {
        optEl.classList.add('correct');
        badgeIcon = '✓';
      } else if (opt.key === userAnswer) {
        optEl.classList.add('wrong');
        badgeIcon = '✗';
      }
    } else if (userAnswer === opt.key) {
      optEl.classList.add('selected');
    }

    optEl.innerHTML = `
      <div class="option-key">${opt.key}</div>
      <div class="option-text">${escapeHtml(opt.text)}</div>
      <div class="option-badge-icon">${badgeIcon}</div>
    `;

    optEl.addEventListener('click', () => handleOptionSelect(opt.key));
    optionsList.appendChild(optEl);
  });

  // Explanation & Dry Run Panel
  if (showFeedback) {
    explanationPanel.classList.add('visible');
    const isCorrect = userAnswer === q.correct;
    
    // Verdict
    if (isCorrect) {
      verdictBanner.className = 'verdict-banner correct';
      verdictBanner.innerHTML = `<span>✓</span> Excellent! Option ${q.correct} is correct.`;
    } else {
      verdictBanner.className = 'verdict-banner wrong';
      verdictBanner.innerHTML = `<span>✗</span> Incorrect. Correct answer is <strong>Option ${q.correct}</strong>.`;
    }

    justificationText.textContent = q.justification;

    // Why Options Are Correct / Incorrect Breakdown
    if (optionsBreakdownSection && optionsBreakdownList) {
      if (q.optionAnalysis) {
        optionsBreakdownSection.style.display = 'block';
        optionsBreakdownList.innerHTML = '';
        
        q.options.forEach(opt => {
          const isOptCorrect = opt.key === q.correct;
          const analysisText = q.optionAnalysis[opt.key] || (isOptCorrect ? 'This is the correct answer according to Java specifications.' : 'This option is incorrect.');
          
          const card = document.createElement('div');
          card.className = `option-breakdown-card ${isOptCorrect ? 'is-correct' : 'is-wrong'}`;
          
          card.innerHTML = `
            <div class="breakdown-key-badge ${isOptCorrect ? 'c-correct' : 'c-wrong'}">${opt.key}</div>
            <div class="breakdown-body">
              <div class="breakdown-status ${isOptCorrect ? 'c-correct' : 'c-wrong'}">
                ${isOptCorrect ? '✓ Correct Choice' : '✗ Why Option ' + opt.key + ' is Incorrect'} (${escapeHtml(opt.text)}):
              </div>
              <div class="breakdown-desc">${escapeHtml(analysisText)}</div>
            </div>
          `;
          optionsBreakdownList.appendChild(card);
        });
      } else {
        optionsBreakdownSection.style.display = 'none';
      }
    }

    // Dry Run Steps Rendering
    state.activeStepperIndex = -1;
    if (q.dryRun && q.dryRun.steps && q.dryRun.steps.length > 0) {
      dryRunSection.style.display = 'block';
      dryRunStepsList.innerHTML = '';
      
      q.dryRun.steps.forEach((s, sIdx) => {
        const stepEl = document.createElement('div');
        stepEl.className = 'dry-run-step-row';
        stepEl.id = `dryStep_${sIdx}`;
        
        let codeSnippetHtml = s.line ? `<div class="step-code-line">${escapeHtml(s.line)}</div>` : '';
        let stateHtml = s.state ? `<div class="step-state-badge">State: ${escapeHtml(s.state)}</div>` : '';
        let titleHtml = s.title ? `<strong style="color:#38bdf8;">${escapeHtml(s.title)}: </strong>` : '';

        stepEl.innerHTML = `
          <div class="step-num">#${s.step}</div>
          <div class="step-body">
            ${codeSnippetHtml}
            ${stateHtml}
            <div class="step-desc">${titleHtml}${escapeHtml(s.desc || s.detail || '')}</div>
          </div>
        `;
        dryRunStepsList.appendChild(stepEl);
      });
    } else {
      dryRunSection.style.display = 'none';
    }

    // Concept takeaway
    conceptText.textContent = q.conceptKey || "Master core Java syntax and semantics.";
  } else {
    explanationPanel.classList.remove('visible');
  }

  // Update Scratchpad Note for this Question
  if (questionNoteInput) {
    questionNoteInput.value = state.userNotes[q.id] || '';
    if (scratchpadSaveStatus) {
      if (state.userNotes[q.id]) {
        scratchpadSaveStatus.textContent = '✓ Saved locally';
        scratchpadSaveStatus.style.color = 'var(--success)';
      } else {
        scratchpadSaveStatus.textContent = 'Auto-saved locally';
        scratchpadSaveStatus.style.color = 'var(--text-muted)';
      }
    }
  }

  // Prev / Next button states
  prevBtn.disabled = state.currentIndex === 0;
  nextBtn.disabled = state.currentIndex === questionsData.length - 1;

  // Update input placeholder / value
  jumpInput.value = q.id;

  renderGrid();
  updateProgress();
  saveToStorage();
}

// Option Select Handler
function handleOptionSelect(key) {
  const q = questionsData[state.currentIndex];
  state.userAnswers[q.id] = key;
  
  if (key === q.correct) {
    state.streak++;
    playSound('correct');
    if (state.mode === 'study') {
      showToast(`✓ Correct! 🔥 Streak: ${state.streak}`);
    }
  } else {
    state.streak = 0;
    playSound('wrong');
    if (state.mode === 'study') {
      showToast('✗ Incorrect. Explanation & dry run revealed below.');
    }
  }
  
  renderQuestion();
}

// Clear choice for the current question
function handleClearChoice() {
  const q = questionsData[state.currentIndex];
  if (state.userAnswers[q.id] !== undefined) {
    delete state.userAnswers[q.id];
    playSound('click');
    renderQuestion();
    showToast(`✓ Choice cleared for Question ${q.id}. You can answer again.`);
  } else {
    showToast(`No answer selected for Question ${q.id} yet.`);
  }
}

// Clear all questions / choices
function handleClearAll() {
  const answeredCount = Object.keys(state.userAnswers).length;
  if (answeredCount === 0) {
    showToast('No questions have been answered yet.');
    return;
  }

  showConfirmDialog(
    'Clear All Answers?',
    `This will reset all ${answeredCount} answered questions across the test back to unattempted.`,
    () => {
      state.userAnswers = {};
      state.examSubmitted = false;
      state.streak = 0;
      playSound('click');
      renderQuestion();
      renderGrid();
      updateProgress();
      saveToStorage();
      showToast('🗑️ All question choices have been cleared!');
    }
  );
}

// Jump to specific Question
function jumpToQuestion(num) {
  const target = parseInt(num, 10);
  if (isNaN(target) || target < 1 || target > questionsData.length) {
    showToast(`Please enter a valid question number (1-${questionsData.length})`);
    return;
  }
  state.currentIndex = target - 1;
  playSound('click');
  renderQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Update Progress Bar & Real-time Counters
function updateProgress() {
  let relevantQuestions = questionsData;
  if (state.activeSection === '1mark') {
    relevantQuestions = questionsData.filter(q => q.id <= 50);
  } else if (state.activeSection === '2mark') {
    relevantQuestions = questionsData.filter(q => q.id > 50);
  }

  const total = relevantQuestions.length;
  let answeredCount = 0;
  let correctCount = 0;
  let wrongCount = 0;

  relevantQuestions.forEach(q => {
    const ans = state.userAnswers[q.id];
    if (ans) {
      answeredCount++;
      if (ans === q.correct) {
        correctCount++;
      } else {
        wrongCount++;
      }
    }
  });

  const percent = Math.round((answeredCount / total) * 100);
  progressBarFill.style.width = `${percent}%`;
  
  const secPrefix = state.activeSection === '1mark' ? 'Section A (1-Mark): ' : 
                    state.activeSection === '2mark' ? 'Section B (2-Mark): ' : '';
  progressPercentText.textContent = `${secPrefix}${percent}% Completed (${answeredCount}/${total})`;
  
  statTotalSolved.textContent = `${answeredCount}/${total}`;
  statCorrect.textContent = correctCount;
  statWrong.textContent = wrongCount;

  // Trigger celebration confetti if completed 100%
  if (answeredCount === total && total > 0 && correctCount >= Math.round(total * 0.8)) {
    triggerConfetti();
  }
}

// Render Question Grid in Sidebar
function renderGrid() {
  questionGrid.innerHTML = '';
  let visibleCount = 0;

  const query = state.searchQuery.toLowerCase().trim();

  questionsData.forEach((q, idx) => {
    // Section filter check
    if (state.activeSection === '1mark' && q.id > 50) return;
    if (state.activeSection === '2mark' && q.id <= 50) return;

    // Topic filter check
    if (state.activeTopic !== 'all' && q.topic !== state.activeTopic) {
      return;
    }

    // Search query check
    if (query) {
      const qText = (q.question + ' ' + (q.code || '') + ' ' + q.topic).toLowerCase();
      if (!qText.includes(query)) return;
    }

    const ans = state.userAnswers[q.id];
    const isAnswered = ans !== undefined;
    const isCorrect = isAnswered && ans === q.correct;
    const isWrong = isAnswered && ans !== q.correct;
    const isBookmarked = state.bookmarks.has(q.id);
    const hasNotes = !!(state.userNotes[q.id] && state.userNotes[q.id].trim());

    // Status filter check
    if (state.activeFilter === 'wrong' && !isWrong) return;
    if (state.activeFilter === 'correct' && !isCorrect) return;
    if (state.activeFilter === 'unanswered' && isAnswered) return;
    if (state.activeFilter === 'bookmarked' && !isBookmarked) return;
    if (state.activeFilter === 'notes' && !hasNotes) return;

    visibleCount++;

    const btn = document.createElement('button');
    btn.className = 'grid-q-btn';
    btn.textContent = q.id;

    if (idx === state.currentIndex) {
      btn.classList.add('current');
    }

    if (state.mode === 'study') {
      if (isCorrect) btn.classList.add('correct');
      else if (isWrong) btn.classList.add('wrong');
    } else {
      if (state.examSubmitted) {
        if (isCorrect) btn.classList.add('correct');
        else if (isWrong) btn.classList.add('wrong');
      } else if (isAnswered) {
        btn.classList.add('answered-unrevealed');
      }
    }

    if (isBookmarked) {
      btn.classList.add('bookmarked');
    }

    if (hasNotes) {
      btn.classList.add('has-notes');
      btn.title = `Q${q.id} (Has personal notes)`;
    }

    btn.addEventListener('click', () => {
      state.currentIndex = idx;
      playSound('click');
      renderQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    questionGrid.appendChild(btn);
  });

  if (paletteCountBadge) {
    paletteCountBadge.textContent = `${visibleCount} Qs`;
  }
}

// Quick Revision Cheat Sheet Generator
function renderCheatSheet() {
  cheatSheetList.innerHTML = '';
  questionsData.forEach(q => {
    const card = document.createElement('div');
    card.style.cssText = 'background: var(--bg-primary); border: 1px solid var(--border-color); padding: 14px 18px; border-radius: var(--radius-sm);';
    
    let codeHtml = q.code ? `<pre style="font-family: var(--font-mono); font-size: 0.82rem; background: var(--code-bg); color: #fff; padding: 10px; border-radius: 6px; margin: 8px 0; overflow-x: auto;">${escapeHtml(q.code)}</pre>` : '';
    let correctOpt = q.options.find(o => o.key === q.correct);
    
    let userNoteHtml = (state.userNotes[q.id] && state.userNotes[q.id].trim()) ? 
      `<div style="margin-top: 8px; padding: 8px 12px; background: rgba(56, 189, 248, 0.12); border-left: 3px solid var(--accent-primary); border-radius: 4px; font-size: 0.84rem; color: var(--text-primary);">
        <strong style="color: var(--accent-primary);">📝 My Note:</strong> ${escapeHtml(state.userNotes[q.id])}
      </div>` : '';

    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
        <span style="font-weight: 800; color: var(--accent-primary);">Q${q.id} (${q.section})</span>
        <span style="font-size: 0.76rem; background: var(--bg-tertiary); padding: 2px 8px; border-radius: 4px;">${q.topic}</span>
      </div>
      <div style="font-weight: 600; margin-bottom: 6px; font-size: 0.95rem;">${escapeHtml(q.question)}</div>
      ${codeHtml}
      <div style="color: var(--success); font-weight: 700; font-size: 0.9rem; margin-top: 4px;">
        ✓ Answer: Option ${q.correct} (${escapeHtml(correctOpt ? correctOpt.text : '')})
      </div>
      <div style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 4px; line-height: 1.45;">
        ${escapeHtml(q.justification)}
      </div>
      ${userNoteHtml}
    `;
    cheatSheetList.appendChild(card);
  });
}

// Event Listeners setup
function setupEventListeners() {
  // Scratchpad Note Input with auto-save
  if (questionNoteInput) {
    questionNoteInput.addEventListener('input', (e) => {
      const q = questionsData[state.currentIndex];
      const val = e.target.value.trim();
      if (val) {
        state.userNotes[q.id] = e.target.value;
      } else {
        delete state.userNotes[q.id];
      }
      if (scratchpadSaveStatus) {
        scratchpadSaveStatus.textContent = '✓ Saved locally';
        scratchpadSaveStatus.style.color = 'var(--success)';
      }
      renderGrid();
      saveToStorage();
    });
  }

  // Scratchpad Tag helper buttons
  if (addNoteTagBtn) {
    addNoteTagBtn.addEventListener('click', () => {
      const q = questionsData[state.currentIndex];
      const prefix = "📌 Note: ";
      if (!questionNoteInput.value.includes(prefix)) {
        questionNoteInput.value = prefix + questionNoteInput.value;
      }
      questionNoteInput.focus();
      state.userNotes[q.id] = questionNoteInput.value;
      if (scratchpadSaveStatus) {
        scratchpadSaveStatus.textContent = '✓ Saved locally';
        scratchpadSaveStatus.style.color = 'var(--success)';
      }
      renderGrid();
      saveToStorage();
      playSound('click');
    });
  }

  if (addTrapTagBtn) {
    addTrapTagBtn.addEventListener('click', () => {
      const q = questionsData[state.currentIndex];
      const prefix = "⚠️ Trap: ";
      if (!questionNoteInput.value.includes(prefix)) {
        questionNoteInput.value = prefix + questionNoteInput.value;
      }
      questionNoteInput.focus();
      state.userNotes[q.id] = questionNoteInput.value;
      if (scratchpadSaveStatus) {
        scratchpadSaveStatus.textContent = '✓ Saved locally';
        scratchpadSaveStatus.style.color = 'var(--success)';
      }
      renderGrid();
      saveToStorage();
      playSound('click');
    });
  }

  if (clearNoteBtn) {
    clearNoteBtn.addEventListener('click', () => {
      const q = questionsData[state.currentIndex];
      if (state.userNotes[q.id]) {
        delete state.userNotes[q.id];
        questionNoteInput.value = '';
        if (scratchpadSaveStatus) {
          scratchpadSaveStatus.textContent = 'Cleared';
          scratchpadSaveStatus.style.color = 'var(--text-muted)';
        }
        renderGrid();
        saveToStorage();
        playSound('click');
        showToast(`Notes cleared for Question ${q.id}`);
      }
    });
  }
  // Section Pills (Top Bar)
  sectionPills.forEach(pill => {
    pill.addEventListener('click', () => {
      setActiveSection(pill.dataset.section);
    });
  });

  // Section Buttons (Sidebar)
  sidebarSecBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setActiveSection(btn.dataset.section);
    });
  });

  // Navigation
  prevBtn.addEventListener('click', () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      playSound('click');
      renderQuestion();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (state.currentIndex < questionsData.length - 1) {
      state.currentIndex++;
      playSound('click');
      renderQuestion();
    }
  });

  // Clear Choice Handlers
  if (cardClearChoiceBtn) cardClearChoiceBtn.addEventListener('click', handleClearChoice);
  if (inlineClearBtn) inlineClearBtn.addEventListener('click', handleClearChoice);
  if (clearChoiceBtn) clearChoiceBtn.addEventListener('click', handleClearChoice);

  // Clear All Questions Handler (Sidebar bottom)
  if (clearAllBtn) clearAllBtn.addEventListener('click', handleClearAll);

  // Bookmark Toggle
  bookmarkBtn.addEventListener('click', () => {
    const q = questionsData[state.currentIndex];
    playSound('click');
    if (state.bookmarks.has(q.id)) {
      state.bookmarks.delete(q.id);
      showToast(`Removed Q${q.id} from bookmarks`);
    } else {
      state.bookmarks.add(q.id);
      showToast(`Added Q${q.id} to bookmarks ★`);
    }
    renderQuestion();
  });

  // Jump box
  jumpBtn.addEventListener('click', () => {
    jumpToQuestion(jumpInput.value);
  });

  jumpInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      jumpToQuestion(jumpInput.value);
    }
  });

  // Timer Pause / Resume Button
  if (timerPauseBtn) {
    timerPauseBtn.addEventListener('click', toggleTimerPause);
  }

  // Palette Search Input
  if (paletteSearchInput) {
    paletteSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderGrid();
    });
  }

  // Filter Select (Topic)
  filterSelect.addEventListener('change', (e) => {
    state.activeTopic = e.target.value;
    playSound('click');
    renderGrid();
  });

  // Status Filter Tabs
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeFilter = tab.dataset.filter;
      playSound('click');
      renderGrid();
    });
  });

  // Mode Toggle
  modeStudyBtn.addEventListener('click', () => {
    state.mode = 'study';
    modeStudyBtn.classList.add('active');
    modeExamBtn.classList.remove('active');
    finishExamBtn.style.display = 'none';
    playSound('click');
    renderQuestion();
    showToast('Switched to Practice / Study Mode (Instant Explanation)');
  });

  modeExamBtn.addEventListener('click', () => {
    state.mode = 'exam';
    modeExamBtn.classList.add('active');
    modeStudyBtn.classList.remove('active');
    finishExamBtn.style.display = 'block';
    playSound('click');
    renderQuestion();
    showToast('Switched to Exam Mode (Submit to reveal results)');
  });

  // Finish Exam
  finishExamBtn.addEventListener('click', () => {
    state.examSubmitted = true;
    playSound('click');
    showScorecard();
    renderQuestion();
  });

  // Reset Progress
  resetProgressBtn.addEventListener('click', () => {
    showConfirmDialog(
      'Reset All Progress?',
      'This will clear all your answers, saved bookmarks, and reset test progress back to Question 1.',
      () => {
        state.userAnswers = {};
        state.bookmarks.clear();
        state.examSubmitted = false;
        state.currentIndex = 0;
        state.streak = 0;
        playSound('click');
        renderQuestion();
        renderGrid();
        updateProgress();
        saveToStorage();
        showToast('🔄 Test progress reset successfully!');
      }
    );
  });

  // Confirmation Modal buttons
  if (cancelConfirmBtn) cancelConfirmBtn.addEventListener('click', hideConfirmDialog);
  if (okConfirmBtn) okConfirmBtn.addEventListener('click', () => {
    if (typeof currentConfirmAction === 'function') {
      currentConfirmAction();
    }
    hideConfirmDialog();
  });

  // Scorecard modal close & Retry wrong
  closeScorecardBtn.addEventListener('click', () => {
    scorecardModal.classList.remove('open');
  });

  retryWrongBtn.addEventListener('click', () => {
    scorecardModal.classList.remove('open');
    filterTabs.forEach(t => {
      if (t.dataset.filter === 'wrong') t.click();
    });
    const firstWrong = questionsData.find(q => state.userAnswers[q.id] && state.userAnswers[q.id] !== q.correct);
    if (firstWrong) {
      state.currentIndex = firstWrong.id - 1;
      renderQuestion();
    }
  });

  // Sound Toggle Button
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      updateSoundUI();
      playSound('click');
      saveToStorage();
      showToast(state.soundEnabled ? '🔊 Sound effects enabled' : '🔇 Sound effects muted');
    });
  }

  // Font Size Buttons
  if (fontSizeDecBtn) {
    fontSizeDecBtn.addEventListener('click', () => {
      if (state.fontSize > 13) {
        state.fontSize -= 1;
        applyFontSize(state.fontSize);
        saveToStorage();
      }
    });
  }
  if (fontSizeIncBtn) {
    fontSizeIncBtn.addEventListener('click', () => {
      if (state.fontSize < 22) {
        state.fontSize += 1;
        applyFontSize(state.fontSize);
        saveToStorage();
      }
    });
  }

  // Cheat sheet modal
  if (cheatSheetBtn) {
    cheatSheetBtn.addEventListener('click', () => {
      renderCheatSheet();
      cheatSheetModal.classList.add('open');
      playSound('click');
    });
  }
  if (closeCheatSheetBtn) {
    closeCheatSheetBtn.addEventListener('click', () => {
      cheatSheetModal.classList.remove('open');
    });
  }
  if (printCheatSheetBtn) {
    printCheatSheetBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Theme Toggle (Dark vs Warm Light)
  themeToggleBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    playSound('click');
    saveToStorage();
    showToast(state.theme === 'light' ? '☀️ Switched to Warm Sepia Eye-Care Mode' : '🌙 Switched to Cyber Dark Mode');
  });

  // Copy Code Button in snippet header
  document.getElementById('copyCodeBtn')?.addEventListener('click', () => {
    const q = questionsData[state.currentIndex];
    if (q && q.code) {
      navigator.clipboard.writeText(q.code);
      playSound('click');
      showToast('📋 Code copied to clipboard!');
    }
  });

  // Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if (
      e.target.tagName === 'INPUT' ||
      e.target.tagName === 'SELECT' ||
      e.target.tagName === 'TEXTAREA' ||
      e.target.isContentEditable
    ) {
      return;
    }

    if (e.key === 'ArrowLeft') {
      if (state.currentIndex > 0) {
        state.currentIndex--;
        playSound('click');
        renderQuestion();
      }
    } else if (e.key === 'ArrowRight') {
      if (state.currentIndex < questionsData.length - 1) {
        state.currentIndex++;
        playSound('click');
        renderQuestion();
      }
    } else if (e.key === 'c' || e.key === 'C') {
      handleClearChoice();
    } else if (e.key === 'j' || e.key === 'J') {
      e.preventDefault();
      jumpInput.focus();
      jumpInput.select();
    }
  });
}

// Apply Theme
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeToggleBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function updateSoundUI() {
  if (soundToggleBtn) {
    soundToggleBtn.textContent = state.soundEnabled ? '🔊' : '🔇';
    if (state.soundEnabled) soundToggleBtn.classList.add('active-sound');
    else soundToggleBtn.classList.remove('active-sound');
  }
}

function applyFontSize(size) {
  document.documentElement.style.setProperty('--base-font-size', `${size}px`);
}

// Show Exam Scorecard Modal
function showScorecard() {
  const total = questionsData.length;
  let correct = 0;
  let wrong = 0;

  questionsData.forEach(q => {
    const ans = state.userAnswers[q.id];
    if (ans) {
      if (ans === q.correct) correct++;
      else wrong++;
    }
  });

  const accuracy = Math.round((correct / (correct + wrong || 1)) * 100);
  const percentage = Math.round((correct / total) * 100);

  document.getElementById('scorePercentage').textContent = `${percentage}%`;
  document.getElementById('scoreCorrectVal').textContent = correct;
  document.getElementById('scoreWrongVal').textContent = wrong;
  document.getElementById('scoreAccuracyVal').textContent = `${accuracy}%`;

  scorecardModal.classList.add('open');
  if (percentage >= 70) triggerConfetti();
}

// Toast notification
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2300);
}

// Confetti Celebration Effect on Canvas
function triggerConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = ['#38bdf8', '#818cf8', '#22c55e', '#f59e0b', '#f43f5e', '#a855f7'];

  for (let i = 0; i < 90; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 4 + 2,
      angle: Math.random() * 360,
      rotSpeed: Math.random() * 8 - 4
    });
  }

  let animationFrame;
  let startTime = Date.now();

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speed;
      p.angle += p.rotSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.angle * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    });

    if (Date.now() - startTime < 3500) {
      animationFrame = requestAnimationFrame(render);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  render();
}

// HTML escape helper
function escapeHtml(text) {
  if (!text) return '';
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Launch app on load
window.addEventListener('DOMContentLoaded', init);
