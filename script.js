// Music Toggle
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

musicToggle.addEventListener('click', function() {
    if (bgMusic.paused) {
        bgMusic.play();
        musicToggle.classList.add('playing');
        musicToggle.title = 'Music is playing';
    } else {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.title = 'Music is paused';
    }
});

// Auto-play music when page loads
window.addEventListener('load', function() {
    bgMusic.volume = 0.3;
    bgMusic.play().catch(function(error) {
        console.log('Autoplay prevented. User needs to click to play music.');
    });
});

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add interactive heart click effect
document.addEventListener('click', function(e) {
    if (e.target.closest('.letter-container') || 
        e.target.closest('.gallery-item') ||
        e.target.closest('.timeline-container') ||
        e.target.closest('.apology-container')) {
        createFloatingHeart(e.pageX, e.pageY);
    }
});

function createFloatingHeart(x, y) {
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];
    const randomHeart = hearts[Math.floor(Math.random() * hearts.length)];
    
    const heart = document.createElement('div');
    heart.innerHTML = randomHeart;
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.fontSize = Math.random() * 1.5 + 1.5 + 'em';
    heart.style.zIndex = '9999';
    
    document.body.appendChild(heart);
    
    const randomDuration = Math.random() * 500 + 1000;
    const randomOffsetX = (Math.random() - 0.5) * 100;
    
    const animation = heart.animate([
        { transform: 'translateY(0) scale(1)', opacity: 1 },
        { transform: `translateY(-${100 + Math.random() * 50}px) translateX(${randomOffsetX}px) scale(0.5)`, opacity: 0 }
    ], {
        duration: randomDuration,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    animation.onfinish = () => {
        heart.remove();
    };
}

// Add parallax effect on scroll
window.addEventListener('scroll', function() {
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach((heart, index) => {
        const scrollY = window.scrollY;
        heart.style.transform = `translateY(${scrollY * (0.1 + index * 0.05)}px)`;
    });
});

// Handle Response Form Submission
const responseForm = document.getElementById('responseForm');
const successMessage = document.getElementById('successMessage');
const responsesDisplay = document.getElementById('responses');

responseForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const feeling = document.getElementById('feeling').value;

    let responses = JSON.parse(localStorage.getItem('responses')) || [];

    const newResponse = {
        id: Date.now(),
        name: name,
        email: email,
        message: message,
        feeling: feeling,
        timestamp: new Date().toLocaleString()
    };

    responses.push(newResponse);
    localStorage.setItem('responses', JSON.stringify(responses));

    responseForm.style.display = 'none';
    successMessage.style.display = 'block';

    displayResponses(responses);

    setTimeout(() => {
        responseForm.reset();
        responseForm.style.display = 'block';
        successMessage.style.display = 'none';
    }, 3000);
});

function displayResponses(responses) {
    responsesDisplay.innerHTML = '';

    if (responses.length === 0) {
        responsesDisplay.innerHTML = '<p style="text-align: center; color: #999;">No responses yet...</p>';
        return;
    }

    const title = document.createElement('h3');
    title.textContent = `💕 ${responses.length} Response${responses.length !== 1 ? 's' : ''} Received`;
    title.style.textAlign = 'center';
    title.style.color = '#764ba2';
    title.style.marginBottom = '30px';
    responsesDisplay.appendChild(title);

    responses.reverse().forEach((response, index) => {
        const responseDiv = document.createElement('div');
        responseDiv.className = 'response-item';
        
        const feelingEmojis = {
            'loved': '💕',
            'happy': '😊',
            'hopeful': '🌟',
            'thoughtful': '🤔',
            'forgiving': '🕊️',
            'confused': '😕',
            'hurt': '💔'
        };

        const feelingEmoji = feelingEmojis[response.feeling] || '💭';

        responseDiv.innerHTML = `
            <h4>✨ ${response.name}</h4>
            <div class="response-feeling">${feelingEmoji} Feeling: ${response.feeling.charAt(0).toUpperCase() + response.feeling.slice(1)}</div>
            <p>${response.message}</p>
            <small style="color: #999;">Received on ${response.timestamp}</small>
        `;

        responsesDisplay.appendChild(responseDiv);
    });
}

// Load existing responses when page loads
window.addEventListener('load', function() {
    const responses = JSON.parse(localStorage.getItem('responses')) || [];
    if (responses.length > 0) {
        displayResponses(responses);
    }
});

// Intersection Observer for section animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease-in';
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Gallery lightbox effect
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const src = img.src;
        const alt = img.alt;
        
        const lightbox = document.createElement('div');
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            cursor: pointer;
            animation: fadeIn 0.3s ease;
        `;
        
        const imgElement = document.createElement('img');
        imgElement.src = src;
        imgElement.alt = alt;
        imgElement.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            border-radius: 10px;
            box-shadow: 0 0 50px rgba(255, 255, 255, 0.3);
        `;
        
        lightbox.appendChild(imgElement);
        document.body.appendChild(lightbox);
        
        lightbox.addEventListener('click', () => {
            lightbox.remove();
        });
    });
});

console.log('💕 This love letter was created with love 💕');
console.log('Customize the message in index.html to make it truly personal!');
