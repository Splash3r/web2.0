document.addEventListener('DOMContentLoaded', () => {
    const gifts = document.querySelectorAll('.gift');

    gifts.forEach(gift => {
        gift.addEventListener('click', () => {

            
            gifts.forEach(g => {
                if (g !== gift) {
                    g.classList.remove('open');
                }
            });

        
            gift.classList.toggle('open');
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {

  const deadline = new Date('2025-12-31T23:59:59');
  

  const elDays = document.querySelector('.timer__days');
  const elHours = document.querySelector('.timer__hours');
  const elMinutes = document.querySelector('.timer__minutes');
  const elSeconds = document.querySelector('.timer__seconds');
  

  const declensionNum = (num, words) => {
    return words[(num % 100 > 4 && num % 100 < 20) ? 2 : [2, 0, 1, 1, 1, 2][num % 10 < 5 ? num % 10 : 5]];
  };

 
  const updateTimer = () => {
    const now = new Date();
    const diff = Math.max(0, deadline - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    elDays.textContent = String(days).padStart(2, '0');
    elHours.textContent = String(hours).padStart(2, '0');
    elMinutes.textContent = String(minutes).padStart(2, '0');
    elSeconds.textContent = String(seconds).padStart(2, '0');

    elDays.dataset.title = declensionNum(days, ['день', 'дня', 'дней']);
    elHours.dataset.title = declensionNum(hours, ['час', 'часа', 'часов']);
    elMinutes.dataset.title = declensionNum(minutes, ['минута', 'минуты', 'минут']);
    elSeconds.dataset.title = declensionNum(seconds, ['секунда', 'секунды', 'секунд']);

    if (diff === 0) {
      clearInterval(timerId);
    }
  };


  updateTimer();
  const timerId = setInterval(updateTimer, 1000);
});
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const button = document.getElementById('fireworkButton');

const particles = [];

// Настройка размера холста
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Создание частицы
function createParticle() {
    // Случайная точка взрыва на экране
    const startX = Math.random() * canvas.width;
    const startY = Math.random() * canvas.height;

    return {
        x: startX,
        y: startY,
        radius: Math.random() * 5 + 2,
        color: `hsl(${Math.random() * 360}, 100%, 70%)`,
        velocity: {
            x: (Math.random() - 0.5) * 12,
            y: (Math.random() - 0.5) * 12
        },
        alpha: 1,
        fade: Math.random() * 0.05 + 0.03,
        lifespan: Math.floor(Math.random() * 60) + 40
    };
}

// Запуск салюта (3–5 взрывов)
function launchFirework() {
    const explosionCount = Math.floor(Math.random() * 3) + 1;
    
    for (let i = 0; i < explosionCount; i++) {
        const particleCount = Math.floor(Math.random() * 70) + 80;
        
        for (let j = 0; j < particleCount; j++) {
            particles.push(createParticle());
        }
    }
}

// Анимация
function update() {
    // Полностью прозрачный фон
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {
        particle.x += particle.velocity.x;
        particle.y += particle.velocity.y;
        particle.alpha -= particle.fade;
        particle.lifespan--;

        // Градиентное свечение
        const grd = ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, particle.radius
        );
        grd.addColorStop(0, `rgba(255, 255, 255, ${particle.alpha})`);
        grd.addColorStop(1, particle.color);

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Удаление частицы
        if (particle.alpha <= 0 || particle.lifespan <= 0) {
            particles.splice(index, 1);
        }
    });

    requestAnimationFrame(update);
}

// Обработчик клика
button.addEventListener('click', () => {
    launchFirework();
});

// Запуск анимации
update();


// Элементы DOM
const promoGeneratorBtn = document.getElementById('promoGeneratorBtn');
const promoWindow = document.getElementById('promoWindow');
const closePromoBtn = document.getElementById('closePromoBtn');
const generatePromoBtn = document.getElementById('generatePromoBtn');
const copyPromoBtn = document.getElementById('copyPromoBtn');
const promoDisplay = document.getElementById('promoDisplay');

// Генерация промокода
function generatePromoCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let generatePart = (length) => {
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars[Math.floor(Math.random() * chars.length)];
        }
        return result;
    };
    
    return `NEW_YEAR-${generatePart(3)}-${generatePart(4)}-${generatePart(3)}`;
}

// Показать/скрыть окно
promoGeneratorBtn.addEventListener('click', () => {
    promoWindow.style.display = 'block';
});

closePromoBtn.addEventListener('click', () => {
    promoWindow.style.display = 'none';
});

// Закрытие при клике вне окна
document.addEventListener('click', (event) => {
    const isClickInsideWindow = promoWindow.contains(event.target);
    const isClickOnButton = promoGeneratorBtn.contains(event.target);
    
    if (!isClickInsideWindow && !isClickOnButton && promoWindow.style.display === 'block') {
        promoWindow.style.display = 'none';
    }
});

// Генерация промокода
generatePromoBtn.addEventListener('click', () => {
    promoDisplay.textContent = 'Генерация...';
    promoDisplay.classList.add('generating');
    
    setTimeout(() => {
        promoDisplay.textContent = generatePromoCode();
        promoDisplay.classList.remove('generating');
        copyPromoBtn.disabled = false;
        copyPromoBtn.textContent = '📋 Копировать';
        copyPromoBtn.classList.remove('copied');
    }, 500);
});

// Копирование промокода
copyPromoBtn.addEventListener('click', async () => {
    const promoCode = promoDisplay.textContent;
    
    if (promoCode === 'Нажмите "Сгенерировать"' || promoCode === 'Генерация...') {
        return;
    }
    
    try {
        await navigator.clipboard.writeText(promoCode);
        copyPromoBtn.textContent = '✅ Скопировано!';
        copyPromoBtn.classList.add('copied');
        
        setTimeout(() => {
            copyPromoBtn.textContent = '📋 Копировать';
            copyPromoBtn.classList.remove('copied');
        }, 2000);
        
    } catch (err) {
        // Fallback для старых браузеров
        const textArea = document.createElement('textarea');
        textArea.value = promoCode;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        copyPromoBtn.textContent = '✅ Скопировано!';
        copyPromoBtn.classList.add('copied');
        
        setTimeout(() => {
            copyPromoBtn.textContent = '📋 Копировать';
            copyPromoBtn.classList.remove('copied');
        }, 2000);
    }
});

// Адаптация высоты окна при ресайзе
window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
        promoWindow.style.left = '50%';
        promoWindow.style.top = '50%';
        promoWindow.style.transform = 'translate(-50%, -50%)';
    } else {
        promoWindow.style.left = 'calc(100% + 10px)';
        promoWindow.style.top = '50%';
        promoWindow.style.transform = 'translateY(-50%)';
    }
});

if (window.innerWidth <= 768) {
            document.querySelector('.quest-tooltip').style.display = 'none';
            
            // Показывать подсказку по клику на мобильных
            document.querySelector('.quest-launcher-btn').addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    const tooltip = document.querySelector('.quest-tooltip');
                    tooltip.style.display = tooltip.style.display === 'block' ? 'none' : 'block';
                    
                    // Автоматический переход через 3 секунды
                    setTimeout(() => {
                        if (tooltip.style.display === 'block') {
                            window.location.href = 'quest.html';
                        }
                    }, 3000);
                }
            });
        }
        
        // Добавляем эффект мигания каждые 10 секунд
        setInterval(() => {
            const btn = document.querySelector('.quest-launcher-btn');
            btn.classList.remove('pulse');
            setTimeout(() => btn.classList.add('pulse'), 100);
        }, 10000);