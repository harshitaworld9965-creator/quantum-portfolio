// matrixRain.js - Quantum Matrix Binary Rain Effect
class MatrixRain {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container.appendChild(this.canvas);
        
        this.drops = [];
        this.fontSize = 14;
        this.columns = 0;
        this.speed = 2;
        
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }

    init() {
        this.resize();
        this.createDrops();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        this.createDrops();
    }

    createDrops() {
        this.drops = [];
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = {
                x: i * this.fontSize,
                y: Math.random() * -this.canvas.height,
                speed: 2 + Math.random() * 3,
                length: 10 + Math.floor(Math.random() * 20),
                characters: this.generateCharacters(20)
            };
        }
    }

    generateCharacters(length) {
        const chars = '010101010110010101011010010101010101';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    draw() {
        // Semi-transparent black background for trail effect
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Matrix green for characters
        this.ctx.fillStyle = '#00ff00';
        this.ctx.font = `${this.fontSize}px 'Source Code Pro', monospace`;

        this.drops.forEach((drop, i) => {
            // Draw each character in the drop with fading effect
            for (let j = 0; j < drop.length; j++) {
                const charY = drop.y + (j * this.fontSize);
                if (charY > 0 && charY < this.canvas.height) {
                    const opacity = 1 - (j / drop.length);
                    this.ctx.fillStyle = `rgba(0, 255, 0, ${opacity})`;
                    
                    // Occasionally add pink characters for quantum effect
                    if (Math.random() < 0.02) {
                        this.ctx.fillStyle = `rgba(255, 20, 147, ${opacity})`;
                    }
                    
                    const char = drop.characters.charAt(j);
                    this.ctx.fillText(char, drop.x, charY);
                }
            }

            // Move drop down
            drop.y += drop.speed;

            // Reset drop when it goes off screen
            if (drop.y > this.canvas.height + (drop.length * this.fontSize)) {
                drop.y = Math.random() * -100;
                drop.speed = 2 + Math.random() * 3;
                drop.characters = this.generateCharacters(20);
            }
        });
    }

    animate() {
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize Matrix Rain when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MatrixRain('matrixRain');
});