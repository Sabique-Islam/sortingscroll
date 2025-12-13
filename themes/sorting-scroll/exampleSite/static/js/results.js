(function() {
    const resultsData = localStorage.getItem('sortingScrollResults');
    
    if (!resultsData) {
        document.getElementById('results-content').innerHTML = `
            <div class="text-center" style="padding: 4rem 0;">
                <p class="text-muted mb-2">No results found. Take the quiz first.</p>
                <a href="/quiz/" class="btn btn-primary">Start Quiz</a>
            </div>
        `;
        document.getElementById('card-export-section').style.display = 'none';
        return;
    }
    
    const results = JSON.parse(resultsData);
    const house = results.house;
    const traits = results.traits;
    
    const maxTraitValue = Math.max(...Object.values(traits), 1);
    
    // Render main results
    document.getElementById('results-content').innerHTML = `
        <div class="result-reveal">
            <p class="result-label">The scroll has spoken</p>
            <h1>You belong to...</h1>
        </div>
        
        <div class="house-result-card" style="--gradient-from: ${house.gradient.from}; --gradient-to: ${house.gradient.to}; --accent: ${house.gradient.accent};">
            <div class="result-glow"></div>
            <div class="result-content">
                <div class="result-badge">
                    <img src="${house.badge}" alt="${house.name} badge" onerror="this.parentElement.innerHTML='<span class=\\'badge-placeholder\\'>⬡</span>'">
                </div>
                <h2 class="result-name">${house.name}</h2>
                <p class="result-tagline">"${house.tagline}"</p>
                <p class="result-description">${house.description}</p>
            </div>
        </div>
        
        <div class="traits-section">
            <h3 class="section-title">Your Trait Breakdown</h3>
            <div class="traits-grid">
                ${Object.entries(traits)
                    .sort((a, b) => b[1] - a[1])
                    .map(([trait, value]) => `
                        <div class="trait-item">
                            <div class="trait-header">
                                <span class="trait-name">${capitalize(trait)}</span>
                                <span class="trait-value">${value}</span>
                            </div>
                            <div class="trait-bar">
                                <div class="trait-fill" style="width: ${Math.max((value / maxTraitValue) * 100, 5)}%; background: ${house.gradient.accent};"></div>
                            </div>
                        </div>
                    `).join('')}
            </div>
        </div>
        
        <div class="result-actions">
            <a href="/quiz/" class="btn">Retake Quiz</a>
            <a href="/houses/" class="btn">View All Houses</a>
            <button class="btn btn-primary" onclick="shareResult()">Share Result</button>
        </div>
    `;
    
    // Initialize Card Export Section
    initCardExporter(house, traits);
    
    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
})();

// ============================================
// Card Export System
// ============================================
function initCardExporter(house, traits) {
    const themes = {
        midnight: { name: 'Midnight', bgFrom: '#0a0a1a', bgTo: '#1a1a2e', textPrimary: '#ffffff', textSecondary: 'rgba(255,255,255,0.7)' },
        obsidian: { name: 'Obsidian', bgFrom: '#000000', bgTo: '#1a1a1a', textPrimary: '#ffffff', textSecondary: 'rgba(255,255,255,0.6)' },
        parchment: { name: 'Parchment', bgFrom: '#f5f0e6', bgTo: '#e8e0d0', textPrimary: '#2a2520', textSecondary: 'rgba(42,37,32,0.7)' },
        aurora: { name: 'Aurora', bgFrom: '#0f0c29', bgTo: '#302b63', textPrimary: '#ffffff', textSecondary: 'rgba(255,255,255,0.75)' },
        forest: { name: 'Forest', bgFrom: '#0a1a0f', bgTo: '#1a2f1f', textPrimary: '#e8f5e9', textSecondary: 'rgba(232,245,233,0.7)' },
        crimson: { name: 'Crimson', bgFrom: '#1a0a0a', bgTo: '#2e1a1a', textPrimary: '#fff5f5', textSecondary: 'rgba(255,245,245,0.7)' },
        ocean: { name: 'Ocean', bgFrom: '#0a1a2a', bgTo: '#1a2a3e', textPrimary: '#f0f8ff', textSecondary: 'rgba(240,248,255,0.7)' },
        custom: { name: 'Custom', bgFrom: '#1a1a2a', bgTo: '#0a0a15', textPrimary: '#ffffff', textSecondary: 'rgba(255,255,255,0.7)' }
    };
    
    let currentTheme = 'midnight';
    let customColors = { bgFrom: '#1a1a2a', bgTo: '#0a0a15', textPrimary: '#ffffff', textSecondary: 'rgba(255,255,255,0.7)' };
    let userData = { name: '', club: '' };
    
    const houseGradient = house.gradient || { from: '#1a1a2a', to: '#0a0a15', accent: '#6a6a9a' };
    const topTraits = Object.entries(traits).sort(([,a], [,b]) => b - a).slice(0, 3).map(([t]) => t);
    
    // Render export section
    const container = document.getElementById('card-export-section');
    container.innerHTML = `
        <div class="export-section">
            <h3 class="export-title"><i data-lucide="palette" class="icon"></i> Create Your Card</h3>
            
            <div class="export-layout">
                <div class="preview-wrapper">
                    <div id="export-card" class="export-card"></div>
                </div>
                
                <div class="export-controls">
                    <div class="control-group">
                        <label class="control-label">Theme</label>
                        <div class="theme-grid" id="theme-grid"></div>
                    </div>
                    
                    <div class="control-group" id="custom-colors-panel" style="display: none;">
                        <label class="control-label">Custom Colors</label>
                        <div class="color-inputs">
                            <div class="color-input">
                                <label>Background Start</label>
                                <input type="color" id="color-bg-from" value="${customColors.bgFrom}">
                            </div>
                            <div class="color-input">
                                <label>Background End</label>
                                <input type="color" id="color-bg-to" value="${customColors.bgTo}">
                            </div>
                            <div class="color-input">
                                <label>Text Color</label>
                                <input type="color" id="color-text" value="${customColors.textPrimary}">
                            </div>
                        </div>
                    </div>
                    
                    <div class="control-group">
                        <label class="control-label">Personalize</label>
                        <div class="input-group">
                            <input type="text" id="user-name" placeholder="Your Name" maxlength="30">
                        </div>
                        <div class="input-group">
                            <input type="text" id="user-club" placeholder="Club / Organization" maxlength="40">
                        </div>
                    </div>
                    
                    <div class="control-group">
                        <label class="control-label">Download</label>
                        <div class="export-buttons">
                            <button class="export-btn" id="btn-png">
                                <i data-lucide="image" class="btn-icon"></i> PNG
                            </button>
                            <button class="export-btn" id="btn-jpg">
                                <i data-lucide="file-image" class="btn-icon"></i> JPG
                            </button>
                            <button class="export-btn" id="btn-copy">
                                <i data-lucide="clipboard" class="btn-icon"></i> Copy
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Render theme buttons
    const themeGrid = document.getElementById('theme-grid');
    Object.entries(themes).forEach(([key, theme]) => {
        const btn = document.createElement('button');
        btn.className = `theme-btn ${key === currentTheme ? 'active' : ''}`;
        btn.dataset.theme = key;
        btn.style.background = `linear-gradient(135deg, ${theme.bgFrom}, ${theme.bgTo})`;
        btn.innerHTML = `<span class="theme-name">${theme.name}</span>`;
        btn.onclick = () => setTheme(key);
        themeGrid.appendChild(btn);
    });
    
    // Render card
    function renderCard() {
        const theme = currentTheme === 'custom' ? customColors : themes[currentTheme];
        const cardEl = document.getElementById('export-card');
        
        cardEl.innerHTML = `
            <div class="card-inner" style="
                background: linear-gradient(160deg, ${theme.bgFrom}, ${theme.bgTo});
                color: ${theme.textPrimary};
                border: 1px solid rgba(255,255,255,0.1);
            ">
                <div class="card-glow-line" style="background: linear-gradient(90deg, transparent, ${houseGradient.accent}, transparent);"></div>
                
                <div class="card-header">
                    <div class="card-badge-wrap" style="border-color: ${houseGradient.accent}">
                        ${house.badge ? `<img src="${house.badge}" alt="${house.name}">` : `<span style="color: ${houseGradient.accent}">⬡</span>`}
                    </div>
                    <div class="card-house-info">
                        <div class="card-sorted-label" style="color: ${theme.textSecondary}">Sorted into</div>
                        <div class="card-house-name">${house.name}</div>
                        ${house.tagline ? `<div class="card-tagline" style="color: ${houseGradient.accent}">${house.tagline}</div>` : ''}
                    </div>
                </div>
                
                ${userData.name || userData.club ? `
                    <div class="card-user-info" style="border-color: rgba(255,255,255,0.1)">
                        ${userData.name ? `<div class="card-user-name">${userData.name}</div>` : ''}
                        ${userData.club ? `<div class="card-user-club" style="color: ${theme.textSecondary}">${userData.club}</div>` : ''}
                    </div>
                ` : ''}
                
                <div class="card-traits">
                    ${topTraits.map(trait => `
                        <span class="card-trait-tag" style="color: ${houseGradient.accent}; border-color: rgba(255,255,255,0.1); background: rgba(255,255,255,0.03);">#${trait}</span>
                    `).join('')}
                </div>
                
                <div class="card-footer" style="color: ${theme.textSecondary}">
                    <span class="card-logo"><i data-lucide="scroll-text" class="icon-sm"></i></span>
                    <span>Sorting Scroll</span>
                </div>
            </div>
        `;
    }
    
    function setTheme(themeName) {
        currentTheme = themeName;
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === themeName);
        });
        document.getElementById('custom-colors-panel').style.display = themeName === 'custom' ? 'block' : 'none';
        renderCard();
    }
    
    // Color inputs
    document.getElementById('color-bg-from').oninput = (e) => { customColors.bgFrom = e.target.value; renderCard(); };
    document.getElementById('color-bg-to').oninput = (e) => { customColors.bgTo = e.target.value; renderCard(); };
    document.getElementById('color-text').oninput = (e) => { 
        customColors.textPrimary = e.target.value; 
        customColors.textSecondary = e.target.value + 'b3';
        renderCard(); 
    };
    
    // User inputs
    document.getElementById('user-name').oninput = (e) => { userData.name = e.target.value; renderCard(); };
    document.getElementById('user-club').oninput = (e) => { userData.club = e.target.value; renderCard(); };
    
    // Export functions
    async function exportCard(format) {
        const cardEl = document.getElementById('export-card');
        if (typeof html2canvas === 'undefined') {
            alert('Export library not loaded. Please refresh the page.');
            return;
        }
        
        const btn = document.getElementById('btn-' + format);
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i data-lucide="loader-2" class="btn-icon spin"></i>';
        if (typeof lucide !== 'undefined') lucide.createIcons();
        btn.disabled = true;
        
        try {
            const canvas = await html2canvas(cardEl, {
                backgroundColor: null,
                scale: 2,
                useCORS: true,
                logging: false
            });
            
            if (format === 'copy') {
                canvas.toBlob(async (blob) => {
                    try {
                        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
                        btn.innerHTML = '<i data-lucide="check" class="btn-icon"></i> Copied!'; lucide.createIcons();
                        setTimeout(() => { btn.innerHTML = originalHTML; btn.disabled = false; }, 2000);
                    } catch (err) {
                        alert('Copy failed. Try downloading instead.');
                        btn.innerHTML = originalHTML;
                        btn.disabled = false;
                    }
                });
            } else {
                const link = document.createElement('a');
                const houseName = house.name.toLowerCase().replace(/\s+/g, '-');
                link.download = `sorting-scroll-${houseName}.${format}`;
                link.href = format === 'jpg' ? canvas.toDataURL('image/jpeg', 0.95) : canvas.toDataURL('image/png');
                link.click();
                btn.innerHTML = '<i data-lucide="check" class="btn-icon"></i> Done!'; lucide.createIcons();
                setTimeout(() => { btn.innerHTML = originalHTML; btn.disabled = false; }, 1500);
            }
        } catch (err) {
            console.error('Export failed:', err);
            btn.innerHTML = originalHTML;
            btn.disabled = false;
        }
    }
    
    document.getElementById('btn-png').onclick = () => exportCard('png');
    document.getElementById('btn-jpg').onclick = () => exportCard('jpg');
    document.getElementById('btn-copy').onclick = () => exportCard('copy');
    
    // Initial render
    renderCard();
    
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function shareResult() {
    const resultsData = localStorage.getItem('sortingScrollResults');
    if (!resultsData) return;
    
    const results = JSON.parse(resultsData);
    const text = `I got sorted into ${results.house.name} on Sorting Scroll! ${window.location.origin}`;
    
    if (navigator.share) {
        navigator.share({ text });
    } else {
        navigator.clipboard.writeText(text).then(() => {
            alert('Result copied to clipboard!');
        });
    }
}
