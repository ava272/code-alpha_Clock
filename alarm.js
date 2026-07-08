let alarms = [];
let alarmBeepInterval = null;
let alarmAudioContext = null;

function updateAlarmMessage(message, color = '#bfdbfe') {
    const info = document.getElementById('weatherInfo');
    if (info) {
        info.innerHTML = `<div style="color:${color};">${message}</div>`;
    }
}

function stopAlarm() {
    if (alarmBeepInterval) {
        clearInterval(alarmBeepInterval);
        alarmBeepInterval = null;
    }

    if (alarmAudioContext && alarmAudioContext.state !== 'closed') {
        alarmAudioContext.close().catch(() => {});
        alarmAudioContext = null;
    }

    updateAlarmMessage('Alarm stopped.', '#bfdbfe');
}

function startAlarmSound() {
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;

        if (!alarmAudioContext || alarmAudioContext.state === 'closed') {
            alarmAudioContext = new AudioContextClass();
        }

        if (alarmAudioContext.state === 'suspended') {
            alarmAudioContext.resume().catch(() => {});
        }

        const oscillator = alarmAudioContext.createOscillator();
        const gain = alarmAudioContext.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = 880;
        gain.gain.value = 0.03;
        oscillator.connect(gain);
        gain.connect(alarmAudioContext.destination);
        oscillator.start();

        const stopAt = alarmAudioContext.currentTime + 0.35;
        gain.gain.exponentialRampToValueAtTime(0.0001, stopAt);
        oscillator.stop(stopAt);
    } catch (e) {}
}

function setAlarm() {
    const input = document.getElementById('alarmTime');
    const time = input?.value?.trim();

    if (!time) return;

    if (!alarms.includes(time)) {
        alarms.push(time);
    }

    updateAlarmMessage(`Alarm set for ${time}`, '#bfdbfe');
}

function triggerAlarm(alarmTime) {
    alarms = alarms.filter((t) => t !== alarmTime);
    updateAlarmMessage(`Alarm ringing at ${alarmTime}`, '#fca5a5');

    if (alarmBeepInterval) {
        clearInterval(alarmBeepInterval);
    }

    alarmBeepInterval = setInterval(startAlarmSound, 700);
    startAlarmSound();

    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(`Alarm! Time is ${alarmTime}`);
        utterance.rate = 1;
        utterance.pitch = 1;
        speechSynthesis.cancel();
        speechSynthesis.speak(utterance);
    }
}

setInterval(() => {
    const now = new Date();
    const current = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    alarms.forEach((alarmTime) => {
        if (alarmTime === current) {
            triggerAlarm(alarmTime);
        }
    });
}, 1000);

document.getElementById('stopAlarmBtn')?.addEventListener('click', stopAlarm);