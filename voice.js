function speakText(text) {
    if (!('speechSynthesis' in window)) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.lang = 'en-US';

    const voices = speechSynthesis.getVoices();
    const preferredVoice = voices.find((voice) => voice.lang.startsWith('en'));
    if (preferredVoice) {
        utterance.voice = preferredVoice;
    }

    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
}

function speakTime() {
    const now = new Date();
    const msg = `The time is ${now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit'
    })}`;
    speakText(msg);
}

const speakTimeBtn = document.getElementById('speakTimeBtn');
speakTimeBtn?.addEventListener('click', speakTime);

if ('speechSynthesis' in window) {
    speechSynthesis.onvoiceschanged = () => {};
}