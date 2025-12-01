(function() {
    fetch('/data/houses.json')
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById('houses-list');
            
            container.innerHTML = `
                <div class="houses-grid">
                    ${data.houses.map(house => `
                        <div class="house-preview">
                            <div class="preview-header">
                                <div class="preview-badge">
                                    <img src="${house.badge}" alt="${house.name}" onerror="this.parentElement.innerHTML='<span class=\\'badge-icon\\'>⬡</span>'">
                                </div>
                                <h3 class="preview-name">${house.name}</h3>
                            </div>
                            <p class="preview-desc">${house.description}</p>
                            <div class="preview-traits">
                                ${getTopTraits(house.weights).map(t => `<span class="trait-tag">${t}</span>`).join('')}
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
