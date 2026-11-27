// js/sound.js
// Quản lý âm thanh của dự án

export const sounds = {
  click: new Audio('assets/sounds/click.mp3'),
  match: new Audio('assets/sounds/match.mp3'),
  wrong: new Audio('assets/sounds/wrong.mp3'),
  overlay: new Audio('assets/sounds/overlay.mp3'),
  flip: new Audio('assets/sounds/flip.mp3'),
  bonus: new Audio('assets/sounds/bonus.mp3'),
  victory: new Audio('assets/sounds/victory.mp3'),
  defeat: new Audio('assets/sounds/defeat.mp3'),
  confirm: new Audio('assets/sounds/confirm.mp3'),
  timerunningout: new Audio('assets/sounds/time-running-out.mp3'),
};

Object.values(sounds).forEach((sound) => {
  sound.volume = 0.4;
});

// ✅ Unlock âm thanh sau tương tác đầu tiên
export function unlockSound() {
  const unlock = () => {
    Object.values(sounds).forEach((sound) => {
      try {
        sound.play().catch(() => {});
        sound.pause();
        sound.currentTime = 0;
      } catch {
        // ignore error
      }
    });
    document.removeEventListener('click', unlock);
    document.removeEventListener('touchstart', unlock);
  };

  document.addEventListener('click', unlock, { once: true });
  document.addEventListener('touchstart', unlock, { once: true });
}
