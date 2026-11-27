const filters = document.getElementById('filters');
const cards = document.querySelectorAll('.card');
const orderText = document.getElementById('order');
const themeToggle = document.getElementById('theme-toggle');

let count = 0;
let total = 0;

filters.addEventListener('click', (event) => {
    const button = event.target.closest('.filter');
    if (!button) {
        return;
    }

    document.querySelector('.filter.active').classList.remove('active');
    button.classList.add('active');

    const category = button.dataset.category;
    cards.forEach((card) => {
        const visible =
            category === 'all' || card.dataset.category === category;
        card.classList.toggle('hidden', !visible);
    });
});

cards.forEach((card) => {
    card.querySelector('.add').addEventListener('click', () => {
        count += 1;
        total += Number(card.dataset.price);
        orderText.textContent = `В заказе: ${count} шт., на сумму ${total} ₽`;
    });
});

themeToggle.addEventListener('click', () => {
    const root = document.documentElement;
    const isDark = root.dataset.theme === 'dark';
    root.dataset.theme = isDark ? 'light' : 'dark';
    themeToggle.textContent = isDark ? 'Тёмная тема' : 'Светлая тема';
});
