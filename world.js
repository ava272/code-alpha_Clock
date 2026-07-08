const zones = [
    'Asia/Kolkata',
    'America/New_York',
    'Europe/London',
    'Asia/Tokyo'
];

const worldClocks = document.getElementById('worldClocks');

function worldTime() {
    if (!worldClocks) return;

    let html = '';

    zones.forEach(zone => {
        const now = new Date();
        const time = now.toLocaleString('en-US', {
            timeZone: zone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });

        html += `
            <div>
                <strong>${zone}</strong><br>
                ${time}
            </div>
        `;
    });

    worldClocks.innerHTML = html;
}

worldTime();
setInterval(worldTime, 1000);