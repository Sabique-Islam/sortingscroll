(function() {
    fetch('/data/houses.json')
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById('houses-list');
            
            container.innerHTML = `
                <div class="houses-grid">
                    ${data.houses.map(house => `
                        <div class="house-card-gradient" style="--gradient-from: ${house.gradient.from}; --gradient-to: ${house.gradient.to}; --accent: ${house.gradient.accent};">
                            <div class="card-glow"></div>
                            <div class="card-content">
                                <div class="card-badge">
                                    <img src="${house.badge}" alt="${house.name}" onerror="this.parentElement.innerHTML='<span class=\\'badge-icon\\'>⬡</span>'">
                                </div>
                                <h3 class="card-name">${house.name}</h3>
                                <p class="card-tagline">"${house.tagline}"</p>
                                <p class="card-desc">${house.description}</p>
                                <div class="card-traits">
                                    ${getTopTraits(house.weights).map(t => `<span class="trait-tag">${t}</span>`).join('')}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        });
})();

function getTopTraits(weights) {
    return Object.entries(weights)
        .filter(([_, v]) => v >= 3)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4)
        .map(([k, _]) => k);
}
