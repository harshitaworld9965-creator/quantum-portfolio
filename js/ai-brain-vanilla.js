class AIBrainVisualization {
    constructor() {
        console.log('Initializing AI Brain Visualization...');
        
        this.container = document.getElementById('brain-container');
        this.systemDisplay = document.getElementById('system-display');
        this.activeSystem = null;
        this.brainMeshes = []; // Store all brain section meshes
        
        this.systems = {
            'deep-learning': { 
                color: 0x00ffea, 
                position: [0, 0.8, 0], 
                rotation: [0, 0, 0],
                title: 'Deep Learning',
                description: 'The AI Brain - Neural networks, pattern recognition, transformers',
                icon: '🧠'
            },
            'software-engineering': { 
                color: 0x8b5cf6, 
                position: [-0.8, 0, 0], 
                rotation: [0, 0, Math.PI/2],
                title: 'Software Engineering',
                description: 'The Nervous System - Architecture, APIs, scalable infrastructure',
                icon: '⚡'
            },
            'front-end': { 
                color: 0xf59e0b, 
                position: [0.8, 0, 0], 
                rotation: [0, 0, -Math.PI/2],
                title: 'Front-end', 
                description: 'The User Interface - Experiences, demos, visualization',
                icon: '🎨'
            },
            'mlops': { 
                color: 0x10b981, 
                position: [0, -0.8, 0], 
                rotation: [0, 0, Math.PI],
                title: 'MLOps',
                description: 'The Circulatory System - Deployment, monitoring, CI/CD pipelines',
                icon: '🔄'
            }
        };
        
        this.init();
    }
    
    init() {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0a1a);
        
        // Camera
        const aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera = new THREE.PerspectiveCamera(50, aspect, 0.1, 1000);
        this.camera.position.set(4, 4, 4);
        this.camera.lookAt(0, 0, 0);
        
        // Renderer
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            alpha: true 
        });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);
        
        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        this.scene.add(directionalLight);
        
        // Create interactive brain
        this.createInteractiveBrain();
        
        // Setup mouse interactions
        this.setupInteractions();
        
        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Start animation
        this.animate();
    }
    
    createInteractiveBrain() {
        this.brainGroup = new THREE.Group();
        
        // Create 4 interactive quarter spheres
        Object.entries(this.systems).forEach(([systemName, system]) => {
            const geometry = new THREE.SphereGeometry(1, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2);
            const material = new THREE.MeshStandardMaterial({ 
                color: system.color,
                transparent: true,
                opacity: 0.8,
                emissive: system.color,
                emissiveIntensity: 0, // Start with no emission
                side: THREE.DoubleSide
            });
            
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(...system.position);
            mesh.rotation.set(...system.rotation);
            
            // Store system data for interactivity
            mesh.userData = {
                system: systemName,
                originalColor: system.color,
                isInteractive: true
            };
            
            this.brainMeshes.push(mesh);
            this.brainGroup.add(mesh);
        });
        
        // Central connector
        const centerGeometry = new THREE.SphereGeometry(0.4, 16, 16);
        const centerMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xffffff,
            emissive: 0x333333,
            transparent: true,
            opacity: 0.8
        });
        const center = new THREE.Mesh(centerGeometry, centerMaterial);
        this.brainGroup.add(center);
        
        this.scene.add(this.brainGroup);
    }
    
    setupInteractions() {
        // Mouse and raycaster for hover detection
        this.mouse = new THREE.Vector2();
        this.raycaster = new THREE.Raycaster();
        
        // Mouse move event
        this.container.addEventListener('mousemove', (event) => {
            this.onMouseMove(event);
        });
        
        // Mouse leave event
        this.container.addEventListener('mouseleave', () => {
            this.highlightSystem(null);
        });
        
        // Click event for mobile
        this.container.addEventListener('click', (event) => {
            this.onMouseMove(event);
        });
        
        // Also make skill cards interactive
        this.setupSkillCardInteractions();
    }
    
    setupSkillCardInteractions() {
        document.querySelectorAll('.skill-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                const system = card.dataset.system;
                this.highlightSystem(system);
            });
            
            card.addEventListener('mouseleave', () => {
                this.highlightSystem(null);
            });
            
            card.addEventListener('click', () => {
                const system = card.dataset.system;
                this.highlightSystem(system);
            });
        });
    }
    
    onMouseMove(event) {
        // Calculate mouse position in normalized device coordinates (-1 to +1)
        const rect = this.container.getBoundingClientRect();
        this.mouse.x = ((event.clientX - rect.left) / this.container.clientWidth) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / this.container.clientHeight) * 2 + 1;
        
        // Update the raycaster
        this.raycaster.setFromCamera(this.mouse, this.camera);
        
        // Calculate objects intersecting the picking ray
        const intersects = this.raycaster.intersectObjects(this.brainMeshes);
        
        if (intersects.length > 0) {
            const intersectedObject = intersects[0].object;
            if (intersectedObject.userData.isInteractive) {
                this.highlightSystem(intersectedObject.userData.system);
                this.container.style.cursor = 'pointer';
            }
        } else {
            this.highlightSystem(null);
            this.container.style.cursor = 'default';
        }
    }
    
    highlightSystem(system) {
        if (this.activeSystem === system) return;
        
        this.activeSystem = system;
        
        // Update all brain meshes
        this.brainMeshes.forEach(mesh => {
            const material = mesh.material;
            const isActive = mesh.userData.system === system;
            
            if (isActive) {
                // Highlight active system
                material.emissiveIntensity = 0.5;
                material.opacity = 1;
                material.color.set(mesh.userData.originalColor);
            } else {
                // Dim inactive systems
                material.emissiveIntensity = 0;
                material.opacity = system ? 0.5 : 0.8; // Dim more if another system is active
            }
        });
        
        // Update the system info display
        this.updateSystemDisplay(system);
    }
    
    updateSystemDisplay(system) {
        if (system && this.systems[system]) {
            const systemInfo = this.systems[system];
            const colorHex = this.getColorHex(systemInfo.color);
            
            this.systemDisplay.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                    <span style="font-size: 1.5em;">${systemInfo.icon}</span>
                    <h3 style="margin: 0; color: ${colorHex};">${systemInfo.title}</h3>
                </div>
                <p style="margin: 0; line-height: 1.5; opacity: 0.9;">${systemInfo.description}</p>
            `;
            
            // Add pulsing border animation
            this.systemDisplay.style.borderLeft = `4px solid ${colorHex}`;
            this.systemDisplay.style.background = `rgba(${this.hexToRgb(colorHex)}, 0.1)`;
            
        } else {
            // Default state
            this.systemDisplay.innerHTML = `
                <h3 style="background: linear-gradient(45deg, #f59e0b, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin: 0 0 10px 0;">Full-Stack AI Mind</h3>
                <p style="margin: 0; line-height: 1.5; opacity: 0.8;">Hover over different brain regions to explore the systems</p>
            `;
            this.systemDisplay.style.borderLeft = '4px solid rgba(255,255,255,0.3)';
            this.systemDisplay.style.background = 'rgba(255,255,255,0.05)';
        }
    }
    
    getColorHex(threeColor) {
        return '#' + threeColor.toString(16).padStart(6, '0');
    }
    
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? 
            `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` 
            : '255, 255, 255';
    }
    
    onWindowResize() {
        this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        // Slow, smooth rotation
        if (this.brainGroup) {
            this.brainGroup.rotation.y += 0.005;
            
            // Add subtle floating animation
            this.brainGroup.position.y = Math.sin(Date.now() * 0.001) * 0.1;
        }
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize when everything is loaded
window.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure everything is ready
    setTimeout(() => {
        new AIBrainVisualization();
    }, 100);
});