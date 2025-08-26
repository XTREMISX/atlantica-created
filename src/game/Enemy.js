export class Enemy {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 25;
        this.height = 25;
        this.speed = 50; // más lento que el jugador
        
        // Stats del enemigo
        this.maxHealth = 50;
        this.health = this.maxHealth;
        this.damage = 10;
        this.expReward = 25;
        
        // Estado
        this.isDead = false;
        this.shouldRemove = false;
        this.deathTimer = 0;
        this.deathDuration = 1000; // ms antes de desaparecer
        
        // IA simple
        this.aggroRange = 150;
        this.attackRange = 35;
        
        // Colores
        this.color = '#F44336';
        this.deadColor = '#666';
    }
    
    update(deltaTime, player) {
        if (this.isDead) {
            this.deathTimer += deltaTime;
            if (this.deathTimer >= this.deathDuration) {
                this.shouldRemove = true;
            }
            return;
        }
        
        // Calcular distancia al jugador
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Si el jugador está en rango, moverse hacia él
        if (distance < this.aggroRange && distance > this.attackRange) {
            const moveX = (dx / distance) * this.speed * (deltaTime / 1000);
            const moveY = (dy / distance) * this.speed * (deltaTime / 1000);
            
            this.x += moveX;
            this.y += moveY;
        }
    }
    
    takeDamage(damage) {
        if (this.isDead) return;
        
        this.health -= damage;
        if (this.health <= 0) {
            this.health = 0;
            this.isDead = true;
            console.log('¡Enemigo derrotado!');
        }
    }
    
    render(renderer) {
        const color = this.isDead ? this.deadColor : this.color;
        renderer.fillRect(this.x, this.y, this.width, this.height, color);
        
        // Dibujar barra de vida solo si está vivo
        if (!this.isDead) {
            const healthBarWidth = this.width;
            const healthBarHeight = 3;
            const healthPercentage = this.health / this.maxHealth;
            
            // Fondo de la barra de vida
            renderer.fillRect(this.x, this.y - 6, healthBarWidth, healthBarHeight, '#333');
            // Vida actual
            renderer.fillRect(this.x, this.y - 6, healthBarWidth * healthPercentage, healthBarHeight, '#F44336');
        }
    }
}