// ===== Dados =====
const RECIPES = [
    { id: 'feijoada-vegana', name: 'Feijoada Vegana', image: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=1200&auto=format&fit=crop', time: '90 min', calories: '480 kcal', tags: ['Brasileira', 'Vegana', 'Almoço'], description: 'Feijão preto com legumes e tofu defumado, bem temperado.' },
    { id: 'pao-de-queijo-vegano', name: 'Pão de Queijo Vegano', image: 'https://images.unsplash.com/photo-1514924013411-b7f28f0b6b5a?q=80&w=1200&auto=format&fit=crop', time: '35 min', calories: '200 kcal', tags: ['Lanche', 'Vegano'], description: 'Polvilho e batata-doce; crocante por fora, macio por dentro.' },
    { id: 'moqueca-vegana', name: 'Moqueca Vegana', image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=1200&auto=format&fit=crop', time: '40 min', calories: '350 kcal', tags: ['Vegana', 'Almoço'], description: 'Banana-da-terra, pimentões e leite de coco em caldo perfumado.' },
    { id: 'brigadeiro-vegano', name: 'Brigadeiro Vegano', image: 'https://images.unsplash.com/photo-1514517220969-2fa0f65c59c8?q=80&w=1200&auto=format&fit=crop', time: '20 min', calories: '110 kcal', tags: ['Doce', 'Vegano', 'Sobremesa'], description: 'Leite condensado de coco e cacau; clássico em versão vegana.' },
    { id: 'lasanha-vegana', name: 'Lasanha de Berinjela Vegana', image: 'https://images.unsplash.com/photo-1603133872878-684f3c2b6d3d?q=80&w=1200&auto=format&fit=crop', time: '60 min', calories: '420 kcal', tags: ['Jantar', 'Vegano'], description: 'Berinjela grelhada, molho de tomate e creme de castanhas.' },
    { id: 'hamburguer-vegano', name: 'Hambúrguer de Grão-de-bico', image: 'https://images.unsplash.com/photo-1606755962773-3f6f1d6f7a3d?q=80&w=1200&auto=format&fit=crop', time: '30 min', calories: '320 kcal', tags: ['Lanche', 'Vegano'], description: 'Grão-de-bico, aveia e especiarias; suculento e proteico.' },
    { id: 'bolo-cenoura-vegano', name: 'Bolo de Cenoura Vegano', image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200&auto=format&fit=crop', time: '50 min', calories: '280 kcal', tags: ['Sobremesa', 'Vegano'], description: 'Fofinho com cobertura de chocolate vegano.' },
    { id: 'smoothie-verde', name: 'Smoothie Verde', image: 'https://images.unsplash.com/photo-1556910103-1c27a4d6b1f3?q=80&w=1200&auto=format&fit=crop', time: '10 min', calories: '150 kcal', tags: ['Café da manhã', 'Vegano'], description: 'Espinafre, banana e leite vegetal; energizante e cremoso.' },
    { id: 'tacos-vegano', name: 'Tacos Veganos', image: 'https://images.unsplash.com/photo-1604908554049-0587b199d114?q=80&w=1200&auto=format&fit=crop', time: '25 min', calories: '300 kcal', tags: ['Mexicana', 'Vegano'], description: 'Lentilhas temperadas, guacamole e pico de gallo em tortilhas.' },
    { id: 'yakisoba-vegano', name: 'Yakisoba Vegano', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop', time: '30 min', calories: '380 kcal', tags: ['Asiática', 'Vegano'], description: 'Macarrão com legumes e molho shoyu-sesame.' },
    { id: 'curry-grao-bico', name: 'Curry de Grão-de-bico', image: 'https://images.unsplash.com/photo-1604908176233-7e2f1b5f9a46?q=80&w=1200&auto=format&fit=crop', time: '35 min', calories: '390 kcal', tags: ['Indiana', 'Vegano'], description: 'Grão-de-bico em molho de tomate e coco com especiarias.' },
    { id: 'salada-quinoa', name: 'Salada de Quinoa', image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd39?q=80&w=1200&auto=format&fit=crop', time: '20 min', calories: '260 kcal', tags: ['Leve', 'Vegano'], description: 'Quinoa, legumes, ervas frescas e vinagrete cítrico.' }
];

// ===== Estado e armazenamento =====
const STORAGE_KEYS = { favorites: 'foodtinder_favorites', dismissed: 'foodtinder_dismissed' };
const state = {
    favorites: loadArray(STORAGE_KEYS.favorites),
    dismissed: loadArray(STORAGE_KEYS.dismissed)
};

function loadArray(key) {
    try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
}
function saveArray(key, arr) {
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch { }
}

// ===== Elementos =====
const deckEl = document.getElementById('deck');
const favListEl = document.getElementById('favList');
const emptyEl = document.getElementById('empty');

document.getElementById('btnNo').onclick = () => swipeCurrent('no');
document.getElementById('btnYes').onclick = () => swipeCurrent('yes');
document.getElementById('btnInfo').onclick = () => showDetails();
document.getElementById('btnReload').onclick = () => reloadDeck();

// ===== Inicialização =====
renderDeck();
renderFavorites();
updateEmptyState();

// ===== Renderização =====
function renderDeck() {
    deckEl.innerHTML = '';
    const remaining = RECIPES.filter(r => !state.dismissed.includes(r.id));
    // empilha do último para o primeiro para o topo ser o último inserido
    remaining.slice().reverse().forEach(recipe => {
        deckEl.appendChild(createCard(recipe));
    });
}

function createCard(recipe) {
    const c = document.createElement('div');
    c.className = 'card';
    c.dataset.id = recipe.id;
    c.innerHTML = `
    <div class="image">
      <img src="${recipe.image}" alt="${recipe.name}" />
      <div class="tag">${recipe.tags.join(' • ')}</div>
      <div class="hint yes">SALVAR</div>
      <div class="hint no">PASSAR</div>
    </div>
    <div class="content">
      <div class="title">${recipe.name}</div>
      <div class="desc">${recipe.description}</div>
      <div class="meta">
        <span class="chip">⏱️ ${recipe.time}</span>
        <span class="chip">🔥 ${recipe.calories}</span>
      </div>
    </div>
  `;
    attachSwipe(c);
    return c;
}

// ===== Swipe =====
function attachSwipe(card) {
    const hintYes = card.querySelector('.hint.yes');
    const hintNo = card.querySelector('.hint.no');

    let startX = 0, startY = 0;
    let currentX = 0, currentY = 0;
    let dragging = false;

    const onDown = (x, y) => {
        dragging = true;
        startX = x;
        startY = y;
        card.style.transition = 'none';
    };

    const onMove = (x, y) => {
        if (!dragging) return;
        currentX = x - startX;
        currentY = y - startY;

        const rot = currentX * 0.04;
        card.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${rot}deg)`;

        const dist = Math.min(Math.abs(currentX) / 120, 1);
        if (currentX > 0) { hintYes.style.opacity = dist; hintNo.style.opacity = 0; }
        else { hintNo.style.opacity = dist; hintYes.style.opacity = 0; }
    };

    const onUp = () => {
        if (!dragging) return;
        dragging = false;

        const threshold = 120;
        if (currentX > threshold) {
            performSwipe(card, 'yes');
        } else if (currentX < -threshold) {
            performSwipe(card, 'no');
        } else {
            card.style.transition = 'transform 0.2s ease';
            card.style.transform = 'translate(0,0) rotate(0)';
            hintYes.style.opacity = 0;
            hintNo.style.opacity = 0;
        }
        currentX = 0; currentY = 0;
    };

    // Mouse
    card.addEventListener('mousedown', (e) => onDown(e.clientX, e.clientY));
    window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onUp);

    // Touch
    card.addEventListener('touchstart', (e) => {
        const t = e.touches[0];
        onDown(t.clientX, t.clientY);
    }, { passive: true });
    card.addEventListener('touchmove', (e) => {
        const t = e.touches[0];
        onMove(t.clientX, t.clientY);
    }, { passive: true });
    card.addEventListener('touchend', onUp);
}

function performSwipe(card, type) {
    const width = deckEl.clientWidth || 400;
    const offX = type === 'yes' ? width * 1.2 : -width * 1.2;
    card.style.transition = 'transform 0.25s ease, opacity 0.2s ease';
    card.style.transform = `translate(${offX}px, -40px) rotate(${type === 'yes' ? 18 : -18}deg)`;
    card.style.opacity = '0';

    setTimeout(() => {
        const id = card.dataset.id;
        if (type === 'yes') addFavorite(id);
        dismiss(id);
        card.remove();
        updateEmptyState();
    }, 220);
}

function swipeCurrent(type) {
    const topCard = deckEl.lastElementChild;
    if (!topCard) return;
    performSwipe(topCard, type);
}

// ===== Favoritos =====
function addFavorite(id) {
    if (!state.favorites.includes(id)) {
        state.favorites.push(id);
        saveArray(STORAGE_KEYS.favorites, state.favorites);
        renderFavorites();
    }
}

function renderFavorites() {
    const favs = state.favorites.map(id => RECIPES.find(r => r.id === id)).filter(Boolean);
    favListEl.innerHTML = '';
    if (!favs.length) {
        favListEl.innerHTML = '<div class="chip">Nenhum favorito ainda</div>';
        return;
    }
    favs.forEach(r => {
        const item = document.createElement('div');
        item.className = 'fav-item';
        item.innerHTML = `
      <img src="${r.image}" alt="${r.name}" />
      <div>
        <div class="name">${r.name}</div>
        <div class="info">${r.time} • ${r.calories}</div>
      </div>
      <button class="chip" data-id="${r.id}">Remover</button>
    `;
        item.querySelector('button').addEventListener('click', (e) => {
            const rid = e.target.dataset.id;
            state.favorites = state.favorites.filter(x => x !== rid);
            saveArray(STORAGE_KEYS.favorites, state.favorites);
            renderFavorites();
        });
        favListEl.appendChild(item);
    });
}

// ===== Fluxo / estado =====
function dismiss(id) {
    if (!state.dismissed.includes(id)) {
        state.dismissed.push(id);
        saveArray(STORAGE_KEYS.dismissed, state.dismissed);
    }
}

function updateEmptyState() {
    const remaining = RECIPES.filter(r => !state.dismissed.includes(r.id));
    const hasCards = remaining.length > 0;
    emptyEl.style.display = hasCards ? 'none' : 'grid';
    if (hasCards && !deckEl.childElementCount) renderDeck();
}

function reloadDeck() {
    state.dismissed = [];
    saveArray(STORAGE_KEYS.dismissed, state.dismissed);
    renderDeck();
    updateEmptyState();
}

function showDetails() {
    const topCard = deckEl.lastElementChild;
    if (!topCard) return;
    const id = topCard.dataset.id;
    const r = RECIPES.find(x => x.id === id);
    if (!r) return;
    alert(`Receita: ${r.name}
Tempo: ${r.time}
Calorias: ${r.calories}
Tags: ${r.tags.join(', ')}
Descrição: ${r.description}`);
}