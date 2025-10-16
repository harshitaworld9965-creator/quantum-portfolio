// script.js - Quantum Matrix Portfolio Main Script
class QuantumPortfolio {
    constructor() {
        this.currentTheme = 'dark';
        this.typingTitle = document.getElementById('typingTitle');
        this.navOrb = document.getElementById('navOrb');
        this.navMenu = document.getElementById('navMenu');
        this.skillMatrix = document.getElementById('skillMatrix');
        
        this.skills = [
            { name: 'Python', category: 'ai-ml', level: 95 },
            { name: 'TensorFlow', category: 'ai-ml', level: 85 },
            { name: 'PyTorch', category: 'ai-ml', level: 80 },
            { name: 'Machine Learning', category: 'ai-ml', level: 90 },
            { name: 'Deep Learning', category: 'ai-ml', level: 85 },
            { name: 'Pandas', category: 'data-science', level: 90 },
            { name: 'NumPy', category: 'data-science', level: 88 },
            { name: 'SQL', category: 'data-science', level: 85 },
            { name: 'Data Visualization', category: 'data-science', level: 82 },
            { name: 'React', category: 'frontend', level: 75 },
            { name: 'Three.js', category: 'frontend', level: 70 },
            { name: 'D3.js', category: 'frontend', level: 65 },
            { name: 'Node.js', category: 'backend', level: 78 },
            { name: 'FastAPI', category: 'backend', level: 80 },
            { name: 'MongoDB', category: 'backend', level: 75 },
            { name: 'Git', category: 'tools', level: 90 },
            { name: 'Docker', category: 'tools', level: 75 },
            { name: 'AWS', category: 'tools', level: 70 }
        ];

        this.init();
    }

    init() {
        this.initTypingAnimation();
    this.initNavigation(); 
    this.initThemeToggle();
    this.initSkillMatrix();
    this.initNeuralTimeline(); // ADD THIS LINE
    this.initScrollAnimations();
    this.initProjectInteractions();
    this.initContactInteractions();
    }

    // Typing Animation for Title
    initTypingAnimation() {
        const title = "AI/ML Alchemist";
        let i = 0;
        
        const typeWriter = () => {
            if (i < title.length) {
                this.typingTitle.innerHTML += title.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Start blinking cursor
                setInterval(() => {
                    const cursor = document.querySelector('.cursor');
                    cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
                }, 500);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }

    // Quantum Orb Navigation
    initNavigation() {
        this.navOrb.addEventListener('click', () => {
            this.navMenu.classList.toggle('active');
            this.navOrb.classList.toggle('expanded');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.navOrb.contains(e.target) && !this.navMenu.contains(e.target)) {
                this.navMenu.classList.remove('active');
                this.navOrb.classList.remove('expanded');
            }
        });

        // Smooth scroll for nav links
        document.querySelectorAll('.nav-node').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Close menu after click
                    this.navMenu.classList.remove('active');
                    this.navOrb.classList.remove('expanded');
                }
            });
        });
    }

    // Theme Toggle
    initThemeToggle() {
        const themeToggle = document.querySelector('.theme-toggle');
        
        themeToggle.addEventListener('click', () => {
            this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', this.currentTheme);
            
            // Update toggle label
            const label = themeToggle.querySelector('.toggle-label');
            label.textContent = this.currentTheme === 'dark' ? 'MATRIX MODE' : 'NEON MODE';
            
            // Trigger glitch effect
            if (window.glitchEffect) {
                window.glitchEffect.triggerGlitch('.section-title');
            }
        });
    }

    // Skill Matrix Grid
    initSkillMatrix() {
        this.skills.forEach(skill => {
            const skillNode = document.createElement('div');
            skillNode.className = `skill-node ${skill.category}`;
            skillNode.innerHTML = `
                <div class="node-content">
                    <span class="skill-name">${skill.name}</span>
                    <div class="skill-level">
                        <div class="level-bar" style="width: ${skill.level}%"></div>
                    </div>
                    <span class="skill-percent">${skill.level}%</span>
                </div>
                <div class="node-glow"></div>
            `;
            
            skillNode.addEventListener('mouseenter', () => {
                this.activateSkillNode(skillNode);
            });
            
            this.skillMatrix.appendChild(skillNode);
        });
    }

    activateSkillNode(node) {
        node.classList.add('active');
        setTimeout(() => {
            node.classList.remove('active');
        }, 2000);
    }

    // Scroll Animations
    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Trigger glitch for section titles
                    const title = entry.target.querySelector('.section-title');
                    if (title && window.glitchEffect) {
                        setTimeout(() => {
                            window.glitchEffect.triggerGlitch('.section-title');
                        }, 300);
                    }
                }
            });
        }, observerOptions);

        // Observe all sections
        document.querySelectorAll('section').forEach(section => {
            section.classList.add('fade-in');
            observer.observe(section);
        });
    }

    // Project Card Interactions
    initProjectInteractions() {
        document.querySelectorAll('.quantum-data-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.zIndex = '10';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.zIndex = '1';
            });
            
            // Click to expand project details (future enhancement)
            card.addEventListener('click', () => {
                const project = card.getAttribute('data-project');
                console.log(`Project selected: ${project}`);
                // Could open modal or expand details here
            });
        });
    }
// Add this method to the QuantumPortfolio class
initNeuralTimeline() {
    const timelineData = [
        {
            date: "2024 - PRESENT",
            title: "AI Research & Development",
            description: "Building cutting-edge AI systems including RAG applications, healthcare ML models, and financial anomaly detection systems."
        },
        {
            date: "2023 - 2024", 
            title: "Machine Learning Engineering",
            description: "Developed production ML systems and deepened expertise in deep learning, computer vision, and natural language processing."
        },
        {
            date: "2022 - 2023",
            title: "Data Science Foundation", 
            description: "Mastered data analysis, visualization, and statistical modeling while building foundational AI/ML projects."
        },
        {
            date: "2021 - 2022",
            title: "Software Engineering Start",
            description: "Began the journey into programming with Python, web development, and software engineering principles."
        }
    ];

    const timelineContainer = document.querySelector('.neural-timeline');
    
    timelineData.forEach((item, index) => {
        const timelineNode = document.createElement('div');
        timelineNode.className = 'timeline-node';
        timelineNode.innerHTML = `
            <div class="timeline-date">${item.date}</div>
            <div class="timeline-title">${item.title}</div>
            <div class="timeline-description">${item.description}</div>
        `;
        
        timelineContainer.appendChild(timelineNode);
    });
}
    // Contact Interactions
    initContactInteractions() {
        document.querySelectorAll('.contact-node').forEach(node => {
            node.addEventListener('click', () => {
                const contactType = node.getAttribute('data-contact');
                this.handleContactClick(contactType);
            });
        });
    }

    initContactInteractions() {
    document.querySelectorAll('.contact-node').forEach(node => {
        // Click to open contact
        node.addEventListener('click', () => {
            const contactType = node.getAttribute('data-contact');
            this.handleContactClick(contactType, node);
        });

        // Hover effects
        node.addEventListener('mouseenter', () => {
            this.activateContactNode(node);
        });

        node.addEventListener('mouseleave', () => {
            this.deactivateContactNode(node);
        });
    });
}

activateContactNode(node) {
    node.classList.add('connecting');
    
    // Trigger connection lines
    const lines = document.querySelectorAll('.line');
    lines.forEach(line => {
        line.style.animationPlayState = 'running';
    });
}

deactivateContactNode(node) {
    node.classList.remove('connecting');
}

handleContactClick(type, node) {
    // Your actual contact URLs - UPDATE THESE WITH YOUR REAL LINKS:
    const urls = {
        github: 'https://github.com/harshitaworld9965-creator',
        linkedin: 'https://www.linkedin.com/in/harshita-deswal-292b44198/', // ← REPLACE THIS
        email: 'mailto:harshitaworld9965@gmail.com' // ← REPLACE THIS
    };
    
    if (urls[type]) {
        // Enhanced quantum animation
        node.style.animation = 'contactPulse 0.6s ease';
        
        // Add a brief delay for the animation to play
        setTimeout(() => {
            if (type === 'email') {
                window.location.href = urls[type];
            } else {
                window.open(urls[type], '_blank', 'noopener,noreferrer');
            }
        }, 400);
        
        // Reset animation
        setTimeout(() => {
            node.style.animation = '';
        }, 1000);
    }
}

}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.quantumPortfolio = new QuantumPortfolio();
});

// Add CSS for fade-in animations
const fadeStyles = `
section {
    opacity: 0;
    transform: translateY(50px);
    transition: all 0.8s ease;
}

section.visible {
    opacity: 1;
    transform: translateY(0);
}

.quantum-data-card {
    opacity: 0;
    transform: translateY(30px) scale(0.9);
    transition: all 0.6s ease;
}

section.visible .quantum-data-card {
    opacity: 1;
    transform: translateY(0) scale(1);
}

section.visible .quantum-data-card:nth-child(1) { transition-delay: 0.1s; }
section.visible .quantum-data-card:nth-child(2) { transition-delay: 0.2s; }
section.visible .quantum-data-card:nth-child(3) { transition-delay: 0.3s; }
`;

// Inject fade styles
const fadeStyleSheet = document.createElement('style');
fadeStyleSheet.textContent = fadeStyles;
document.head.appendChild(fadeStyleSheet);