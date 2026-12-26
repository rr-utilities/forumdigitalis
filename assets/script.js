document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const resultsDiv = document.getElementById('results');

    if (!searchInput || !resultsDiv) return;

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        resultsDiv.innerHTML = '';

        if (query === '') return;

        const filtered = werke.filter(w => {
            const titel = w.titel ? w.titel.toLowerCase() : '';
            const beschreibung = w.beschreibung ? w.beschreibung.toLowerCase() : '';
            return titel.includes(query) || beschreibung.includes(query);
        });

        if (filtered.length === 0) {
            resultsDiv.innerHTML = '<p class="no-results">Keine Ergebnisse gefunden.</p>';
            return;
        }

        filtered.forEach(w => {
            const div = document.createElement('div');
            div.className = 'search-result-item';
            div.innerHTML = `
                <span class="result-location">${w.ort || ''}</span>
                <h4>${w.titel || ''}</h4>
                <p>${w.beschreibung || ''}</p>
            `;
            resultsDiv.appendChild(div);
        });
    });
});