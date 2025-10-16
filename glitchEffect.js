// glitchEffect.js - Quantum Glitch Effects
class GlitchEffect {
    constructor() {
        this.glitchElements = [];
        this.init();
    }

    init() {
        this.findGlitchElements();
        this.startRandomGlitches();
    }

    findGlitchElements() {
        this.glitchElements = document.querySelectorAll('.glitch-text');
    }

    applyGlitch(element) {
        if (!element.classList.contains('glitching')) {
            element.classList.add('glitching');
            
            // Random glitch parameters
            const duration = 100 + Math.random() * 200;
            const intensity = 2 + Math.random() * 3;
            
            // Apply glitch styles
            element.style.setProperty('--glitch-x', `${intensity}px`);
            element.style.setProperty('--glitch-y', `${intensity}px`);
            
            // Remove glitch after duration
            setTimeout(() => {
                element.classList.remove('glitching');
            }, duration);
        }
    }

    startRandomGlitches() {
        setInterval(() => {
            if (this.glitchElements.length > 0 && Math.random() < 0.3) {
                const randomElement = this.glitchElements[
                    Math.floor(Math.random() * this.glitchElements.length)
                ];
                this.applyGlitch(randomElement);
            }
        }, 2000);
    }

    // Manual glitch trigger
    triggerGlitch(selector) {
        const element = document.querySelector(selector);
        if (element) {
            this.applyGlitch(element);
        }
    }
}

// Add glitch CSS dynamically
const glitchStyles = `
.glitch-text.glitching {
    animation: glitch-skew 0.1s linear infinite;
}

@keyframes glitch-skew {
    0% { transform: translate(0); }
    20% { transform: translate(-2px, 2px); }
    40% { transform: translate(-2px, -2px); }
    60% { transform: translate(2px, 2px); }
    80% { transform: translate(2px, -2px); }
    100% { transform: translate(0); }
}
`;

// Inject glitch styles
const styleSheet = document.createElement('style');
styleSheet.textContent = glitchStyles;
document.head.appendChild(styleSheet);

// Initialize Glitch Effect
document.addEventListener('DOMContentLoaded', () => {
    window.glitchEffect = new GlitchEffect();
});