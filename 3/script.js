// === ДАННЫЕ ===
let cards = [];

// === DOM ===
const nameInput = document.getElementById('name');
const jobInput = document.getElementById('job');
const phoneInput = document.getElementById('phone');
const colorInput = document.getElementById('color');
const saveBtn = document.getElementById('saveBtn');

const previewName = document.getElementById('previewName');
const previewJob = document.getElementById('previewJob');
const previewPhone = document.getElementById('previewPhone');
const cardPreview = document.getElementById('cardPreview');

const cardsContainer = document.getElementById('cardsContainer');

// === LOCALSTORAGE ===

// Сохраняем визитки
function saveCards() {
    localStorage.setItem('cards', JSON.stringify(cards));
}

// Загружаем визитки
function loadCards() {
    const saved = localStorage.getItem('cards');
    if (saved) {
        cards = JSON.parse(saved);
    }
}

// === ПРЕВЬЮ ===

// Обновляем превью в реальном времени
function updatePreview() {
    const name = nameInput.value || 'Иван Петров';
    const job = jobInput.value || 'Разработчик';
    const phone = phoneInput.value || '+7 999 123-45-67';
    const color = colorInput.value || '#4CAF50';

    previewName.textContent = name;
    previewJob.textContent = job;
    previewPhone.textContent = phone;
    cardPreview.style.background = color;
}

// Слушаем изменения в полях
nameInput.addEventListener('input', updatePreview);
jobInput.addEventListener('input', updatePreview);
phoneInput.addEventListener('input', updatePreview);
colorInput.addEventListener('input', updatePreview);

// === СОХРАНЕНИЕ ВИЗИТКИ ===

function saveCard() {
    const name = nameInput.value.trim();
    const job = jobInput.value.trim();
    const phone = phoneInput.value.trim();
    const color = colorInput.value || '#4CAF50';

    // Проверяем, что имя заполнено
    if (!name) {
        alert('Введите имя!');
        nameInput.focus();
        return;
    }

    // Создаём визитку
    const card = {
        id: Date.now().toString(),
        name: name,
        job: job || 'Не указано',
        phone: phone || 'Не указан',
        color: color
    };

    // Добавляем в массив
    cards.push(card);

    // Сохраняем и обновляем
    saveCards();
    renderCards();

    // Очищаем форму
    nameInput.value = '';
    jobInput.value = '';
    phoneInput.value = '';
    colorInput.value = '#4CAF50';

    // Обновляем превью
    updatePreview();

    // Показываем сообщение
    alert(' Визитка сохранена!');
}

// === УДАЛЕНИЕ ВИЗИТКИ ===

function deleteCard(id) {
    if (!confirm('Удалить визитку?')) return;
    
    cards = cards.filter(card => card.id !== id);
    saveCards();
    renderCards();
}

// === РЕНДЕРИНГ ===

function renderCards() {
    if (cards.length === 0) {
        cardsContainer.innerHTML = '<div class="empty">Нет сохранённых визиток</div>';
        return;
    }

    cardsContainer.innerHTML = cards.map(card => `
        <div class="card-item" style="background: ${card.color}" data-id="${card.id}">
            <div class="card-name">${card.name}</div>
            <div class="card-job">${card.job}</div>
            <div class="card-phone">${card.phone}</div>
            <button class="card-delete" onclick="deleteCard('${card.id}')">🗑️ Удалить</button>
        </div>
    `).join('');
}

// === ИНИЦИАЛИЗАЦИЯ ===

function init() {
    // Загружаем визитки
    loadCards();
    
    // Показываем визитки
    renderCards();
    
    // Обновляем превью
    updatePreview();

    // Обработчик кнопки сохранения
    saveBtn.addEventListener('click', saveCard);

    // Сохранение по Enter в любом поле
    document.querySelectorAll('input[type="text"]').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                saveCard();
            }
        });
    });

    console.log(' Конструктор визиток загружен!');
    console.log(` Всего визиток: ${cards.length}`);
}

// Запускаем
init();