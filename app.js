// Presentation Application JavaScript
class PresentationController {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 10;
        this.slides = document.querySelectorAll('.slide');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.slideCounter = document.getElementById('slideCounter');
        this.performanceChart = null;
        
        this.init();
    }
    
    init() {
        this.setupNavigation();
        this.setupKeyboardNavigation();
        this.updateSlideCounter();
        this.updateNavigationButtons();
        this.initializeCharts();
        this.setupInteractiveElements();
    }
    
    setupNavigation() {
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
    }
    
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (event) => {
            switch(event.key) {
                case 'ArrowRight':
                case ' ':
                case 'PageDown':
                    event.preventDefault();
                    this.nextSlide();
                    break;
                case 'ArrowLeft':
                case 'PageUp':
                    event.preventDefault();
                    this.previousSlide();
                    break;
                case 'Home':
                    event.preventDefault();
                    this.goToSlide(1);
                    break;
                case 'End':
                    event.preventDefault();
                    this.goToSlide(this.totalSlides);
                    break;
                case 'Escape':
                    // Could be used for fullscreen toggle in the future
                    break;
            }
        });
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.goToSlide(this.currentSlide + 1);
        }
    }
    
    previousSlide() {
        if (this.currentSlide > 1) {
            this.goToSlide(this.currentSlide - 1);
        }
    }
    
    goToSlide(slideNumber) {
        if (slideNumber < 1 || slideNumber > this.totalSlides) return;
        
        // Remove active class from current slide
        const currentSlideEl = document.getElementById(`slide-${this.currentSlide}`);
        currentSlideEl.classList.remove('active');
        
        // Add active class to target slide
        const targetSlideEl = document.getElementById(`slide-${slideNumber}`);
        targetSlideEl.classList.add('active');
        
        // Update current slide
        this.currentSlide = slideNumber;
        
        // Update UI
        this.updateSlideCounter();
        this.updateNavigationButtons();
        
        // Handle slide-specific initialization
        this.handleSlideTransition(slideNumber);
    }
    
    updateSlideCounter() {
        this.slideCounter.textContent = `${this.currentSlide} / ${this.totalSlides}`;
    }
    
    updateNavigationButtons() {
        this.prevBtn.disabled = this.currentSlide === 1;
        this.nextBtn.disabled = this.currentSlide === this.totalSlides;
    }
    
    handleSlideTransition(slideNumber) {
        // Initialize charts when reaching results slide
        if (slideNumber === 6 && !this.performanceChart) {
            setTimeout(() => this.initializeCharts(), 300);
        }
        
        // Add entrance animations
        const slideContent = document.querySelector(`#slide-${slideNumber} .slide-content`);
        if (slideContent) {
            slideContent.style.animation = 'none';
            setTimeout(() => {
                slideContent.style.animation = '';
            }, 10);
        }
    }
    
    initializeCharts() {
        const ctx = document.getElementById('performanceChart');
        if (!ctx) return;
        
        const chartData = {
            labels: ['Linear Regression', 'Random Forest', 'XGBoost', 'LSTM'],
            datasets: [
                {
                    label: 'R² Score',
                    data: [0.712, 0.851, 0.982, 0.823],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
                    borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
                    borderWidth: 2
                }
            ]
        };
        
        const config = {
            type: 'bar',
            data: chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Model Performance Comparison (R² Score)',
                        font: {
                            size: 16,
                            weight: 'bold'
                        },
                        color: '#1e3a8a'
                    },
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 1.0,
                        ticks: {
                            callback: function(value) {
                                return (value * 100).toFixed(0) + '%';
                            }
                        },
                        title: {
                            display: true,
                            text: 'R² Score',
                            font: {
                                weight: 'bold'
                            }
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'ML Models',
                            font: {
                                weight: 'bold'
                            }
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutBounce'
                }
            }
        };
        
        this.performanceChart = new Chart(ctx, config);
    }
    
    setupInteractiveElements() {
        // Architecture layer interactions
        const archLayers = document.querySelectorAll('.arch-layer');
        archLayers.forEach(layer => {
            layer.addEventListener('click', () => {
                this.highlightArchLayer(layer);
            });
        });
        
        // Method step hover effects
        const methodSteps = document.querySelectorAll('.method-step');
        methodSteps.forEach((step, index) => {
            step.addEventListener('mouseenter', () => {
                this.animateMethodStep(step, index);
            });
        });
        
        // Timeline item interactions
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach(item => {
            item.addEventListener('click', () => {
                this.expandTimelineItem(item);
            });
        });
        
        // Scenario card interactions
        const scenarioCards = document.querySelectorAll('.scenario-card');
        scenarioCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.highlightScenario(card);
            });
            
            card.addEventListener('mouseleave', () => {
                this.unhighlightScenario(card);
            });
        });
        
        // Result item animations
        const resultItems = document.querySelectorAll('.result-item.highlight');
        resultItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.animation = 'pulse 2s infinite';
            }, index * 500);
        });
        
        // Tech stack item interactions
        const techItems = document.querySelectorAll('.tech-item');
        techItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'scale(1.05)';
                item.style.backgroundColor = 'var(--ieee-orange)';
                item.style.color = 'white';
                item.style.transition = 'all 0.2s ease';
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'scale(1)';
                item.style.backgroundColor = '';
                item.style.color = '';
            });
        });
    }
    
    highlightArchLayer(layer) {
        // Reset all layers
        const allLayers = document.querySelectorAll('.arch-layer');
        allLayers.forEach(l => {
            l.style.opacity = '0.6';
            l.style.transform = 'scale(0.95)';
        });
        
        // Highlight selected layer
        layer.style.opacity = '1';
        layer.style.transform = 'scale(1.02)';
        layer.style.boxShadow = '0 8px 25px rgba(30, 58, 138, 0.3)';
        
        // Reset after 2 seconds
        setTimeout(() => {
            allLayers.forEach(l => {
                l.style.opacity = '';
                l.style.transform = '';
                l.style.boxShadow = '';
            });
        }, 2000);
    }
    
    animateMethodStep(step, index) {
        const stepNumber = step.querySelector('.step-number');
        stepNumber.style.animation = 'bounce 0.6s ease';
        
        // Show additional details
        const details = document.createElement('div');
        details.className = 'step-details';
        details.innerHTML = this.getMethodStepDetails(index);
        
        if (!step.querySelector('.step-details')) {
            step.appendChild(details);
            setTimeout(() => {
                details.style.opacity = '1';
                details.style.transform = 'translateY(0)';
            }, 100);
        }
    }
    
    getMethodStepDetails(index) {
        const details = [
            'Multi-source data integration with real-time preprocessing pipeline',
            'Advanced feature creation including temporal patterns and efficiency metrics',
            'Hyperparameter optimization with cross-validation and ensemble methods',
            'Context-aware recommendations using domain-specific knowledge bases'
        ];
        
        return `<p class="detail-text">${details[index]}</p>`;
    }
    
    expandTimelineItem(item) {
        const content = item.querySelector('.timeline-content');
        const isExpanded = content.classList.contains('expanded');
        
        // Reset all timeline items
        document.querySelectorAll('.timeline-content').forEach(tc => {
            tc.classList.remove('expanded');
            tc.style.maxHeight = '';
        });
        
        if (!isExpanded) {
            content.classList.add('expanded');
            content.style.maxHeight = content.scrollHeight + 50 + 'px';
            
            // Add implementation details
            if (!content.querySelector('.implementation-roadmap')) {
                const roadmap = this.createImplementationRoadmap(item);
                content.appendChild(roadmap);
            }
        }
    }
    
    createImplementationRoadmap(item) {
        const roadmap = document.createElement('div');
        roadmap.className = 'implementation-roadmap';
        
        const phaseClass = item.classList.contains('upcoming') ? 'phase2' : 
                          item.classList.contains('future') ? 'phase3' : 'phase1';
        
        const roadmapData = {
            phase1: ['XGBoost model deployment', 'LLM integration', 'React dashboard', 'Performance monitoring'],
            phase2: ['RAG system implementation', 'Agent framework setup', 'Knowledge base creation', 'Autonomous decision engine'],
            phase3: ['Multi-agent coordination', 'Human-AI interface', 'Industry 5.0 protocols', 'Collaborative workflows']
        };
        
        roadmap.innerHTML = `
            <h4>Implementation Steps:</h4>
            <ul class="roadmap-steps">
                ${roadmapData[phaseClass].map(step => `<li>${step}</li>`).join('')}
            </ul>
        `;
        
        return roadmap;
    }
    
    highlightScenario(card) {
        card.style.transform = 'translateY(-8px)';
        card.style.boxShadow = '0 12px 25px rgba(30, 58, 138, 0.15)';
        
        const enhanced = card.querySelector('.enhanced-approach');
        enhanced.style.backgroundColor = 'var(--color-bg-3)';
        enhanced.style.borderLeftColor = 'var(--ieee-orange)';
        enhanced.style.borderLeftWidth = '6px';
    }
    
    unhighlightScenario(card) {
        card.style.transform = '';
        card.style.boxShadow = '';
        
        const enhanced = card.querySelector('.enhanced-approach');
        enhanced.style.backgroundColor = '';
        enhanced.style.borderLeftColor = '';
        enhanced.style.borderLeftWidth = '';
    }
    
    // Progress tracking for presentation
    trackProgress() {
        const progress = (this.currentSlide / this.totalSlides) * 100;
        
        // Store in session for persistence
        try {
            sessionStorage.setItem('presentationProgress', JSON.stringify({
                currentSlide: this.currentSlide,
                timestamp: new Date().toISOString()
            }));
        } catch (e) {
            // Ignore storage errors in sandbox
        }
        
        return progress;
    }
    
    // Accessibility enhancements
    announceSlideChange() {
        const slideTitle = document.querySelector(`#slide-${this.currentSlide} h1`);
        if (slideTitle) {
            const announcement = document.createElement('div');
            announcement.setAttribute('aria-live', 'polite');
            announcement.setAttribute('aria-atomic', 'true');
            announcement.className = 'sr-only';
            announcement.textContent = `Slide ${this.currentSlide}: ${slideTitle.textContent}`;
            
            document.body.appendChild(announcement);
            setTimeout(() => document.body.removeChild(announcement), 1000);
        }
    }
    
    // Presentation utilities
    enterFullscreen() {
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
        }
    }
    
    exitFullscreen() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

// Additional animations and effects
const addCustomAnimations = () => {
    // Add pulse animation for important elements
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        @keyframes bounce {
            0%, 20%, 53%, 80%, 100% { transform: translateY(0); }
            40%, 43% { transform: translateY(-8px); }
            70% { transform: translateY(-4px); }
            90% { transform: translateY(-2px); }
        }
        
        .step-details {
            margin-top: 12px;
            padding: 12px;
            background: rgba(30, 58, 138, 0.05);
            border-radius: 6px;
            opacity: 0;
            transform: translateY(10px);
            transition: all 0.3s ease;
        }
        
        .detail-text {
            margin: 0;
            font-size: 13px;
            color: var(--color-text-secondary);
            font-style: italic;
        }
        
        .implementation-roadmap {
            margin-top: 16px;
            padding: 16px;
            background: var(--color-bg-1);
            border-radius: 8px;
            border-left: 3px solid var(--ieee-orange);
        }
        
        .implementation-roadmap h4 {
            margin: 0 0 12px 0;
            color: var(--ieee-blue);
            font-size: 14px;
        }
        
        .roadmap-steps {
            margin: 0;
            padding-left: 16px;
        }
        
        .roadmap-steps li {
            margin-bottom: 6px;
            font-size: 13px;
            color: var(--color-text-secondary);
        }
        
        .timeline-content.expanded {
            transition: max-height 0.4s ease;
        }
    `;
    document.head.appendChild(style);
};

// Performance monitoring
const initPerformanceMonitoring = () => {
    // Track slide transitions for optimization
    let transitionTimes = [];
    
    const trackTransition = (slideNumber) => {
        const startTime = performance.now();
        
        requestAnimationFrame(() => {
            const endTime = performance.now();
            transitionTimes.push({
                slide: slideNumber,
                duration: endTime - startTime
            });
            
            // Keep only last 10 transitions
            if (transitionTimes.length > 10) {
                transitionTimes.shift();
            }
        });
    };
    
    // Expose for debugging
    window.getPerformanceStats = () => {
        const avgTransitionTime = transitionTimes.reduce((acc, t) => acc + t.duration, 0) / transitionTimes.length;
        return {
            averageTransitionTime: avgTransitionTime,
            totalTransitions: transitionTimes.length,
            recentTransitions: transitionTimes.slice(-5)
        };
    };
};

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main presentation controller
    window.presentationController = new PresentationController();
    
    // Add custom animations
    addCustomAnimations();
    
    // Initialize performance monitoring
    initPerformanceMonitoring();
    
    // Add loading completion indicator
    document.body.classList.add('presentation-loaded');
    
    console.log('🎯 IEEE INDISCON 2025 Presentation Ready!');
    console.log('📊 Use arrow keys or navigation buttons to control slides');
    console.log('🔍 Performance stats available via window.getPerformanceStats()');
});

// Handle window resize for responsive charts
window.addEventListener('resize', () => {
    if (window.presentationController?.performanceChart) {
        window.presentationController.performanceChart.resize();
    }
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PresentationController };
}