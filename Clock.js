const digitalClock = document.getElementById('digitalClock');
const date = document.getElementById('date');
const canvas = document.getElementById('analogCanvas');
const ctx = canvas?.getContext('2d');
const stopwatchEl = document.getElementById('sw');

let startTime = Date.now();
let elapsedMs = 0;
let stopwatchRunning = true;

function formatTime(ms) {
    const totalMs = Math.floor(ms);
    const hrs = String(Math.floor(totalMs / 3600000)).padStart(2, '0');
    const mins = String(Math.floor((totalMs % 3600000) / 60000)).padStart(2, '0');
    const secs = String(Math.floor((totalMs % 60000) / 1000)).padStart(2, '0');
    const milli = String(totalMs % 1000).padStart(3, '0');
    return `${hrs}:${mins}:${secs}.${milli}`;
}

function updateStopwatch() {
    if (!stopwatchEl) return;

    if (stopwatchRunning) {
        elapsedMs = Date.now() - startTime;
    }
    stopwatchEl.textContent = formatTime(elapsedMs);
}

function updateAnalogClock() {
    if (!canvas || !ctx) return;

    const now = new Date();
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = canvas.offsetHeight;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 10;

    ctx.clearRect(0, 0, width, height);

    const gradient = ctx.createRadialGradient(centerX, centerY, radius * 0.2, centerX, centerY, radius);
    gradient.addColorStop(0, '#0f172a');
    gradient.addColorStop(1, '#020617');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 60; i++) {
        const angle = ((Math.PI * 2) / 60) * i - Math.PI / 2;
        const x1 = centerX + Math.cos(angle) * (radius - (i % 5 === 0 ? 16 : 8));
        const y1 = centerY + Math.sin(angle) * (radius - (i % 5 === 0 ? 16 : 8));
        const x2 = centerX + Math.cos(angle) * radius;
        const y2 = centerY + Math.sin(angle) * radius;
        ctx.strokeStyle = i % 5 === 0 ? '#38bdf8' : '#64748b';
        ctx.lineWidth = i % 5 === 0 ? 3 : 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }

    const hour = now.getHours() % 12;
    const minute = now.getMinutes();
    const second = now.getSeconds();

    const hourAngle = (Math.PI / 6) * hour + (Math.PI / 360) * minute - Math.PI / 2;
    const minuteAngle = (Math.PI / 30) * minute - Math.PI / 2;
    const secondAngle = (Math.PI / 30) * second - Math.PI / 2;

    drawHand(ctx, centerX, centerY, radius * 0.55, hourAngle, 7, '#e2e8f0');
    drawHand(ctx, centerX, centerY, radius * 0.78, minuteAngle, 4, '#38bdf8');
    drawHand(ctx, centerX, centerY, radius * 0.88, secondAngle, 2, '#f87171');

    ctx.beginPath();
    ctx.fillStyle = '#f8fafc';
    ctx.arc(centerX, centerY, 6, 0, Math.PI * 2);
    ctx.fill();
}

function drawHand(context, x, y, length, angle, width, color) {
    context.strokeStyle = color;
    context.lineWidth = width;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(
        x + Math.cos(angle) * length,
        y + Math.sin(angle) * length
    );
    context.stroke();
}

function updateClock() {
    if (!digitalClock || !date) return;

    const now = new Date();
    const options = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        fractionalSecondDigits: 3
    };

    digitalClock.textContent = now.toLocaleTimeString('en-US', options);
    date.textContent = now.toLocaleDateString();
}

function animate() {
    updateClock();
    updateStopwatch();
    updateAnalogClock();
    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);