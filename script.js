let currentSlide = 0;
let score = 0;
let gameCompleted = false;

// Start celebration function
function startCelebration() {
    document.getElementById('landing').style.display = 'none';
    showSection('cardSection');
    createConfetti();
}

// Show section function
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    
    if (sectionId === 'gameSection' && !gameCompleted) {
        initializeGame();
    }
}

// Initialize balloon game
function initializeGame() {
    const gameContainer = document.getElementById('balloonGame');
    gameContainer.innerHTML = '';
    const colors = ['red', 'blue', 'yellow', 'purple', 'green'];
    const messages = [
        '🎉 Happy Birthday bhabhi!',
        '🎂 Make it count!',
        '✨ You\'re amazing!',
        '🎈 Celebrate big!',
        '🌟 Shine bright!',
        '💖 You\'re loved by aryan!',
        '🎊 Party time!',
        '🎁 Special day!',
        '🌈 Stay colorful!',
        '💫 Dream big!',
        '🎵 Dance away!',
        '🦄 Be magical!'
    ];

    for (let i = 0; i < 12; i++) {
        const balloon = document.createElement('div');
        balloon.className = `game-balloon ${colors[i % colors.length]}`;
        balloon.style.animationDelay = `${i * 0.2}s`;
        balloon.dataset.message = messages[i];
        balloon.addEventListener('click', popBalloon);
        gameContainer.appendChild(balloon);
    }
}

// Pop balloon function
function popBalloon(event) {
    const balloon = event.target;
    if (balloon.classList.contains('popped')) return;
    
    balloon.classList.add('popped');
    score++;
    document.getElementById('score').textContent = score;
    
    // Show message
    showMessage(balloon.dataset.message);
    
    if (score === 12) {
        gameCompleted = true;
        setTimeout(() => {
            showMessage('🎉 Congratulations! You popped all the balloons! 🎉');
            createFireworks();
        }, 500);
    }
}

// Show message function
function showMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
        color: white;
        padding: 20px 40px;
        border-radius: 25px;
        font-size: 1.5rem;
        z-index: 1000;
        animation: messageShow 2s ease forwards;
        box-shadow: 0 10px 20px rgba(0,0,0,0.2);
    `;
    
    // Add animation keyframes
    if (!document.getElementById('messageStyle')) {
        const style = document.createElement('style');
        style.id = 'messageStyle';
        style.textContent = `
            @keyframes messageShow {
                0% { opacity: 0; transform: translate(-50%, -50%) scale(0); }
                20% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
                100% { opacity: 0; transform: translate(-50%, -50%) scale(1); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        document.body.removeChild(messageDiv);
    }, 2000);
}

// Gallery functions
function changeSlide(direction) {
    const slides = document.querySelectorAll('.gallery-slide');
    slides[currentSlide].classList.remove('active');
    
    currentSlide += direction;
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    
    slides[currentSlide].classList.add('active');
    let currentSlide = 0;

function showSlide(index) {
  const slides = document.querySelectorAll(".gallery-slide");

  // wrap around when reaching first/last
  if (index >= slides.length) {
    currentSlide = 0;
  } else if (index < 0) {
    currentSlide = slides.length - 1;
  } else {
    currentSlide = index;
  }

  // hide all slides
  slides.forEach(slide => slide.classList.remove("active"));

  // show current slide
  slides[currentSlide].classList.add("active");
}

function changeSlide(step) {
  showSlide(currentSlide + step);
}

// show the first slide on load
showSlide(currentSlide);

}


// Make wish function
function makeWish() {
    createFireworks();
    createConfetti();
    showMessage('🎂✨ Happy Birthday! May all your wishes come true! ✨🎂');
    
    // Play celebration sound effect (visual representation)
    setTimeout(() => {
        showMessage('🎉 SURPRISE! Hope your day is as wonderful as you are! 🎉');
    }, 3000);
}

// Create confetti
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#feca57', '#ff9ff3', '#96ceb4'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 3 + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                document.body.removeChild(confetti);
            }, 3000);
        }, i * 100);
    }
}

// Create fireworks
function createFireworks() {
    const colors = ['#ff6b6b', '#4ecdc4', '#feca57', '#ff9ff3', '#96ceb4'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.left = Math.random() * 100 + 'vw';
            firework.style.top = Math.random() * 100 + 'vh';
            firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.appendChild(firework);
            
            setTimeout(() => {
                document.body.removeChild(firework);
            }, 1000);
        }, i * 200);
    }
}

// Auto-advance gallery (optional)
setInterval(() => {
    if (document.getElementById('gallerySection').classList.contains('active')) {
        changeSlide(1);
    }
}, 4000);

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Add some initial floating elements
    setTimeout(createConfetti, 1000);
});