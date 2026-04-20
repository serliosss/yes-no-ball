// Генерация звёздного неба
function initStars() {
    if (document.getElementById('stars-container')) return;
    
    const starsContainer = document.createElement('div');
    starsContainer.id = 'stars-container';
    starsContainer.style.position = 'fixed';
    starsContainer.style.top = '0';
    starsContainer.style.left = '0';
    starsContainer.style.width = '100%';
    starsContainer.style.height = '100%';
    starsContainer.style.pointerEvents = 'none';
    starsContainer.style.zIndex = '0';
    starsContainer.style.overflow = 'hidden';
    document.body.insertBefore(starsContainer, document.body.firstChild);
    
    // Не трогаем фон body! Оставляем градиент из CSS.
    
    const starCount = 250;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        let size = Math.random() * 2.5 + 0.8;
        let isBig = false;
        if (Math.random() < 0.05) {
            size = Math.random() * 3 + 3;
            isBig = true;
            star.classList.add('big-star');
        }
        
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        const duration = isBig ? Math.random() * 5 + 4 : Math.random() * 3 + 1.5;
        const delay = Math.random() * 10;
        star.style.animation = `twinkle ${duration}s infinite ease-in-out`;
        star.style.animationDelay = `${delay}s`;
        
        if (isBig) {
            star.style.boxShadow = '0 0 6px rgba(255,255,200,0.8)';
        } else {
            star.style.boxShadow = '0 0 2px rgba(255,255,200,0.5)';
        }
        
        starsContainer.appendChild(star);
    }
    
    for (let i = 0; i < 8; i++) {
        const nebula = document.createElement('div');
        nebula.classList.add('nebula');
        const size = Math.random() * 30 + 15;
        nebula.style.width = `${size}px`;
        nebula.style.height = `${size}px`;
        nebula.style.left = `${Math.random() * 100}%`;
        nebula.style.top = `${Math.random() * 100}%`;
        nebula.style.opacity = Math.random() * 0.3 + 0.1;
        nebula.style.animation = `nebulaPulse ${Math.random() * 10 + 8}s infinite alternate`;
        starsContainer.appendChild(nebula);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStars);
} else {
    initStars();
}