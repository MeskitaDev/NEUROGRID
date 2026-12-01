// =========================================================
// SISTEMA DE CRÉDITOS, EQUIPAMENTO E COMPATIBILIDADE NEURAL
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    const SALDO_INICIAL = 148500;
    const LIMITE_PSYCHE = 100;

    // Carrega dados salvos ou inicia padrão
    let creditos = Number(localStorage.getItem('neurogrid_credits'));
    if (isNaN(creditos) || localStorage.getItem('neurogrid_credits') === null) {
        creditos = SALDO_INICIAL;
        localStorage.setItem('neurogrid_credits', creditos);
    }

    let equipados = JSON.parse(localStorage.getItem('neurogrid_equipped')) || [];

    const creditsDisplay = document.querySelector('.user-status .credits strong');
    const productCards = document.querySelectorAll('.product-card');
    const filterButtons = document.querySelectorAll('.filtro [data-filter]');
    const searchInput = document.getElementById('searchInput');
    const psycheUsedEl = document.getElementById('psycheUsed');
    const psycheBarFill = document.getElementById('psycheBarFill');
    const psycheStatusBadge = document.getElementById('psycheStatusBadge');
    const psycheWarningText = document.getElementById('psycheWarningText');
    const equippedCountEl = document.getElementById('equippedCount');
    const equippedChipsContainer = document.getElementById('equippedChipsContainer');
    const resetBtn = document.getElementById('resetCyberwareBtn');
    let activeFilter = document.querySelector('.filtro [data-filter].active')?.dataset.filter || 'todos';

    function formatarCreditos(valor) {
        return valor.toLocaleString('pt-BR') + ' ₵';
    }

    function salvarEstado() {
        localStorage.setItem('neurogrid_credits', creditos);
        localStorage.setItem('neurogrid_equipped', JSON.stringify(equipados));
    }

    function filtrarProdutos() {
        const termoBusca = searchInput?.value.trim().toLocaleLowerCase('pt-BR') || '';

        productCards.forEach(card => {
            const correspondeCategoria = activeFilter === 'todos' || card.dataset.category === activeFilter;
            const correspondeBusca = card.textContent.toLocaleLowerCase('pt-BR').includes(termoBusca);
            card.hidden = !(correspondeCategoria && correspondeBusca);
        });
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            activeFilter = button.dataset.filter || 'todos';
            filterButtons.forEach(filterButton => filterButton.classList.toggle('active', filterButton === button));
            filtrarProdutos();
        });
    });

    searchInput?.addEventListener('input', filtrarProdutos);

    function atualizarInterface() {
        // 1. Atualiza o saldo no Header
        if (creditsDisplay) {
            creditsDisplay.textContent = formatarCreditos(creditos);
        }

        // 2. Atualiza o estado visual dos botões nos cards
        productCards.forEach(card => {
            const id = card.querySelector('.product-id')?.textContent.trim();
            const btn = card.querySelector('.equip-btn');
            if (!id || !btn) return;

            const jaEquipado = equipados.some(item => item.id === id);
            if (jaEquipado) {
                btn.textContent = '✓ EQUIPADO';
                btn.classList.add('equipped');
            } else {
                btn.textContent = '+ EQUIPAR';
                btn.classList.remove('equipped');
            }
        });

        // 3. Calcula carga sináptica e risco de ciberpsicose
        const totalPsyche = equipados.reduce((acc, item) => acc + item.psyche, 0);
        const porcentagem = Math.min(totalPsyche, 100);

        if (psycheUsedEl) psycheUsedEl.textContent = totalPsyche;
        if (psycheBarFill) {
            psycheBarFill.style.width = `${porcentagem}%`;

            if (totalPsyche >= 80) {
                psycheBarFill.style.backgroundColor = '#ff3b5c';
                psycheStatusBadge.textContent = 'PERIGO // RISCO DE CIBERPSICOSE';
                psycheStatusBadge.className = 'status-danger';
                psycheWarningText.textContent = 'ALERTA CRÍTICO: Sobrecarga neural extrema! Alucinações sinápticas iminentes. Considere remover um implante ou aplicar imunossupressores.';
            } else if (totalPsyche >= 50) {
                psycheBarFill.style.backgroundColor = '#ffb800';
                psycheStatusBadge.textContent = 'ATENÇÃO // ESTRESSE NEURAL';
                psycheStatusBadge.className = 'status-alert';
                psycheWarningText.textContent = 'Sistema operando acima de 50% da capacidade sináptica. Compatibilidade estável, mas monitorada pela NetWatch.';
            } else {
                psycheBarFill.style.backgroundColor = 'var(--neon-green)';
                psycheStatusBadge.textContent = 'ESTÁVEL // SEGURO';
                psycheStatusBadge.className = 'status-safe';
                psycheWarningText.textContent = totalPsyche === 0
                    ? 'Sistema nervoso íntegro. Instale implantes abaixo para monitorar a carga neural e o risco de ciberpsicose.'
                    : 'Compatibilidade neural excelente. Nenhuma rejeição sináptica detectada.';
            }
        }

        // 4. Renderiza os chips dos itens equipados no painel superior
        if (equippedCountEl) equippedCountEl.textContent = equipados.length;
        if (equippedChipsContainer) {
            if (equipados.length === 0) {
                equippedChipsContainer.innerHTML = '<span class="empty-loadout">Nenhum implante equipado no momento.</span>';
            } else {
                equippedChipsContainer.innerHTML = equipados.map(item => `
                    <span class="equipped-chip">
                        ${item.name} (${item.psyche} PSY)
                        <button type="button" data-remove-id="${item.id}" title="Remover implante">✕</button>
                    </span>
                `).join('');
            }
        }
    }

    // Clique em "+ EQUIPAR" / "✓ EQUIPADO" nos cards
    productCards.forEach(card => {
        const btn = card.querySelector('.equip-btn');
        if (!btn) return;

        btn.addEventListener('click', () => {
            const id = card.querySelector('.product-id').textContent.trim();
            const name = card.querySelector('.product-info h3').textContent.trim();
            const price = Number(card.dataset.price) || 0;
            const psyche = Number(card.dataset.psyche) || 0;

            const index = equipados.findIndex(item => item.id === id);

            // Se já estiver equipado, desinstala e reembolsa os créditos
            if (index !== -1) {
                equipados.splice(index, 1);
                creditos += price;
                salvarEstado();
                atualizarInterface();
                return;
            }

            // Verifica se há créditos suficientes
            if (creditos < price) {
                alert(`CRÉDITOS INSUFICIENTES // Você precisa de ${formatarCreditos(price)} para instalar ${name}.`);
                return;
            }

            // Verifica se ultrapassa o limite máximo de 100 de carga neural
            const psycheAtual = equipados.reduce((acc, item) => acc + item.psyche, 0);
            if (psycheAtual + psyche > LIMITE_PSYCHE) {
                alert(`COMPATIBILIDADE RECUSADA // Instalar ${name} (+${psyche} PSY) ultrapassa o limite neural de 100 e causaria ciberpsicose fatal.`);
                return;
            }

            // Instala o cyberware e desconta o saldo
            equipados.push({ id, name, price, psyche });
            creditos -= price;
            salvarEstado();
            atualizarInterface();
        });
    });

    // Remover diretamente pelo "✕" no painel superior
    if (equippedChipsContainer) {
        equippedChipsContainer.addEventListener('click', (e) => {
            const removeBtn = e.target.closest('[data-remove-id]');
            if (!removeBtn) return;

            const id = removeBtn.dataset.removeId;
            const index = equipados.findIndex(item => item.id === id);
            if (index !== -1) {
                creditos += equipados[index].price;
                equipados.splice(index, 1);
                salvarEstado();
                atualizarInterface();
            }
        });
    }

    // Botão de Resetar Tudo e Reembolsar
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            equipados = [];
            creditos = SALDO_INICIAL;
            salvarEstado();
            atualizarInterface();
        });
    }

    // Inicializa a interface ao abrir a página
    filtrarProdutos();
    atualizarInterface();
});