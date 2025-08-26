export class InputHandler {
    constructor() {
        this.keys = {};
        this.keyPressCallbacks = {};
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        window.addEventListener('keydown', (e) => {
            if (!this.keys[e.code]) {
                // Primera vez que se presiona la tecla
                if (this.keyPressCallbacks[e.code]) {
                    this.keyPressCallbacks[e.code]();
                }
            }
            this.keys[e.code] = true;
            
            // Prevenir comportamiento por defecto para teclas del juego
            if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
                e.preventDefault();
            }
        });
        
        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
        
        // Manejar pérdida de foco para evitar teclas "pegadas"
        window.addEventListener('blur', () => {
            this.keys = {};
        });
    }
    
    isKeyPressed(keyCode) {
        return !!this.keys[keyCode];
    }
    
    onKeyPress(keyCode, callback) {
        this.keyPressCallbacks[keyCode] = callback;
    }
}