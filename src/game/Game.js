import { Player } from './Player.js';
import { Enemy } from './Enemy.js';
import { InputHandler } from './InputHandler.js';
import { Renderer } from './Renderer.js';
import { GameWorld } from './GameWorld.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        
        // Inicializar componentes del juego
        this.world = new GameWorld(this.width, this.height);
        this.player = new Player(100, 100);
        this.enemies = [];
        this.inputHandler = new InputHandler();
        this.renderer = new Renderer(this.ctx);
        
        // Estado del juego
        this.gameRunning = false;
        this.lastTime = 0;
        
        // Generar algunos enemigos
        this.spawnEnemies();
        
        // Configurar controles
        this.setupControls();
    }
    
    start() {
        this.gameRunning = true;
        this.gameLoop(0);
        console.log('¡Juego iniciado! Usa WASD para moverte, ESPACIO para atacar');
    }
    
    gameLoop(currentTime) {
        if (!this.gameRunning) return;
        
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        // Actualizar
        this.update(deltaTime);
        
        // Renderizar
        this.render();
        
        // Continuar el loop
        requestAnimationFrame((time) => this.gameLoop(time));
    }
    
    update(deltaTime) {
        // Actualizar jugador
        this.player.update(deltaTime, this.inputHandler);
        
        // Mantener al jugador dentro de los límites
        this.player.x = Math.max(0, Math.min(this.width - this.player.width, this.player.x));
        this.player.y = Math.max(0, Math.min(this.height - this.player.height, this.player.y));
        
        // Actualizar enemigos
        this.enemies.forEach(enemy => {
            enemy.update(deltaTime, this.player);
            
            // Verificar colisiones con el jugador
            if (this.checkCollision(this.player, enemy)) {
                if (!enemy.isDead && !this.player.isAttacking) {
                    this.player.takeDamage(enemy.damage);
                    this.updateUI();
                }
            }
            
            // Verificar si el jugador ataca al enemigo
            if (this.player.isAttacking && this.checkCollision(this.player, enemy) && !enemy.isDead) {
                enemy.takeDamage(this.player.attackDamage);
                if (enemy.isDead) {
                    this.player.gainExperience(enemy.expReward);
                    this.updateUI();
                }
            }
        });
        
        // Remover enemigos muertos después de un tiempo
        this.enemies = this.enemies.filter(enemy => !enemy.shouldRemove);
        
        // Generar nuevos enemigos si quedan pocos
        if (this.enemies.length < 3) {
            this.spawnEnemies();
        }
    }
    
    render() {
        // Limpiar canvas
        this.renderer.clear();
        
        // Renderizar mundo
        this.world.render(this.renderer);
        
        // Renderizar jugador
        this.player.render(this.renderer);
        
        // Renderizar enemigos
        this.enemies.forEach(enemy => enemy.render(this.renderer));
    }
    
    checkCollision(obj1, obj2) {
        return obj1.x < obj2.x + obj2.width &&
               obj1.x + obj1.width > obj2.x &&
               obj1.y < obj2.y + obj2.height &&
               obj1.y + obj1.height > obj2.y;
    }
    
    spawnEnemies() {
        for (let i = 0; i < 5; i++) {
            const x = Math.random() * (this.width - 30);
            const y = Math.random() * (this.height - 30);
            
            // Asegurarse de que no aparezcan muy cerca del jugador
            if (Math.abs(x - this.player.x) > 100 || Math.abs(y - this.player.y) > 100) {
                this.enemies.push(new Enemy(x, y));
            }
        }
    }
    
    setupControls() {
        // Configurar controles de ataque
        this.inputHandler.onKeyPress('Space', () => {
            this.player.attack();
        });
    }
    
    updateUI() {
        document.getElementById('health').textContent = `Vida: ${this.player.health}`;
        document.getElementById('level').textContent = `Nivel: ${this.player.level}`;
        document.getElementById('experience').textContent = `EXP: ${this.player.experience}`;
        
        // Actualizar inventario (simplificado)
        const inventoryItems = this.player.inventory.length > 0 
            ? this.player.inventory.join(', ') 
            : 'Vacío';
        document.getElementById('inventoryItems').textContent = inventoryItems;
    }
}