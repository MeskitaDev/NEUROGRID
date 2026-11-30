// =========================================================
// FILTROS E MODAL DE LEITURA DA PÁGINA DE NOTÍCIAS (city.html)
// =========================================================
document.addEventListener('click', (e) => {
    // 1. FILTROS DE NOTÍCIAS
    const filterBtn = e.target.closest('[data-news-filter]');
    if (filterBtn) {
        document.querySelectorAll('[data-news-filter]').forEach(b => b.classList.remove('active'));
        filterBtn.classList.add('active');

        const filtro = filterBtn.dataset.newsFilter;
        document.querySelectorAll('.news-card').forEach(card => {
            card.style.display = (filtro === 'todas' || card.dataset.newsCat === filtro) ? 'flex' : 'none';
        });
        return;
    }

    // 2. ABRIR MODAL DA NOTÍCIA
    const readBtn = e.target.closest('.read-news-btn');
    if (readBtn) {
        const newsModal = document.getElementById('newsModal');
        if (!newsModal) {
            console.error('ERRO: O elemento <div id="newsModal"> não foi encontrado no HTML!');
            return;
        }

        document.getElementById('modalTitle').textContent = readBtn.dataset.title || '';
        document.getElementById('modalMeta').textContent = `// ${readBtn.dataset.meta || ''}`;
        document.getElementById('modalContent').innerHTML = readBtn.dataset.full || '';
        newsModal.classList.add('open');
        return;
    }

    // 3. FECHAR MODAL (BOTÃO X OU CLIQUE FORA DA CAIXA)
    const newsModal = document.getElementById('newsModal');
    if (newsModal && newsModal.classList.contains('open')) {
        if (e.target.closest('#closeModalBtn') || e.target === newsModal) {
            newsModal.classList.remove('open');
        }
    }
});