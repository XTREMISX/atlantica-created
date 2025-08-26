export class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 30;
        this.speed = 200; // píxeles por segundo
        
        // Stats del jugador
        this.maxHealth = 100;
        this.health = this.maxHealth;
        this.level = 1;
        this.experience = 0;
        this.experienceToNextLevel = 100;
        this.attackDamage = 25;
        
        // Estado de ataque
        this.isAttacking = false;
        this.attackCooldown = 0;
        this.attackDuration = 200; // ms
        
        // Inventario
        this.inventory = [];
        
        // Animación
        this.color = '#4CAF50';
        this.attackColor = '#FF5722';
    }
    
    update(deltaTime, inputHandler) {
        // Movimiento
        let dx = 0;
        let dy = 0;
        
        if (inputHandler.isKeyPressed('KeyW') || inputHandler.isKeyPressed('ArrowUp')) {
            dy = -1;
        }
        if (inputHandler.isKeyPressed('KeyS') || inputHandler.isKeyPressed('ArrowDown')) {
            dy = 1;
        }
        if (inputHandler.isKeyPressed('KeyA') || inputHandler.isKeyPressed('ArrowLeft')) {
            dx = -1;
        }
        if (inputHandler.isKeyPressed('KeyD') || inputHandler.isKeyPressed('ArrowRight')) {
            dx = 1;
        }
        
        // Normalizar movimiento diagonal
        if (dx !== 0 && dy !== 0) {
            dx *= 0.707; // 1/√2
            dy *= 0.707;
        }
        
        // Aplicar movimiento
        this.x += dx * this.speed * (deltaTime / 1000);
        this.y += dy * this.speed * (deltaTime / 1000);
        
        // Actualizar cooldown de ataque
        if (this.attackCooldown > 0) {
            this.attackCooldown -= deltaTime;
            if (this.attackCooldown <= 0) {
                this.isAttacking = false;
            }
        }
    }
    
    attack() {
        if (this.attackCooldown <= 0) {
            this.isAttacking = true;
            this.attackCooldown = this.attackDuration;
        }
    }
    
    takeDamage(damage) {
        this.health -= damage;
        if (this.health <= 0) {
            this.health = 0;
            console.log('¡Game Over!');
            // Aquí podrías implementar la lógica de game over
        }
    }
    
    gainExperience(exp) {
        this.experience += exp;
        if (this.experience >= this.experienceToNextLevel) {
            this.levelUp();
        }
    }
    
    levelUp() {
        this.level++;
        this.experience -= this.experienceToNextLevel;
        this.experienceToNextLevel = Math.floor(this.experienceToNextLevel * 1.5);
        
        // Mejorar stats
        this.maxHealth += 20;
        this.health = this.maxHealth; // Curar al subir de nivel
        this.attackDamage += 5;
        
        console.log(`¡Subiste al nivel ${this.level}!`);
    }
    
    render(renderer) {
        const color = this.isAttacking ? this.attackColor : this.color;
        renderer.fillRect(this.x, this.y, this.width, this.height, color);
        
        // Dibujar barra de vida
        const healthBarWidth = this.width;
        const healthBarHeight = 4;
        const healthPercentage = this.health / this.maxHealth;
        
        // Fondo de la barra de vida
        renderer.fillRect(this.x, this.y - 8, healthBarWidth, healthBarHeight, '#333');
        // Vida actual
        renderer.fillRect(this.x, this.y - 8, healthBarWidth * healthPercentage, healthBarHeight, '#4CAF50');
    }
}