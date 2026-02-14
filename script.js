// Current page tracker
let currentPage = 1;
let currentSlide = 0;
let quizProgress = 0;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    startLetterTyping();
});

// Create floating hearts background
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝', '💘'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }, 500);
}

// Add floating heart animation styles dynamically
const style = document.createElement('style');
style.textContent = `
    .floating-heart {
        position: absolute;
        bottom: -50px;
        animation: floatUp linear;
        pointer-events: none;
    }
    
    @keyframes floatUp {
        to {
            bottom: 110%;
            transform: translateX(${Math.random() * 100 - 50}px) rotate(${Math.random() * 360}deg);
        }
    }
`;
document.head.appendChild(style);

// Page navigation
function goToPage(pageNum) {
    // Add kiss animation when transitioning
    if (pageNum > 1) {
        createKissAnimation(5);
    }
    
    const currentPageEl = document.querySelector('.page.active');
    const nextPageEl = document.getElementById('page' + pageNum);
    
    if (currentPageEl) {
        currentPageEl.classList.remove('active');
    }
    
    if (nextPageEl) {
        nextPageEl.classList.add('active');
        currentPage = pageNum;
        
        // Special actions for certain pages
        if (pageNum === 6) {
            startLetterTyping();
        }
    }
}

// Memory slider navigation
function goToSlide(index) {
    currentSlide = index;
    const slider = document.querySelector('.memories-slider');
    const cards = document.querySelectorAll('.memory-card');
    const dots = document.querySelectorAll('.dot');
    
    if (cards[index]) {
        cards[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Add click events to memory cards for kiss animation
document.addEventListener('DOMContentLoaded', function() {
    const memoryCards = document.querySelectorAll('.memory-card');
    memoryCards.forEach(card => {
        card.addEventListener('click', function() {
            createKissRain();
            createHeartExplosion(event.clientX, event.clientY);
        });
    });
});

// Quiz functionality
const quizAnswers = {
    0: ['13 فروردین 1404', '۱۳ فروردین ۱۴۰۴', '13 فروردين 1404', 'سیزدهم فروردین'],
    1: ['لونا پارک', 'لوناپارک', 'luna park', 'لونا پارك'],
    2: ['شهریور', 'شهریور 1404', 'شهریور ۱۴۰۴', 'شهريور'],
    3: ['شاخه نبات', 'شاخه‌نبات', 'شاخه نبات', 'شاخه نبات مسیح'],
    4: ['دیار', 'ديار'],
    5: ['خوشگله خالو', 'خوشگل خالو', 'خوشگله خالو', 'خوشگل خالو']
};

function checkAnswer(questionIndex) {
    const question = document.querySelector(`.quiz-question[data-question="${questionIndex}"]`);
    const input = question.querySelector('.quiz-input');
    const feedback = question.querySelector('.quiz-feedback');
    const userAnswer = input.value.trim();
    
    const correctAnswers = quizAnswers[questionIndex];
    const isCorrect = correctAnswers.some(answer => 
        userAnswer.toLowerCase().includes(answer.toLowerCase()) || 
        answer.toLowerCase().includes(userAnswer.toLowerCase())
    );
    
    if (isCorrect) {
        feedback.textContent = '✓ آفرین عشقم! درسته! 💕';
        feedback.className = 'quiz-feedback correct';
        
        // Create celebration effects
        createKissAnimation(10);
        createHeartExplosion(window.innerWidth / 2, window.innerHeight / 2);
        
        // Move to next question or finish quiz
        setTimeout(() => {
            quizProgress++;
            if (quizProgress < 6) {
                question.classList.remove('active');
                const nextQuestion = document.querySelector(`.quiz-question[data-question="${quizProgress}"]`);
                if (nextQuestion) {
                    nextQuestion.classList.add('active');
                }
            } else {
                // Quiz completed
                setTimeout(() => {
                    goToPage(4);
                }, 1000);
            }
        }, 1500);
    } else {
        feedback.textContent = '✗ نههه... دوباره فکر کن شیطون 😘';
        feedback.className = 'quiz-feedback wrong';
        
        // Shake animation
        question.style.animation = 'none';
        setTimeout(() => {
            question.style.animation = 'shake 0.5s ease';
        }, 10);
    }
}

// Add shake animation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(shakeStyle);

// Allow Enter key to submit quiz
document.addEventListener('DOMContentLoaded', function() {
    const quizInputs = document.querySelectorAll('.quiz-input');
    quizInputs.forEach((input, index) => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkAnswer(index);
            }
        });
    });
});

// Letter typing animation
function startLetterTyping() {
    const letterText = `پانیذِ جانم...

تو فقط عشقم نیستی
آرامش منی
دلیل خنده هامی
رویاهامی

ولنتاین فقط یه روز نیست
وقتی کنار توام،
هر روزش ولنتاینه و روز عشقه ❤️

هر لحظه با تو، یه هدیه است
هر نگاهت، یه دنیاست
هر لبخندت، بهشت منه

دوستت دارم
خیلی بیشتر از حرف‌ها
خیلی عمیق‌تر از دریاها
خیلی بی‌انتهاتر از آسمون 💕`;

    const container = document.querySelector('.letter-text');
    let index = 0;
    
    container.textContent = '';
    
    const typeInterval = setInterval(() => {
        if (index < letterText.length) {
            container.textContent += letterText[index];
            index++;
        } else {
            clearInterval(typeInterval);
        }
    }, 50);
}

// Kiss rain animation
function createKissRain() {
    const container = document.getElementById('kissRain');
    const kissSymbols = ['💋', '😘', '😍', '🥰', '💏'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const kiss = document.createElement('div');
            kiss.textContent = kissSymbols[Math.floor(Math.random() * kissSymbols.length)];
            kiss.style.position = 'absolute';
            kiss.style.left = Math.random() * 100 + '%';
            kiss.style.top = '-50px';
            kiss.style.fontSize = (Math.random() * 30 + 20) + 'px';
            kiss.style.animation = 'fall 3s linear';
            kiss.style.pointerEvents = 'none';
            
            container.appendChild(kiss);
            
            setTimeout(() => {
                kiss.remove();
            }, 3000);
        }, i * 100);
    }
}

// Add fall animation
const fallStyle = document.createElement('style');
fallStyle.textContent = `
    @keyframes fall {
        to {
            top: 110%;
            transform: translateX(${Math.random() * 100 - 50}px) rotate(${Math.random() * 720}deg);
        }
    }
`;
document.head.appendChild(fallStyle);

// Kiss animation (smaller burst)
function createKissAnimation(count) {
    const container = document.getElementById('kissRain');
    const kissSymbols = ['💋', '😘', '💕', '❤️'];
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const kiss = document.createElement('div');
            kiss.textContent = kissSymbols[Math.floor(Math.random() * kissSymbols.length)];
            kiss.style.position = 'absolute';
            kiss.style.left = Math.random() * 100 + '%';
            kiss.style.top = Math.random() * 100 + '%';
            kiss.style.fontSize = (Math.random() * 40 + 30) + 'px';
            kiss.style.animation = 'popOut 1s ease-out';
            kiss.style.pointerEvents = 'none';
            
            container.appendChild(kiss);
            
            setTimeout(() => {
                kiss.remove();
            }, 1000);
        }, i * 150);
    }
}

// Add pop animation
const popStyle = document.createElement('style');
popStyle.textContent = `
    @keyframes popOut {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.5) rotate(180deg);
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(popStyle);

// Heart explosion effect
function createHeartExplosion(x, y) {
    const container = document.getElementById('kissRain');
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'absolute';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
        heart.style.pointerEvents = 'none';
        
        const angle = (Math.PI * 2 * i) / 15;
        const velocity = Math.random() * 200 + 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        heart.style.animation = `explode 1.5s ease-out`;
        heart.style.setProperty('--tx', tx + 'px');
        heart.style.setProperty('--ty', ty + 'px');
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 1500);
    }
}

// Add explosion animation
const explodeStyle = document.createElement('style');
explodeStyle.textContent = `
    @keyframes explode {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(explodeStyle);

// Final kiss button
function finalKiss() {
    const btn = document.querySelector('.btn-final-kiss');
    const message = document.getElementById('finalMessage');
    
    // Disable button
    btn.disabled = true;
    btn.style.opacity = '0.5';
    
    // Create massive kiss rain
    createKissRain();
    
    // Create heart explosions
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createHeartExplosion(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            );
        }, i * 300);
    }
    
    // Show final message
    setTimeout(() => {
        message.classList.add('show');
        
        // Create teddy animation
        createTeddyAnimation();
    }, 1000);
}

// Teddy bear kiss animation
function createTeddyAnimation() {
    const container = document.getElementById('kissRain');
    const teddy = document.createElement('div');
    teddy.textContent = '🧸';
    teddy.style.position = 'absolute';
    teddy.style.left = '50%';
    teddy.style.top = '50%';
    teddy.style.transform = 'translate(-50%, -50%)';
    teddy.style.fontSize = '15rem';
    teddy.style.animation = 'teddyFloat 3s ease-in-out';
    teddy.style.pointerEvents = 'none';
    teddy.style.zIndex = '10000';
    
    container.appendChild(teddy);
    
    setTimeout(() => {
        teddy.remove();
    }, 3000);
}

// Add teddy float animation
const teddyStyle = document.createElement('style');
teddyStyle.textContent = `
    @keyframes teddyFloat {
        0% {
            transform: translate(-50%, -50%) scale(0) rotate(-180deg);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.2) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
            opacity: 1;
        }
    }
`;
document.head.appendChild(teddyStyle);

// Add sound effect on button clicks (optional, can be enabled with audio files)
function playKissSound() {
    // This would play a kiss sound if an audio file is added
    // const audio = new Audio('sounds/kiss.mp3');
    // audio.play();
}

// Smooth scroll for memory slider
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.memories-slider');
    if (slider) {
        slider.addEventListener('scroll', function() {
            const cards = document.querySelectorAll('.memory-card');
            const dots = document.querySelectorAll('.dot');
            
            cards.forEach((card, index) => {
                const rect = card.getBoundingClientRect();
                const sliderRect = slider.getBoundingClientRect();
                
                if (rect.left >= sliderRect.left && rect.left < sliderRect.left + sliderRect.width / 2) {
                    currentSlide = index;
                    dots.forEach((dot, i) => {
                        dot.classList.toggle('active', i === index);
                    });
                }
            });
        });
    }
});

// Add touch swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            if (currentSlide < 3) {
                goToSlide(currentSlide + 1);
            }
        } else {
            // Swipe right - previous slide
            if (currentSlide > 0) {
                goToSlide(currentSlide - 1);
            }
        }
    }
}

// Prevent default context menu on long press (better mobile experience)
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
}, false);

// Add easter egg: Konami code for extra hearts
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activated!
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                createHeartExplosion(
                    Math.random() * window.innerWidth,
                    Math.random() * window.innerHeight
                );
            }, i * 100);
        }
    }
});

console.log('💕 این سایت با عشق برای پانیذ ساخته شده... 💕');
console.log('❤️ علیرضا دوستت داره ❤️');
