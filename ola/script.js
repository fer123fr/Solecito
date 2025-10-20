document.addEventListener('DOMContentLoaded', () => {
	const canvas = document.getElementById('heartsCanvas');
	if (!canvas) return;
	const ctx = canvas.getContext('2d');

	function resizeCanvas() {
		const ratio = window.devicePixelRatio || 1;
		canvas.width = canvas.clientWidth * ratio;
		canvas.height = canvas.clientHeight * ratio;
		ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
	}

	function fitCanvasToContainer() {
		const container = document.querySelector('.container');
		if (!container) return;
		canvas.style.width = container.clientWidth + 'px';
		canvas.style.height = container.clientHeight + 'px';
		resizeCanvas();
	}

	window.addEventListener('resize', fitCanvasToContainer);
	fitCanvasToContainer();

	const hearts = [];
	const colors = ['#ffd6ff', '#e6c9f0', '#b67be6', '#a44fe0', '#7a1ccf'];
	function rand(min, max) { return Math.random() * (max - min) + min; }
	const MAX_HEARTS = 80;
	function createHeart() {
		const w = canvas.width / (window.devicePixelRatio || 1);
		const h = canvas.height / (window.devicePixelRatio || 1);
		return {
			x: rand(w * 0.08, w * 0.92),
			y: h + rand(10, 40),
			size: rand(8, 20),
			speedY: rand(0.4, 1.0),
			sway: rand(0.2, 1.2),
			phase: rand(0, Math.PI * 2),
			color: colors[Math.floor(rand(0, colors.length))],
			alpha: rand(0.7, 1)
		};
	}
	function drawHeart(x, y, size, color, alpha) {
		ctx.save();
		ctx.translate(x, y);
		ctx.scale(size / 16, size / 16);
		ctx.beginPath();
		ctx.moveTo(8, 14);
		ctx.bezierCurveTo(8, 14, -6, 6, 4, -2);
		ctx.bezierCurveTo(12, -8, 20, -2, 20, -2);
		ctx.bezierCurveTo(30, 6, 16, 14, 16, 14);
		ctx.closePath();
		ctx.fillStyle = color;
		ctx.globalAlpha = alpha;
		ctx.fill();
		ctx.restore();
	}
	let lastSpawn = 0;
	function animate(t) {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		const now = t || performance.now();
		if (now - lastSpawn > 180 && hearts.length < MAX_HEARTS) {
			hearts.push(createHeart());
			lastSpawn = now;
		}
		for (let i = hearts.length - 1; i >= 0; i--) {
			const p = hearts[i];
			p.y -= p.speedY;
			p.x += Math.sin((now * 0.001) * p.sway + p.phase) * 0.6;
			p.alpha -= 0.0015;
			drawHeart(p.x, p.y, p.size, p.color, Math.max(0, p.alpha));
			if (p.alpha <= 0 || p.y < -40) hearts.splice(i, 1);
		}
		requestAnimationFrame(animate);
	}
	requestAnimationFrame(animate);
});
