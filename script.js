// Отримуємо елементи
const actionBtn = document.getElementById('actionBtn');
const message = document.getElementById('message');

// Лічильник кліків
let clickCount = 0;

// Масив повідомлень
const messages = [
    'Привіт! 👋',
    'Дякуємо за клік! 🎉',
    'Ви чудові! ⭐',
    'Продовжуйте! 🚀',
    'Фантастично! 💫'
];

// Обробник події кліку
actionBtn.addEventListener('click', () => {
    clickCount++;
    const messageIndex = (clickCount - 1) % messages.length;
    message.textContent = messages[messageIndex];
    
    // Додаємо анімацію
    message.style.animation = 'none';
    setTimeout(() => {
        message.style.animation = 'fadeIn 0.5s ease';
    }, 10);
    
    console.log(`Кнопку натиснуто ${clickCount} раз(ів)`);
});

// Привітання при завантаженні сторінки
window.addEventListener('load', () => {
    console.log('Svitanky проєкт успішно завантажено! 🎊');
});
