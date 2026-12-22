"use strict";
class ElegantStage {
    constructor() {
        this.width = 0;
        this.height = 0;
        this.wavePhase = 0;
        this.colorPhase = 0;
        this.animate = () => {
            this.drawAuraBackground();
            requestAnimationFrame(this.animate);
        };
        this.canvas = document.getElementById("bgCanvas");
        this.ctx = this.canvas.getContext("2d");
        this.resize();
        window.addEventListener("resize", () => this.resize());
        this.initInteractions();
        this.animate();
    }
    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }
    // ホワイトゴールド 〜 プリズム透明感 〜 ワインレッド が流れるダイナミックオーラ描画
    drawAuraBackground() {
        this.wavePhase += 0.008; // 波の豊かなゆらぎ
        this.colorPhase += 0.004; // グラデーションの鮮やかな変化速度
        // ベースとなる全体のグラデーション背景
        const bgGrad = this.ctx.createLinearGradient(0, 0, this.width, this.height);
        // 時間によって色鮮やかに移り変わる計算
        const rBase = Math.floor(40 + Math.sin(this.colorPhase) * 25);
        const gBase = Math.floor(10 + Math.cos(this.colorPhase * 0.8) * 10);
        const bBase = Math.floor(45 + Math.sin(this.colorPhase * 1.2) * 25);
        bgGrad.addColorStop(0, `rgb(${rBase + 20}, ${gBase + 10}, ${bBase + 30})`);
        bgGrad.addColorStop(0.5, `rgb(${rBase}, ${gBase}, ${bBase})`);
        bgGrad.addColorStop(1, "#0a010f");
        this.ctx.fillStyle = bgGrad;
        this.ctx.fillRect(0, 0, this.width, this.height);
        // 1. ホワイトゴールド（輝き）
        // 2. プリズム・パステル（オーロラ透明感）
        // 3. ディープワインレッド（華やかでエレガントな深み）
        const layers = [
            {
                // ホワイトゴールド
                r: Math.floor(255 - Math.sin(this.colorPhase) * 20),
                g: Math.floor(225 + Math.cos(this.colorPhase) * 20),
                b: 160,
                alpha: 0.45 + Math.sin(this.colorPhase) * 0.15,
                yRatio: 0.2
            },
            {
                // プリズム (虹色シアン・マゼンタ感)
                r: Math.floor(210 + Math.sin(this.colorPhase + 2) * 40),
                g: Math.floor(160 + Math.cos(this.colorPhase + 2) * 50),
                b: 245,
                alpha: 0.40 + Math.cos(this.colorPhase * 1.3) * 0.15,
                yRatio: 0.45
            },
            {
                // 華やかなワインレッド
                r: Math.floor(180 + Math.sin(this.colorPhase + 4) * 35),
                g: 25,
                b: Math.floor(95 + Math.cos(this.colorPhase + 4) * 30),
                alpha: 0.50 + Math.sin(this.colorPhase * 0.9) * 0.15,
                yRatio: 0.7
            }
        ];
        // 動的な波のグラデーション層を描画
        for (let i = 0; i < layers.length; i++) {
            const layer = layers[i];
            this.ctx.save();
            this.ctx.beginPath();
            const centerY = this.height * layer.yRatio;
            this.ctx.moveTo(0, this.height);
            for (let x = 0; x <= this.width; x += 15) {
                const wave1 = Math.sin(x * 0.003 + this.wavePhase + i * 2.0) * 80;
                const wave2 = Math.cos(x * 0.006 - this.wavePhase * 1.5) * 50;
                const y = centerY + wave1 + wave2;
                this.ctx.lineTo(x, y);
            }
            this.ctx.lineTo(this.width, this.height);
            this.ctx.closePath();
            const auraGradient = this.ctx.createLinearGradient(0, centerY - 120, 0, this.height);
            auraGradient.addColorStop(0, `rgba(${layer.r}, ${layer.g}, ${layer.b}, ${layer.alpha})`);
            auraGradient.addColorStop(0.4, `rgba(${layer.r}, ${layer.g}, ${layer.b}, ${layer.alpha * 0.5})`);
            auraGradient.addColorStop(1, "rgba(10, 2, 15, 0)");
            this.ctx.fillStyle = auraGradient;
            this.ctx.fill();
            this.ctx.restore();
        }
    }
    // ホバー時のスパンコール演出
    initInteractions() {
        const wrappers = document.querySelectorAll(".prima-wrapper");
        wrappers.forEach((wrapper) => {
            const el = wrapper;
            let sparkleInterval = null;
            el.addEventListener("mouseenter", () => {
                if (!sparkleInterval) {
                    sparkleInterval = window.setInterval(() => {
                        this.emitSparkles(el);
                    }, 200);
                }
            });
            el.addEventListener("mouseleave", () => {
                if (sparkleInterval) {
                    clearInterval(sparkleInterval);
                    sparkleInterval = null;
                }
            });
            el.addEventListener("touchstart", () => {
                this.emitSparkles(el);
            }, { passive: true });
        });
    }
    emitSparkles(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        for (let i = 0; i < 4; i++) {
            const p = document.createElement("div");
            p.className = "sparkle-particle";
            const size = 5 + Math.random() * 7;
            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.left = `${centerX + (Math.random() - 0.5) * 50}px`;
            p.style.top = `${centerY + (Math.random() - 0.5) * 70}px`;
            document.body.appendChild(p);
            const angle = Math.random() * Math.PI * 2;
            const distance = 45 + Math.random() * 65;
            const targetX = Math.cos(angle) * distance;
            const targetY = Math.sin(angle) * distance;
            p.animate([
                { transform: "scale(0) translate(0, 0)", opacity: 1 },
                { transform: `scale(1.6) translate(${targetX}px, ${targetY}px)`, opacity: 0 }
            ], {
                duration: 650 + Math.random() * 300,
                easing: "cubic-bezier(0, 0, 0.2, 1)"
            }).onfinish = () => p.remove();
        }
    }
}
window.addEventListener("DOMContentLoaded", () => {
    new ElegantStage();
});
