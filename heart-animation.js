document.addEventListener('DOMContentLoaded', () => {
    const createHeart = () => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        heart.style.left = `${Math.random() * 100}vw`; 
        const size = Math.random() * 20 + 15;
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.animationDuration = `${Math.random() * 5 + 4}s`; 
        heart.style.animationDelay = `-${Math.random() * 5}s`; 

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 9000); 
    };

    setInterval(createHeart, 200); 
});