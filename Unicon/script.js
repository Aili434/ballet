"use strict";
class UnicornStage {
    constructor() {
        this.width = 0;
        this.height = 0;
        // Unicorn properties (fast upward motion)
        this.uX = 0;
        this.uY = 0;
        this.uVx = 0;
        this.uVy = -6; // Initial fast upward velocity
        this.uAngle = 0;
        this.animTime = 0;
        this.stars = [];
        this.particles = [];
        this.animate = () => {
            this.update();
            this.drawBackground();
            this.drawParticles();
            this.drawUnicorn();
            requestAnimationFrame(this.animate);
        };
        this.canvas = document.getElementById("spaceCanvas");
        this.ctx = this.canvas.getContext("2d");
        this.resize();
        window.addEventListener("resize", () => this.resize());
        this.initStars();
        this.resetUnicorn();
        this.animate();
    }
    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }
    initStars() {
        this.stars = [];
        for (let i = 0; i < 100; i++) {
            this.stars.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                size: Math.random() * 2 + 1,
                alpha: Math.random(),
                speed: Math.random() * 3 + 1
            });
        }
    }
    resetUnicorn() {
        this.uX = this.width * 0.5;
        this.uY = this.height + 80; // Start below screen
        this.uVx = (Math.random() - 0.5) * 4;
        this.uVy = -7 - Math.random() * 4; // Fast upward speed (7 ~ 11 px/frame)
    }
    emitTrail(x, y) {
        const colors = ["#ff9aa2", "#ffb7b2", "#ffdac1", "#e2f0cb", "#b5ead7", "#c7ceea", "#ffffff"];
        for (let i = 0; i < 3; i++) {
            this.particles.push({
                x: x + (Math.random() - 0.5) * 15,
                y: y + (Math.random() - 0.5) * 15,
                vx: (Math.random() - 0.5) * 2,
                vy: Math.random() * 3 + 2, // Trail falls downward smoothly
                size: Math.random() * 6 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: 1.0,
                life: 1.0
            });
        }
    }
    update() {
        this.animTime += 0.08;
        // Update Unicorn Position
        this.uX += this.uVx + Math.sin(this.animTime * 2) * 3; // Fast dynamic wave horizontally
        this.uY += this.uVy; // Fast upward movement
        // Rotate unicorn towards movement direction
        this.uAngle = Math.atan2(this.uVy, this.uVx + Math.sin(this.animTime * 2) * 3) + Math.PI / 2;
        // Spawn rainbow trail
        this.emitTrail(this.uX, this.uY + 30);
        // Reset when off-screen top
        if (this.uY < -120) {
            this.resetUnicorn();
        }
        // Keep horizontal boundaries smooth
        if (this.uX < 50)
            this.uVx += 0.2;
        if (this.uX > this.width - 50)
            this.uVx -= 0.2;
        // Update stars (moving down to enhance upward speed feel)
        for (const star of this.stars) {
            star.y += star.speed * 2;
            if (star.y > this.height) {
                star.y = 0;
                star.x = Math.random() * this.width;
            }
        }
        // Update particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.03;
            p.alpha = Math.max(0, p.life);
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }
    drawBackground() {
        const bgGrad = this.ctx.createLinearGradient(0, 0, 0, this.height);
        bgGrad.addColorStop(0, "#0b0826");
        bgGrad.addColorStop(0.5, "#1a1040");
        bgGrad.addColorStop(1, "#31145a");
        this.ctx.fillStyle = bgGrad;
        this.ctx.fillRect(0, 0, this.width, this.height);
        // Draw Stars
        for (const star of this.stars) {
            this.ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }
    drawParticles() {
        for (const p of this.particles) {
            this.ctx.save();
            this.ctx.globalAlpha = p.alpha;
            this.ctx.fillStyle = p.color;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = p.color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        }
    }
    drawUnicorn() {
        this.ctx.save();
        this.ctx.translate(this.uX, this.uY);
        this.ctx.rotate(this.uAngle * 0.3); // Slight elegant tilting
        // Unicorn Body SVG Path rendering / Stylized Canvas graphics
        // Glowing Aura
        this.ctx.shadowBlur = 25;
        this.ctx.shadowColor = "#ffb6c1";
        // Mane & Tail sparkle body center
        this.ctx.fillStyle = "#ffffff";
        this.ctx.beginPath();
        this.ctx.ellipse(0, 0, 22, 35, 0, 0, Math.PI * 2);
        this.ctx.fill();
        // Head
        this.ctx.beginPath();
        this.ctx.arc(0, -35, 16, 0, Math.PI * 2);
        this.ctx.fill();
        // Horn (Golden Magic Horn)
        this.ctx.fillStyle = "#ffd700";
        this.ctx.shadowColor = "#ffd700";
        this.ctx.shadowBlur = 15;
        this.ctx.beginPath();
        this.ctx.moveTo(0, -50);
        this.ctx.lineTo(-5, -35);
        this.ctx.lineTo(5, -35);
        this.ctx.closePath();
        this.ctx.fill();
        // Ears
        this.ctx.fillStyle = "#ffffff";
        this.ctx.beginPath();
        this.ctx.moveTo(-10, -40);
        this.ctx.lineTo(-15, -28);
        this.ctx.lineTo(-6, -32);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.moveTo(10, -40);
        this.ctx.lineTo(15, -28);
        this.ctx.lineTo(6, -32);
        this.ctx.fill();
        // Wings (Fluttering fast)
        const wingFlap = Math.sin(this.animTime * 12) * 15;
        this.ctx.fillStyle = "rgba(255, 240, 250, 0.85)";
        // Left Wing
        this.ctx.beginPath();
        this.ctx.moveTo(-10, -10);
        this.ctx.quadraticCurveTo(-45 - wingFlap, -30, -35, 10);
        this.ctx.lineTo(-10, 5);
        this.ctx.fill();
        // Right Wing
        this.ctx.beginPath();
        this.ctx.moveTo(10, -10);
        this.ctx.quadraticCurveTo(45 + wingFlap, -30, 35, 10);
        this.ctx.lineTo(10, 5);
        this.ctx.fill();
        this.ctx.restore();
    }
}
window.addEventListener("DOMContentLoaded", () => {
    new UnicornStage();
});
