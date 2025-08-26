export class GameWorld {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        
        // Generar algunos elementos decorativos del mundo
        this.decorations = this.generateDecorations();
    }
    
    generateDecorations() {
        const decorations = [];
        
        // Generar algunos "árboles" o obstáculos decorativos
        for (let i = 0; i < 10; i++) {
            decorations.push({
                x: Math.random() * (this.width - 20),
                y: Math.random() * (this.height - 20),
                width: 15 + Math.random() * 10,
                height: 15 + Math.random() * 10,
                color: '#2E7D32'
            });
        }
        
        return decorations;
    }
    
    render(renderer) {
        // Dibujar grid de fondo
        this.drawGrid(renderer);
        
        // Dibujar decoraciones
        this.decorations.forEach(decoration => {
            renderer.fillRect(
                decoration.x, 
                decoration.y, 
                decoration.width, 
                decoration.height, 
                decoration.color
            );
        });
    }
    
    drawGrid(renderer) {
        const gridSize = 50;
        const gridColor = '#333';
        
        // Líneas verticales
        for (let x = 0; x < this.width; x += gridSize) {
            renderer.strokeRect(x, 0, 1, this.height, gridColor);
        }
        
        // Líneas horizontales
        for (let y = 0; y < this.height; y += gridSize) {
            renderer.strokeRect(0, y, this.width, 1, gridColor);
        }
    }
}