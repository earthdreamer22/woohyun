// 신우현의 홈페이지 - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // 네비게이션 햄버거 메뉴
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('mobile-active');
            hamburger.classList.toggle('active');
        });
    }

    // 부드러운 스크롤
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 페이지 로딩 애니메이션
    const cards = document.querySelectorAll('.card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // iframe 로딩 상태 관리
    const iframes = document.querySelectorAll('iframe');
    iframes.forEach(iframe => {
        iframe.addEventListener('load', function() {
            const loader = this.parentElement.querySelector('.loading');
            if (loader) {
                loader.style.display = 'none';
            }
        });
    });

    initializeHanjaLearning();
    initializeQuizSelector();
});

// 외부 링크 열기 함수
function openExternalLink(url) {
    window.open(url, '_blank', 'noopener,noreferrer');
}

// 페이지별 특별 기능
function initializePageFeatures() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'baseball.html':
            initializeBaseballPage();
            break;
        case 'baduk.html':
            initializeBadukPage();
            break;
        case 'game.html':
            initializeGamePage();
            break;
        case 'game2.html':
            initializeGame2Page();
            break;
        case 'moon.html':
            initializeMoonPage();
            break;
        case 'katakana-speed.html':
            initializeKatakanaPage();
            break;
        case 'alphabet-speed.html':
            initializeAlphabetPage();
            break;
        default:
            break;
    }
}

function initializeBaseballPage() {
    console.log('프로야구 페이지 초기화');
    // 야구 관련 특별 기능이 필요하면 여기에 추가
}

function initializeBadukPage() {
    console.log('바둑 페이지 초기화');
    // 바둑 관련 특별 기능이 필요하면 여기에 추가
}

function initializeGamePage() {
    console.log('게임 페이지 초기화');
    // 폭탄찾기 관련 추가 기능이 필요하면 여기에 작성
}

function initializeGame2Page() {
    console.log('게임2 페이지 초기화');
    // 캡틴 로저스 관련 특별 기능이 필요하면 여기에 추가
}

function initializeMoonPage() {
    console.log('달 정보 페이지 초기화');
    // moon.html 전용 동작은 js/moon.js에서 처리합니다.
}

function initializeKatakanaPage() {
    console.log('가타카나 스피드 페이지 초기화');
    // 주 기능은 js/katakana-speed.js에서 처리합니다.
}

function initializeAlphabetPage() {
    console.log('알파벳 스피드 페이지 초기화');
    // 주 기능은 js/alphabet-speed.js에서 처리합니다.
}

function initializeHanjaLearning() {
    const learnSection = document.querySelector('.learn-section');
    if (!learnSection) {
        return;
    }

    const courseDataSet = window.HANJA_COURSES || {};
    const toggleButton = learnSection.querySelector('.toggle-meaning');
    if (toggleButton) {
        toggleButton.addEventListener('click', function() {
            const isActive = learnSection.classList.toggle('test-mode');
            toggleButton.setAttribute('aria-pressed', String(isActive));
            toggleButton.textContent = isActive ? '뜻 보이기' : '뜻 숨기기';
        });
    }

    const courseSections = learnSection.querySelectorAll('.course-section');
    courseSections.forEach(section => {
        const courseKey = section.dataset.course;
        const data = courseDataSet[courseKey] || [];
        const grid = section.querySelector('.hanja-card-grid');
        let cards = Array.from(section.querySelectorAll('.hanja-card'));

        if (grid && cards.length === 0 && data.length > 0) {
            cards = renderHanjaCards(grid, data);
        }

        cards.forEach((card, index) => {
            card.dataset.week = Math.ceil((index + 1) / 25);
        });

        const cardData = data.length > 0 ? data : cards.map(card => ({
            char: card.querySelector('.hanja-char')?.textContent.trim() || '',
            reading: card.querySelector('.hanja-reading')?.textContent.trim() || '',
            meaning: card.querySelector('.hanja-meaning')?.textContent.trim() || ''
        })).filter(item => item.char && item.meaning);

        const weekMap = new Map();
        data.forEach((item, index) => {
            weekMap.set(item.char, Math.ceil((index + 1) / 25));
        });

        const quizzes = section.querySelectorAll('.quiz-card');
        quizzes.forEach(quiz => initializeHanjaQuiz(quiz, cardData, weekMap, courseKey));
    });
}

function initializeQuizSelector() {
    const selector = document.querySelector('.quiz-selector');
    if (!selector) {
        return;
    }

    const buttons = Array.from(selector.querySelectorAll('.quiz-selector-btn'));
    const panels = Array.from(document.querySelectorAll('.quiz-panel'));

    const activate = (target) => {
        buttons.forEach(btn => {
            btn.classList.toggle('is-active', btn.dataset.target === target);
        });
        panels.forEach(panel => {
            panel.classList.toggle('is-active', panel.dataset.quizId === target);
        });
    };

    buttons.forEach(button => {
        button.addEventListener('click', () => activate(button.dataset.target));
    });

    const initial = buttons.find(btn => btn.classList.contains('is-active')) || buttons[0];
    if (initial) {
        activate(initial.dataset.target);
    }
}

function initializeHanjaQuiz(quizElement, cardData, weekMap, courseKey) {
    const questionEl = quizElement.querySelector('.quiz-question');
    const optionsEl = quizElement.querySelector('.quiz-options');
    const feedbackEl = quizElement.querySelector('.quiz-feedback');
    const resultEl = quizElement.querySelector('.quiz-result');
    const nextButton = quizElement.querySelector('.quiz-next');
    const quizType = quizElement.dataset.quiz;

    if (!questionEl || !optionsEl || !feedbackEl || !nextButton || !resultEl || cardData.length === 0) {
        return;
    }

    const state = {
        index: 0,
        correct: 0,
        total: 10,
        answered: false
    };

    const renderQuestion = () => {
        feedbackEl.textContent = '';
        optionsEl.innerHTML = '';
        resultEl.textContent = '';
        resultEl.classList.remove('is-visible');
        state.answered = false;

        if (state.index >= state.total) {
            const wrong = state.total - state.correct;
            resultEl.textContent = `결과: ${state.correct}개 맞음 / ${wrong}개 틀림`;
            resultEl.classList.add('is-visible');
            nextButton.textContent = '다시 시작';
            return;
        }

        nextButton.textContent = `다음 문제 (${state.index + 1}/${state.total})`;

        if (quizType === 'match') {
            const item = pickRandom(cardData, 1)[0];
            const options = buildOptions(cardData, item, 'char');
            questionEl.textContent = `뜻: ${item.meaning} (${item.reading})`;

            options.forEach(option => {
                createQuizOptionCard(optionsEl, option, option.char === item.char, feedbackEl, state, 'hanja', weekMap, courseKey);
            });
            return;
        }

        if (quizType === 'reverse') {
            const item = pickRandom(cardData, 1)[0];
            const options = buildOptions(cardData, item, 'char');
            questionEl.innerHTML = `<span class="quiz-char">${item.char}</span>뜻과 음독을 골라요.`;

            options.forEach(option => {
                createQuizOptionCard(optionsEl, option, option.char === item.char, feedbackEl, state, 'meaning', weekMap, courseKey);
            });
        }
    };

    nextButton.addEventListener('click', () => {
        if (state.index >= state.total) {
            state.index = 0;
            state.correct = 0;
            renderQuestion();
            return;
        }

        if (!state.answered) {
            feedbackEl.textContent = '먼저 하나를 골라주세요.';
            return;
        }

        state.index += 1;
        renderQuestion();
    });
    renderQuestion();
}

function buildOptions(data, correctItem, key) {
    const pool = data.filter(item => item[key] !== correctItem[key]);
    const choices = pickRandom(pool, 3);
    const options = [...choices, correctItem];
    return options.sort(() => Math.random() - 0.5);
}

function createQuizOptionCard(container, item, isCorrect, feedbackEl, state, type, weekMap, courseKey) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-option quiz-option-card hanja-card';
    const weekValue = weekMap?.get(item.char);
    if (weekValue) {
        button.dataset.week = weekValue;
    }
    if (courseKey) {
        button.dataset.course = courseKey;
    }

    const gradeClass = item.grade === '8급' ? 'grade-8' : 'grade-7';
    if (type === 'hanja') {
        button.innerHTML = `
            <span class="grade-tag ${gradeClass}">${item.grade}</span>
            <span class="hanja-char">${item.char}</span>
        `;
    } else {
        button.innerHTML = `
            <span class="grade-tag ${gradeClass}">${item.grade}</span>
            <span class="quiz-meaning">${formatMeaning(item)}</span>
        `;
    }

    button.addEventListener('click', () => {
        const buttons = container.querySelectorAll('.quiz-option');
        buttons.forEach(btn => btn.disabled = true);
        state.answered = true;
        if (isCorrect) {
            state.correct += 1;
        }
        button.classList.add(isCorrect ? 'correct' : 'wrong');
        feedbackEl.textContent = isCorrect ? '정답이에요!' : '다시 한번 생각해볼까요?';
    });
    container.appendChild(button);
}

function pickRandom(list, count) {
    const copy = [...list];
    const results = [];
    while (copy.length > 0 && results.length < count) {
        const index = Math.floor(Math.random() * copy.length);
        results.push(copy.splice(index, 1)[0]);
    }
    return results;
}

function renderHanjaCards(grid, data) {
    const fragment = document.createDocumentFragment();
    const cards = data.map(item => {
        const card = document.createElement('div');
        card.className = 'hanja-card';
        card.innerHTML = `
            <span class="grade-tag ${item.grade === '8급' ? 'grade-8' : 'grade-7'}">${item.grade}</span>
            <span class="hanja-char">${item.char}</span>
            <span class="hanja-reading">${item.reading}</span>
            <span class="hanja-meaning">${item.meaning}</span>
        `;
        fragment.appendChild(card);
        return card;
    });

    grid.appendChild(fragment);
    return cards;
}

function formatMeaning(item) {
    return `${item.meaning} (${item.reading})`;
}

// 페이지 로드 완료 후 초기화
window.addEventListener('load', function() {
    initializePageFeatures();
    
    // 모든 이미지 로딩 완료 후 애니메이션 시작
    const images = document.querySelectorAll('img');
    let loadedImages = 0;
    
    if (images.length === 0) {
        document.body.classList.add('loaded');
        return;
    }
    
    images.forEach(img => {
        if (img.complete) {
            loadedImages++;
        } else {
            img.addEventListener('load', () => {
                loadedImages++;
                if (loadedImages === images.length) {
                    document.body.classList.add('loaded');
                }
            });
        }
    });
    
    if (loadedImages === images.length) {
        document.body.classList.add('loaded');
    }
});

// 에러 처리
window.addEventListener('error', function(e) {
    console.error('페이지 오류:', e.error);
});

// 반응형 네비게이션 개선
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    
    navLinks.classList.toggle('mobile-active');
    hamburger.classList.toggle('active');
}

// 모바일에서 메뉴 링크 클릭 시 메뉴 닫기
document.addEventListener('click', function(e) {
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    const isNavLink = e.target.closest('.nav-links a');
    const isHamburger = e.target.closest('.hamburger');
    
    if (isNavLink && navLinks.classList.contains('mobile-active')) {
        navLinks.classList.remove('mobile-active');
        hamburger.classList.remove('active');
    } else if (!isHamburger && !e.target.closest('.nav-links')) {
        navLinks.classList.remove('mobile-active');
        hamburger.classList.remove('active');
    }
});
