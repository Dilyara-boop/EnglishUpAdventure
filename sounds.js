
let audioContext;

function playSound(type) {
  try {
    audioContext ??= new (window.AudioContext || window.webkitAudioContext)();

    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }

    const sounds = {
      card: [520, 760],
      correct: [660, 880, 1100],
      wrong: [220, 160],
      star: [880, 1175, 1568],
      victory: [523, 659, 784, 1047]
    };

    const notes = sounds[type];
    if (!notes) return;

    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime + index * 0.11;

      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start(start);
      oscillator.stop(start + 0.2);
    });
  } catch (error) {
    console.warn('Sound is unavailable:', error);
  }
}
