(function() {
    fetch('/data/houses.json')
        .then(res => res.json())
        .then(data => {
            const grid = document.getElementById('houses-preview');
            if (!grid) return;
            
            const houses = data.houses.slice(0, 4);
            
            grid.innerHTML = houses.map(house => `
                <div class="house-preview">
                    <div class="preview-header">
                        <div class="preview-badge">
                            <span class="badge-icon">⬡</span>
                        </div>
                        <h3 class="preview-name">${house.name}</h3>
                    </div>
                    <p class="preview-desc">${house.description}</p>
                    <div class="preview-traits">
                        ${getTopTraits(house.weights).map(t => `<span class="trait-tag">${t}</span>`).join('')}
                    </div>
                </div>
            `).join('');
        });
})();

function getTopTraits(weights) {
    return Object.entries(weights)
        .filter(([_, v]) => v >= 3)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([k, _]) => k);
}
