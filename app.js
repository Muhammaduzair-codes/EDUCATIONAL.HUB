/**
 * EduHub Pakistan - Core Application Controller
 * Includes Responsive Mobile Drawer Navigation & Icon Interactions
 */

const AppState = {
    currentProvince: "Federal",
    currentBoard: "NUST Islamabad",
    currentGrade: "entrytest",
    currentSubject: "math",
    activeView: "dashboard",
    bookmarks: JSON.parse(localStorage.getItem("eduhub_bookmarks")) || ["note-net-01"],
    testScores: JSON.parse(localStorage.getItem("eduhub_test_scores")) || [
        { subject: "NUST NET Math", score: 5, total: 5, date: "2024-03-20" }
    ],
    quiz: {
        questions: [],
        currentIndex: 0,
        userAnswers: [],
        score: 0,
        timerInterval: null,
        timeRemaining: 300,
        active: false
    },
    activeNoteModal: null
};

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initMobileNav();
    initTopNavDropdowns();
    initDashboard();
    initNotesHub();
    initQuizEngine();
    initPastPapers();
    initAITutor();
    initSearchEngine();
    initProfileStats();
    updateBookmarksWidget();
    updateRecentScoresWidget();
    updateSelectionBadge();
});

/* ==========================================================================
   1. NAVIGATION & MOBILE DRAWER TOGGLE
   ========================================================================== */

function initNavigation() {
    document.querySelectorAll(".nav-link[data-view]").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const viewId = link.getAttribute("data-view");
            switchView(viewId);
            closeMobileNav();
        });
    });

    document.getElementById("btnLogoHome")?.addEventListener("click", () => {
        switchView("dashboard");
        closeMobileNav();
    });
}

function initMobileNav() {
    const toggleBtn = document.getElementById("btnMobileNavToggle");
    const navMenu = document.getElementById("mainNavMenu");
    const backdrop = document.getElementById("mobileNavBackdrop");

    toggleBtn?.addEventListener("click", () => {
        const isOpen = navMenu?.classList.toggle("mobile-open");
        if (isOpen) {
            backdrop?.classList.add("active");
        } else {
            backdrop?.classList.remove("active");
        }
    });

    backdrop?.addEventListener("click", () => {
        closeMobileNav();
    });

    // Mobile dropdown toggle handling
    const boardLink = document.getElementById("dropdownNavBoard");
    const uniLink = document.getElementById("dropdownNavUniversity");

    boardLink?.addEventListener("click", (e) => {
        if (window.innerWidth <= 960) {
            e.stopPropagation();
            boardLink.closest(".nav-item")?.classList.toggle("active-dropdown");
        }
    });

    uniLink?.addEventListener("click", (e) => {
        if (window.innerWidth <= 960) {
            e.stopPropagation();
            uniLink.closest(".nav-item")?.classList.toggle("active-dropdown");
        }
    });
}

function closeMobileNav() {
    const navMenu = document.getElementById("mainNavMenu");
    const backdrop = document.getElementById("mobileNavBackdrop");
    navMenu?.classList.remove("mobile-open");
    backdrop?.classList.remove("active");
    document.querySelectorAll(".nav-item.active-dropdown").forEach(el => el.classList.remove("active-dropdown"));
}

function switchView(viewId) {
    AppState.activeView = viewId;

    document.querySelectorAll(".nav-link[data-view]").forEach(link => {
        if (link.getAttribute("data-view") === viewId) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    document.querySelectorAll(".content-view").forEach(view => {
        view.classList.remove("active");
    });
    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) {
        targetView.classList.add("active");
    }

    if (viewId === "notes") renderNotesHub();
    if (viewId === "pastpapers") renderPastPapers();
    if (viewId === "profile") updateProfileStats();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateSelectionBadge() {
    const label = document.getElementById("selectedBoardLabel");
    if (label) {
        label.textContent = `${AppState.currentBoard} • Target: ${AppState.currentGrade === 'entrytest' ? 'University Entry Test' : AppState.currentGrade + ' Grade'}`;
    }
}

/* ==========================================================================
   2. DROPDOWNS: BOARDS & TOP 20 UNIVERSITIES
   ========================================================================== */

function initTopNavDropdowns() {
    // 1. Board Dropdown
    const boardMenu = document.getElementById("boardDropdownMenu");
    if (boardMenu) {
        boardMenu.innerHTML = "";
        Object.keys(BoardData.provinces).forEach(province => {
            const secTitle = document.createElement("div");
            secTitle.className = "dropdown-section-title";
            secTitle.textContent = province;
            boardMenu.appendChild(secTitle);

            BoardData.provinces[province].forEach(boardName => {
                const btn = document.createElement("button");
                btn.className = "dropdown-item-btn";
                btn.innerHTML = `<span>${boardName}</span> <i class="fa-solid fa-chevron-right"></i>`;

                btn.addEventListener("click", () => {
                    AppState.currentProvince = province;
                    AppState.currentBoard = boardName;
                    AppState.currentGrade = "10th";
                    updateSelectionBadge();
                    showNotification(`Selected Board: ${boardName}`);
                    switchView("notes");
                    closeMobileNav();
                });

                boardMenu.appendChild(btn);
            });
        });
    }

    // 2. Top 20 Universities Dropdown
    const uniMenu = document.getElementById("universityDropdownMenu");
    if (uniMenu) {
        uniMenu.innerHTML = "";
        const secTitle = document.createElement("div");
        secTitle.className = "dropdown-section-title";
        secTitle.textContent = "Top 20 Pakistani Universities";
        uniMenu.appendChild(secTitle);

        BoardData.topUniversities.forEach(uni => {
            const btn = document.createElement("button");
            btn.className = "dropdown-item-btn";
            btn.innerHTML = `
                <div>
                    <div style="font-weight:700;">${uni.name}</div>
                    <div style="font-size:0.75rem; opacity:0.8;">${uni.test}</div>
                </div>
                <i class="fa-solid fa-graduation-cap" style="color:var(--primary-amber); font-size:1.1rem;"></i>
            `;

            btn.addEventListener("click", () => {
                AppState.currentBoard = uni.name;
                AppState.currentGrade = "entrytest";
                updateSelectionBadge();
                showNotification(`Target University: ${uni.name} (${uni.test})`);
                switchView("notes");
                closeMobileNav();
            });

            uniMenu.appendChild(btn);
        });
    }
}

/* ==========================================================================
   3. DASHBOARD RENDERER
   ========================================================================== */

function initDashboard() {
    renderUniversitiesGrid();
    renderProvincesGrid();
    renderGradesGrid();
    renderSubjectsGrid();
}

function renderUniversitiesGrid() {
    const container = document.getElementById("universitiesGridContainer");
    if (!container) return;
    container.innerHTML = "";

    BoardData.topUniversities.slice(0, 8).forEach(uni => {
        const card = document.createElement("div");
        card.className = "university-card";
        
        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:14px;">
                <div class="subject-icon-box" style="width:48px; height:48px; font-size:1.35rem;">
                    <i class="fa-solid fa-building-columns"></i>
                </div>
                <span class="province-badge"><i class="fa-solid fa-location-dot"></i> ${uni.location}</span>
            </div>
            <h3 style="font-size:1.2rem; margin-bottom:6px; color:#ffffff;">${uni.name}</h3>
            <div style="font-size:0.9rem; color:var(--primary-amber); font-weight:800; margin-bottom:10px;">${uni.test}</div>
            <p style="font-size:0.86rem; color:var(--text-muted);">${uni.category}</p>
        `;

        card.addEventListener("click", () => {
            AppState.currentBoard = uni.name;
            AppState.currentGrade = "entrytest";
            updateSelectionBadge();
            switchView("notes");
        });

        container.appendChild(card);
    });
}

function renderProvincesGrid() {
    const container = document.getElementById("provincesGridContainer");
    if (!container) return;
    container.innerHTML = "";

    Object.keys(BoardData.provinces).forEach(provName => {
        const boardsList = BoardData.provinces[provName];
        
        const card = document.createElement("div");
        card.className = "province-card";
        
        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
                <h3 style="font-size:1.25rem;">${provName}</h3>
                <span class="province-badge"><i class="fa-solid fa-layer-group"></i> ${boardsList.length} Boards</span>
            </div>
            <p style="font-size:0.88rem; color:var(--text-muted);">BISE Educational Boards in ${provName}.</p>
            <div class="board-tags-container">
                ${boardsList.map(b => `<span class="board-tag">${b}</span>`).join('')}
            </div>
        `;

        card.addEventListener("click", () => {
            AppState.currentProvince = provName;
            AppState.currentBoard = boardsList[0];
            updateSelectionBadge();
            switchView("notes");
        });

        container.appendChild(card);
    });
}

function renderGradesGrid() {
    const container = document.getElementById("gradesGridContainer");
    if (!container) return;
    container.innerHTML = "";

    BoardData.grades.forEach(grade => {
        const card = document.createElement("div");
        card.className = "grade-card";
        
        card.innerHTML = `
            <div class="subject-icon-box" style="width:48px; height:48px; font-size:1.35rem;">
                <i class="fa-solid fa-graduation-cap"></i>
            </div>
            <div>
                <h4 style="font-size:1.1rem;">${grade.title}</h4>
                <span style="font-size:0.85rem; color:var(--primary-amber); font-weight:800;">${grade.badge}</span>
            </div>
        `;

        card.addEventListener("click", () => {
            AppState.currentGrade = grade.id;
            updateSelectionBadge();
            switchView("notes");
        });

        container.appendChild(card);
    });
}

function renderSubjectsGrid() {
    const container = document.getElementById("subjectsGridContainer");
    if (!container) return;
    container.innerHTML = "";

    BoardData.subjects.forEach(subj => {
        const card = document.createElement("div");
        card.className = "subject-card";
        
        card.innerHTML = `
            <div class="subject-icon-box">
                <i class="fa-solid ${subj.icon}"></i>
            </div>
            <div>
                <h4 style="font-size:1.15rem;">${subj.name}</h4>
                <p style="font-size:0.88rem; color:var(--text-muted);">${subj.chapters} Chapters Available</p>
            </div>
        `;

        card.addEventListener("click", () => {
            AppState.currentSubject = subj.id;
            switchView("notes");
        });

        container.appendChild(card);
    });
}

/* ==========================================================================
   4. STUDY NOTES HUB & READING MODAL
   ========================================================================== */

function initNotesHub() {
    const filterGrade = document.getElementById("filterGradeSelect");
    const filterSubj = document.getElementById("filterSubjectSelect");

    if (filterGrade) filterGrade.addEventListener("change", renderNotesHub);
    if (filterSubj) filterSubj.addEventListener("change", renderNotesHub);

    document.getElementById("btnCloseNoteModal")?.addEventListener("click", closeNoteModal);
    document.getElementById("btnToggleBookmarkModal")?.addEventListener("click", toggleModalBookmark);
    document.getElementById("btnDownloadNoteSim")?.addEventListener("click", simulatePDFDownload);

    renderNotesHub();
}

function renderNotesHub() {
    const container = document.getElementById("notesCardsContainer");
    if (!container) return;

    const gradeFilter = document.getElementById("filterGradeSelect")?.value || "all";
    const subjFilter = document.getElementById("filterSubjectSelect")?.value || "all";

    container.innerHTML = "";

    const filteredNotes = NotesDatabase.filter(note => {
        const matchGrade = gradeFilter === "all" || note.grade === gradeFilter;
        const matchSubj = subjFilter === "all" || note.subject === subjFilter;
        return matchGrade && matchSubj;
    });

    if (filteredNotes.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--text-muted);">
                <i class="fa-solid fa-folder-open" style="font-size: 3.5rem; margin-bottom: 14px; color: var(--primary-amber);"></i>
                <p style="font-size:1.1rem;">No notes matching selected filters. Try switching subjects or grade levels.</p>
            </div>
        `;
        return;
    }

    filteredNotes.forEach(note => {
        const isBookmarked = AppState.bookmarks.includes(note.id);
        const card = document.createElement("div");
        card.className = "note-card";
        
        card.innerHTML = `
            <div>
                <div class="note-card-meta">
                    <span class="province-badge"><i class="fa-solid fa-graduation-cap"></i> ${note.board}</span>
                    <span style="color:var(--text-muted);"><i class="fa-solid fa-download"></i> ${(note.downloads / 1000).toFixed(1)}k</span>
                </div>
                <h3 class="note-title">${note.title}</h3>
                <div class="note-chapter"><i class="fa-solid fa-book-bookmark"></i> ${note.chapter}</div>
                <p style="font-size:0.88rem; color:var(--text-muted);">Author: ${note.author}</p>
            </div>
            <div class="note-card-footer">
                <button class="btn btn-outline btn-sm btn-bookmark-card" data-id="${note.id}">
                    <i class="${isBookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark" style="color: ${isBookmarked ? 'var(--primary-amber)' : 'inherit'};"></i> ${isBookmarked ? 'Saved' : 'Bookmark'}
                </button>
                <button class="btn btn-primary btn-sm btn-read-note" data-id="${note.id}">
                    <i class="fa-solid fa-eye"></i> Read Note
                </button>
            </div>
        `;

        card.querySelector(".btn-read-note").addEventListener("click", () => openNoteModal(note));
        card.querySelector(".btn-bookmark-card").addEventListener("click", () => toggleBookmark(note.id));

        container.appendChild(card);
    });
}

function openNoteModal(note) {
    AppState.activeNoteModal = note;
    document.getElementById("modalNoteBoardTag").innerHTML = `<i class="fa-solid fa-graduation-cap"></i> ${note.board} • ${note.type}`;
    document.getElementById("modalNoteTitle").textContent = note.title;
    
    const body = document.getElementById("modalNoteBody");
    body.innerHTML = note.content;

    if (window.renderMathInElement) {
        window.renderMathInElement(body, {
            delimiters: [
                {left: "$$", right: "$$", display: true},
                {left: "$", right: "$", display: false}
            ]
        });
    }

    const isBookmarked = AppState.bookmarks.includes(note.id);
    const btnBm = document.getElementById("btnToggleBookmarkModal");
    if (btnBm) {
        btnBm.innerHTML = `<i class="${isBookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i> ${isBookmarked ? 'Remove Bookmark' : 'Bookmark Note'}`;
    }

    document.getElementById("noteReaderModal").classList.add("active");
}

function closeNoteModal() {
    document.getElementById("noteReaderModal").classList.remove("active");
}

function toggleBookmark(noteId) {
    const index = AppState.bookmarks.indexOf(noteId);
    if (index > -1) {
        AppState.bookmarks.splice(index, 1);
        showNotification("Note removed from saved bookmarks.");
    } else {
        AppState.bookmarks.push(noteId);
        showNotification("Note saved to bookmarks!");
    }
    localStorage.setItem("eduhub_bookmarks", JSON.stringify(AppState.bookmarks));
    renderNotesHub();
    updateBookmarksWidget();
}

function toggleModalBookmark() {
    if (AppState.activeNoteModal) {
        toggleBookmark(AppState.activeNoteModal.id);
        openNoteModal(AppState.activeNoteModal);
    }
}

function simulatePDFDownload() {
    showNotification("Generating & downloading PDF study material...");
}

/* ==========================================================================
   5. INTERACTIVE MCQ PRACTICE TEST ENGINE
   ========================================================================== */

function initQuizEngine() {
    document.getElementById("btnStartQuiz")?.addEventListener("click", startPracticeQuiz);
    document.getElementById("btnQuizNext")?.addEventListener("click", nextQuizQuestion);
    document.getElementById("btnQuizPrev")?.addEventListener("click", prevQuizQuestion);
    document.getElementById("btnCloseResultModal")?.addEventListener("click", () => {
        document.getElementById("quizResultModal").classList.remove("active");
        switchView("tests");
    });
}

function startPracticeQuiz() {
    const subj = document.getElementById("quizSubjectSelect").value;
    const grade = document.getElementById("quizGradeSelect").value;
    const timerSecs = parseInt(document.getElementById("quizTimerSelect").value, 10);

    let questions = MCQQuestionBank.filter(q => q.subject === subj && q.grade === grade);
    if (questions.length === 0) {
        questions = MCQQuestionBank.filter(q => q.subject === subj);
    }
    if (questions.length === 0) {
        questions = MCQQuestionBank;
    }

    AppState.quiz = {
        questions: questions,
        currentIndex: 0,
        userAnswers: new Array(questions.length).fill(null),
        score: 0,
        timerInterval: null,
        timeRemaining: timerSecs,
        active: true
    };

    document.getElementById("quizConfigPanel").style.display = "none";
    document.getElementById("quizRunnerBox").style.display = "block";

    if (timerSecs > 0) {
        startQuizTimer();
    } else {
        document.getElementById("quizTimerDisplay").style.display = "none";
    }

    renderCurrentQuizQuestion();
}

function startQuizTimer() {
    document.getElementById("quizTimerDisplay").style.display = "inline-flex";
    if (AppState.quiz.timerInterval) clearInterval(AppState.quiz.timerInterval);

    AppState.quiz.timerInterval = setInterval(() => {
        AppState.quiz.timeRemaining--;
        updateTimerDisplay();

        if (AppState.quiz.timeRemaining <= 0) {
            clearInterval(AppState.quiz.timerInterval);
            finishQuiz();
        }
    }, 1000);

    updateTimerDisplay();
}

function updateTimerDisplay() {
    const m = Math.floor(AppState.quiz.timeRemaining / 60);
    const s = AppState.quiz.timeRemaining % 60;
    const str = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    document.getElementById("quizTimeRemaining").textContent = str;
}

function renderCurrentQuizQuestion() {
    const quiz = AppState.quiz;
    const q = quiz.questions[quiz.currentIndex];

    document.getElementById("quizSubjectBadge").textContent = `${q.subject.toUpperCase()} • ${q.grade === 'entrytest' ? 'University Entry Test' : q.grade + ' Class'} (${q.board})`;
    document.getElementById("quizQuestionNumberTitle").textContent = `Question ${quiz.currentIndex + 1} of ${quiz.questions.length}`;

    const progress = ((quiz.currentIndex + 1) / quiz.questions.length) * 100;
    document.getElementById("quizProgressBarFill").style.width = `${progress}%`;

    document.getElementById("quizQuestionText").textContent = q.question;

    const optionsContainer = document.getElementById("quizOptionsList");
    optionsContainer.innerHTML = "";

    const userSelected = quiz.userAnswers[quiz.currentIndex];

    q.options.forEach((optText, optIdx) => {
        const optionCard = document.createElement("div");
        optionCard.className = "option-card";
        
        const letters = ["A", "B", "C", "D"];
        
        let stateClass = "";
        if (userSelected !== null) {
            if (optIdx === q.correct) stateClass = "correct";
            else if (optIdx === userSelected) stateClass = "wrong";
        }

        if (stateClass) optionCard.classList.add(stateClass);

        optionCard.innerHTML = `
            <div class="option-letter">${letters[optIdx]}</div>
            <div style="flex:1; font-weight:600;">${optText}</div>
        `;

        optionCard.addEventListener("click", () => {
            if (quiz.userAnswers[quiz.currentIndex] === null) {
                quiz.userAnswers[quiz.currentIndex] = optIdx;
                renderCurrentQuizQuestion();
            }
        });

        optionsContainer.appendChild(optionCard);
    });

    const expBox = document.getElementById("quizExplanationBox");
    if (userSelected !== null) {
        expBox.style.display = "block";
        document.getElementById("quizExplanationContent").textContent = q.explanation;
    } else {
        expBox.style.display = "none";
    }
}

function nextQuizQuestion() {
    const quiz = AppState.quiz;
    if (quiz.currentIndex < quiz.questions.length - 1) {
        quiz.currentIndex++;
        renderCurrentQuizQuestion();
    } else {
        finishQuiz();
    }
}

function prevQuizQuestion() {
    const quiz = AppState.quiz;
    if (quiz.currentIndex > 0) {
        quiz.currentIndex--;
        renderCurrentQuizQuestion();
    }
}

function finishQuiz() {
    if (AppState.quiz.timerInterval) clearInterval(AppState.quiz.timerInterval);

    const quiz = AppState.quiz;
    let score = 0;

    quiz.questions.forEach((q, idx) => {
        if (quiz.userAnswers[idx] === q.correct) {
            score++;
        }
    });

    const resultObj = {
        subject: quiz.questions[0]?.subject.toUpperCase() || "General",
        score: score,
        total: quiz.questions.length,
        date: new Date().toISOString().split("T")[0]
    };

    AppState.testScores.unshift(resultObj);
    localStorage.setItem("eduhub_test_scores", JSON.stringify(AppState.testScores));

    document.getElementById("resultScoreDisplay").textContent = `${score} / ${quiz.questions.length}`;
    document.getElementById("resultFeedbackMsg").textContent = score === quiz.questions.length 
        ? "Perfect Score! Outstanding preparation for Entry Tests & Board Exams!"
        : `You scored ${Math.round((score / quiz.questions.length) * 100)}%. Review solution explanations to improve!`;

    document.getElementById("quizResultModal").classList.add("active");

    document.getElementById("quizRunnerBox").style.display = "none";
    document.getElementById("quizConfigPanel").style.display = "block";

    updateRecentScoresWidget();
    updateProfileStats();
}

/* ==========================================================================
   6. PAST PAPERS ARCHIVE
   ========================================================================== */

function initPastPapers() {
    renderPastPapers();
}

function renderPastPapers() {
    const container = document.getElementById("pastPapersContainer");
    if (!container) return;
    container.innerHTML = "";

    PastPapersDatabase.forEach(paper => {
        const card = document.createElement("div");
        card.className = "note-card";
        
        card.innerHTML = `
            <div>
                <div class="note-card-meta">
                    <span class="province-badge"><i class="fa-solid fa-graduation-cap"></i> ${paper.board}</span>
                    <span style="color:var(--primary-amber); font-weight:800;">Year ${paper.year}</span>
                </div>
                <h3 class="note-title">${paper.subject.toUpperCase()} - ${paper.grade === 'entrytest' ? 'Entry Test' : paper.grade + ' Class'}</h3>
                <div class="note-chapter"><i class="fa-solid fa-file-pdf"></i> ${paper.type} (${paper.group})</div>
                <p style="font-size:0.85rem; color:var(--text-muted);">Size: ${paper.fileSize}</p>
            </div>
            <div class="note-card-footer">
                <button class="btn btn-outline btn-sm btn-preview-paper">
                    <i class="fa-solid fa-eye"></i> View Paper
                </button>
                <button class="btn btn-primary btn-sm btn-dl-paper">
                    <i class="fa-solid fa-download"></i> Download
                </button>
            </div>
        `;

        card.querySelector(".btn-preview-paper").addEventListener("click", () => {
            showNotification(`Loading ${paper.board} (${paper.year}) paper preview...`);
        });

        card.querySelector(".btn-dl-paper").addEventListener("click", () => {
            showNotification(`Downloading ${paper.board} ${paper.subject} past paper PDF...`);
        });

        container.appendChild(card);
    });
}

/* ==========================================================================
   7. AI TUTOR CHATBOT ENGINE & FULL SCREEN STUDIO
   ========================================================================== */

function initAITutor() {
    const sendBtn = document.getElementById("btnSendAIChat");
    const chatInput = document.getElementById("aiChatInput");

    sendBtn?.addEventListener("click", () => handleAITutorMessage("aiChatInput", "aiChatMessages"));
    chatInput?.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleAITutorMessage("aiChatInput", "aiChatMessages");
    });

    document.querySelectorAll(".prompt-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const promptText = btn.getAttribute("data-prompt");
            if (chatInput) chatInput.value = promptText;
            handleAITutorMessage("aiChatInput", "aiChatMessages");
        });
    });

    const btnExpand = document.getElementById("btnExpandAIStudio");
    const btnCloseStudio = document.getElementById("btnCloseAIStudioModal");
    const btnSendStudio = document.getElementById("btnSendAIStudio");
    const studioInput = document.getElementById("aiStudioInput");

    btnExpand?.addEventListener("click", () => {
        document.getElementById("aiStudioModal")?.classList.add("active");
    });

    btnCloseStudio?.addEventListener("click", () => {
        document.getElementById("aiStudioModal")?.classList.remove("active");
    });

    btnSendStudio?.addEventListener("click", () => handleAITutorMessage("aiStudioInput", "aiStudioMessages"));
    studioInput?.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleAITutorMessage("aiStudioInput", "aiStudioMessages");
    });
}

function handleAITutorMessage(inputId, containerId) {
    const input = document.getElementById(inputId);
    const query = input?.value.trim();
    if (!query) return;

    appendChatMessage(query, "user", containerId);
    input.value = "";

    setTimeout(() => {
        const responseHTML = generateAITutorResponse(query);
        appendChatMessage(responseHTML, "ai", containerId);
    }, 500);
}

function appendChatMessage(htmlContent, sender, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerHTML = htmlContent;

    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;

    if (sender === "ai" && window.renderMathInElement) {
        window.renderMathInElement(bubble, {
            delimiters: [
                {left: "$$", right: "$$", display: true},
                {left: "$", right: "$", display: false}
            ]
        });
    }
}

function generateAITutorResponse(query) {
    const lower = query.toLowerCase();

    for (const p of AITutorKnowledge.presets) {
        if (lower.includes(p.topic.toLowerCase()) || lower.includes(p.query.toLowerCase())) {
            return p.response;
        }
    }

    if (lower.includes("net") || lower.includes("nust")) {
        return AITutorKnowledge.presets[0].response;
    }
    if (lower.includes("mdcat") || lower.includes("medical")) {
        return AITutorKnowledge.presets[1].response;
    }
    if (lower.includes("newton") || lower.includes("force")) {
        return AITutorKnowledge.presets[2].response;
    }
    if (lower.includes("quadratic") || lower.includes("equation")) {
        return AITutorKnowledge.presets[3].response;
    }

    return `
        <strong>Pakistani Board & University AI Tutor:</strong><br>
        Great question regarding <em>"${query}"</em> for <strong>${AppState.currentBoard}</strong>!<br><br>
        In both BISE Board Exams & University Entry Tests (NUST NET / MDCAT / ECAT), mastering textbook concepts and applying formula shortcuts guarantees top performance.
    `;
}

/* ==========================================================================
   8. HERO SEARCH & SUGGESTIONS
   ========================================================================== */

function initSearchEngine() {
    const input = document.getElementById("heroSearchInput");
    const suggestionsBox = document.getElementById("searchSuggestions");
    const btnSearch = document.getElementById("btnHeroSearch");

    input?.addEventListener("input", (e) => {
        const q = e.target.value.toLowerCase().trim();
        if (q.length < 2) {
            suggestionsBox.style.display = "none";
            return;
        }

        const matches = NotesDatabase.filter(n => 
            n.title.toLowerCase().includes(q) || 
            n.chapter.toLowerCase().includes(q) || 
            n.board.toLowerCase().includes(q)
        );

        if (matches.length > 0) {
            suggestionsBox.innerHTML = matches.map(m => `
                <div class="suggestion-item" data-id="${m.id}">
                    <div>
                        <div class="suggestion-title" style="font-weight:700; color:#fff;">${m.title}</div>
                        <div style="font-size:0.8rem; color:var(--text-muted);">${m.chapter}</div>
                    </div>
                    <span class="province-badge"><i class="fa-solid fa-graduation-cap"></i> ${m.board}</span>
                </div>
            `).join('');

            suggestionsBox.querySelectorAll(".suggestion-item").forEach(item => {
                item.addEventListener("click", () => {
                    const noteId = item.getAttribute("data-id");
                    const noteObj = NotesDatabase.find(n => n.id === noteId);
                    if (noteObj) openNoteModal(noteObj);
                    suggestionsBox.style.display = "none";
                });
            });

            suggestionsBox.style.display = "block";
        } else {
            suggestionsBox.style.display = "none";
        }
    });

    btnSearch?.addEventListener("click", () => {
        switchView("notes");
    });
}

/* ==========================================================================
   9. SIDEBAR WIDGETS & PROFILE STATS
   ========================================================================== */

function updateBookmarksWidget() {
    const list = document.getElementById("sidebarBookmarkList");
    const countBadge = document.getElementById("bookmarkWidgetCount");
    if (!list) return;

    if (countBadge) countBadge.textContent = `${AppState.bookmarks.length} Items`;

    if (AppState.bookmarks.length === 0) {
        list.innerHTML = `<li style="font-size:0.88rem; color:var(--text-dim); text-align:center; padding:14px 0;">No bookmarked notes yet.</li>`;
        return;
    }

    list.innerHTML = "";
    AppState.bookmarks.forEach(id => {
        const note = NotesDatabase.find(n => n.id === id);
        if (note) {
            const li = document.createElement("li");
            li.className = "bookmark-item";
            li.innerHTML = `
                <span class="bookmark-title">${note.title}</span>
                <i class="fa-solid fa-chevron-right"></i>
            `;
            li.addEventListener("click", () => openNoteModal(note));
            list.appendChild(li);
        }
    });
}

function updateRecentScoresWidget() {
    const list = document.getElementById("sidebarRecentTestsList");
    if (!list) return;

    if (AppState.testScores.length === 0) {
        list.innerHTML = `<div style="font-size:0.88rem; color:var(--text-dim); text-align:center; padding:10px 0;">No past test scores recorded yet.</div>`;
        return;
    }

    list.innerHTML = "";
    AppState.testScores.slice(0, 3).forEach(score => {
        const div = document.createElement("div");
        div.className = "recent-test-item";
        div.innerHTML = `
            <div>
                <strong style="color:#ffffff;">${score.subject}</strong>
                <div style="font-size:0.78rem; color:var(--text-muted);">${score.date}</div>
            </div>
            <span style="color:var(--primary-amber); font-weight:800;">${score.score}/${score.total}</span>
        `;
        list.appendChild(div);
    });
}

function initProfileStats() {
    updateProfileStats();
}

function updateProfileStats() {
    const statTests = document.getElementById("statTestsTaken");
    const statAvg = document.getElementById("statAvgScore");
    const statBm = document.getElementById("statBookmarksCount");

    if (statTests) statTests.textContent = AppState.testScores.length;
    if (statBm) statBm.textContent = AppState.bookmarks.length;

    if (statAvg && AppState.testScores.length > 0) {
        let totalPct = 0;
        AppState.testScores.forEach(s => {
            totalPct += (s.score / s.total) * 100;
        });
        const avg = Math.round(totalPct / AppState.testScores.length);
        statAvg.textContent = `${avg}%`;
    }
}

/* Toast Notifications */
function showNotification(msg) {
    let toast = document.getElementById("appToastNotification");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "appToastNotification";
        toast.style.cssText = `
            position: fixed;
            bottom: 24px;
            right: 24px;
            background: #1a1a1a;
            border: 2px solid var(--primary-amber);
            color: #ffffff;
            padding: 14px 22px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.8);
            font-size: 0.95rem;
            font-weight: 700;
            z-index: 3000;
            transition: all 0.3s ease;
        `;
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = "1";
    
    setTimeout(() => {
        toast.style.opacity = "0";
    }, 2800);
}
