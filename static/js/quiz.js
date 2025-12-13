(function() {
    let questions = [];
    let houses = [];
    let traits = [];
    let currentQuestion = 0;
    let answers = {};
    let traitScores = {};

    Promise.all([
        fetch('/data/questions.json').then(r => r.json()),
        fetch('/data/houses.json').then(r => r.json()),
        fetch('/data/traits.json').then(r => r.json())
    ]).then(([q, h, t]) => {
        questions = q;
        houses = h.houses;
        traits = t.traits;
        
        traits.forEach(trait => {
            traitScores[trait.id] = 0;
        });
        
        renderQuestion();
        document.getElementById('quiz-nav').style.display = 'flex';
    });

    function renderQuestion() {
        const q = questions[currentQuestion];
        const content = document.getElementById('quiz-content');
        
        content.innerHTML = `
            <div class="quiz-question">
                <p class="question-number">Q${String(currentQuestion + 1).padStart(2, '0')}</p>
                <p class="question-text">${q.question}</p>
            </div>
            <div class="quiz-options">
                ${q.options.map((opt, i) => `
                    <button class="quiz-option ${answers[q.id] === opt.id ? 'selected' : ''}" 
                            data-key="${opt.id.toUpperCase()}"
                            data-option-id="${opt.id}"
                            data-question-id="${q.id}">
                        ${opt.label}
                    </button>
                `).join('')}
            </div>
        `;
        
        content.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', selectOption);
        });
        
        updateProgress();
        updateNavButtons();
    }

    function selectOption(e) {
        const btn = e.currentTarget;
        const questionId = btn.dataset.questionId;
        const optionId = btn.dataset.optionId;
        
        document.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        
        answers[questionId] = optionId;
        
        updateNavButtons();
    }

    function updateProgress() {
        const progress = ((currentQuestion + 1) / questions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
        document.getElementById('progress-label').textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
        document.getElementById('progress-percent').textContent = `${Math.round(progress)}%`;
    }

    function updateNavButtons() {
        const prevBtn = document.getElementById('btn-prev');
        const nextBtn = document.getElementById('btn-next');
        const q = questions[currentQuestion];
        
        prevBtn.disabled = currentQuestion === 0;
        nextBtn.disabled = !answers[q.id];
        
        if (currentQuestion === questions.length - 1) {
            nextBtn.textContent = 'See Results →';
        } else {
            nextBtn.textContent = 'Next →';
        }
    }

    document.getElementById('btn-prev').addEventListener('click', () => {
        if (currentQuestion > 0) {
            currentQuestion--;
            renderQuestion();
        }
    });

    document.getElementById('btn-next').addEventListener('click', () => {
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            renderQuestion();
        } else {
            calculateResults();
        }
    });

    function calculateResults() {
        traits.forEach(trait => {
            traitScores[trait.id] = 0;
        });
        
        questions.forEach(q => {
            const answerId = answers[q.id];
            if (answerId) {
                const option = q.options.find(o => o.id === answerId);
                if (option && option.effects) {
                    Object.entries(option.effects).forEach(([trait, value]) => {
                        traitScores[trait] = (traitScores[trait] || 0) + value;
                    });
                }
            }
        });
        
        let bestHouse = null;
        let bestScore = -Infinity;
        
        houses.forEach(house => {
            let score = 0;
            Object.entries(house.weights).forEach(([trait, weight]) => {
                score += (traitScores[trait] || 0) * weight;
            });
            
            if (score > bestScore) {
                bestScore = score;
                bestHouse = house;
            }
        });
        
        const results = {
            house: bestHouse,
            traits: traitScores,
            answers: answers
        };
        
        localStorage.setItem('sortingScrollResults', JSON.stringify(results));
        window.location.href = '/results/';
    }
})();
