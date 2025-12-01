(function() {
    const resultsData = localStorage.getItem('sortingScrollResults');
    
    if (!resultsData) {
        document.getElementById('results-content').innerHTML = `
            <div class="text-center" style="padding: 4rem 0;">
                <p class="text-muted mb-2">No results found. Take the quiz first.</p>
                <a href="/quiz/" class="btn btn-primary">Start Quiz</a>
            </div>
        `;
        return;
    }
    
    const results = JSON.parse(resultsData);
    const house = results.house;
    const traits = results.traits;
    
    const maxTraitValue = Math.max(...Object.values(traits), 1);
    
    document.getElementById('results-content').innerHTML = `
        <div class="result-reveal">
            <p class="result-label">The scroll has spoken</p>
            <h1>You belong to...</h1>
        </div>
        
        <div class="house-card house-${house.id}">
            <div class="house-badge">
                <img src="${house.badge}" alt="${house.name} badge" onerror="this.parentElement.innerHTML='<span class=\\'badge-placeholder\\'>⬡</span>'">
            </div>
            <h2 class="house-name">${house.name}</h2>
            <p class="house-tagline">"${getHouseTagline(house.id)}"</p>
            <p class="house-description">${house.description}</p>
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
                                <div class="trait-fill" style="width: ${Math.max((value / maxTraitValue) * 100, 5)}%"></div>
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
    
    function getHouseTagline(id) {
        const taglines = {
            axiom: "Build. Solve. Optimize.",
            vortex: "Live fast, sleep never.",
            crescendo: "Create without limits.",
            meridian: "Excellence through discipline.",
            solus: "Strength in solitude.",
            rift: "Rules are suggestions.",
            flux: "Embrace the chaos."
        };
        return taglines[id] || "Find your path.";
    }
    
    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
})();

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
