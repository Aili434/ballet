// Unicorn Journey - Full Chibi Pastel Unicorn Implementation
interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  speed: number;
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
}

class UnicornStage {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private width: number = 0;
  private height: number = 0;
  
  private uX: number = 0;
  private uY: number = 0;
  private uVy: number = -6; // スピーディーかつスムーズな上昇
  private animTime: number = 0;
  
  private stars: Star[] = [];
  private particles: SparkleParticle[] = [];

  constructor() {
    this.canvas = document.getElementById("spaceCanvas") as HTMLCanvasElement;
    this.ctx = this.canvas.getContext("2d")!;

    this.resize();
    window.addEventListener("resize", () => this.resize());

    this.initStars();
    this.resetUnicorn();
    this.animate();
  }

  private resize(): void {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  private initStars(): void {
    this.stars = [];
    for (let i = 0; i < 100; i++) {
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: Math.random() * 2 + 1,
        alpha: Math.random(),
        speed: Math.random() * 2 + 1
      });
    }
  }

  private resetUnicorn(): void {
    this.uX = this.width * 0.5;
    this.uY = this.height + 150;
    this.uVy = -5.5 - Math.random() * 2;
  }

  private emitTrail(x: number, y: number): void {
    const colors = ["#ffb7b2", "#ffdac1", "#e2f0cb", "#b5ead7", "#c7ceea", "#f3c6ff", "#ffffff"];
    for (let i = 0; i < 3; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 30,
        y: y + Math.random() * 20 + 20,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 2 + 1.5,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1.0,
        life: 1.0
      });
    }
  }

  private update(): void {
    this.animTime += 0.05;

    // 上昇しながら、左右になめらかなS字を描く動き
    const targetX = (this.width * 0.5) + Math.sin(this.animTime * 1.5) * (this.width * 0.2);
    this.uX += (targetX - this.uX) * 0.08;
    this.uY += this.uVy;

    this.emitTrail(this.uX, this.uY + 40);

    if (this.uY < -180) {
      this.resetUnicorn();
    }

    for (const star of this.stars) {
      star.y += star.speed * 2;
      if (star.y > this.height) {
        star.y = 0;
        star.x = Math.random() * this.width;
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.025;
      p.alpha = Math.max(0, p.life);
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  private drawBackground(): void {
    const bgGrad = this.ctx.createLinearGradient(0, 0, 0, this.height);
    bgGrad.addColorStop(0, "#150b33");
    bgGrad.addColorStop(0.5, "#2a165c");
    bgGrad.addColorStop(1, "#522675");
    this.ctx.fillStyle = bgGrad;
    this.ctx.fillRect(0, 0, this.width, this.height);

    for (const star of this.stars) {
      this.ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  private drawParticles(): void {
    for (const p of this.particles) {
      this.ctx.save();
      this.ctx.globalAlpha = p.alpha;
      this.ctx.fillStyle = p.color;
      this.ctx.shadowBlur = 12;
      this.ctx.shadowColor = p.color;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    }
  }

  // ★ 参考画像のような完全なパステルチビユニコーンの描画
  private drawUnicorn(): void {
    this.ctx.save();
    this.ctx.translate(this.uX, this.uY);
    
    // ゆるやかな傾き
    const tilt = Math.cos(this.animTime * 1.5) * 0.1;
    this.ctx.rotate(tilt);

    // 外側のソフトな魔法の光
    this.ctx.shadowBlur = 20;
    this.ctx.shadowColor = "#ffb6c1";

    // 1. ふんわり丸いおしり・胴体 (白)
    this.ctx.fillStyle = "#ffffff";
    this.ctx.beginPath();
    this.ctx.arc(15, 10, 28, 0, Math.PI * 2); // おしり