document.addEventListener('DOMContentLoaded', () => {
  const denyBtn = document.getElementById('btn-deny');
  const acceptBtn = document.getElementById('btn-accept');
  const speechBubble = document.getElementById('speech-bubble');
  const mainScreen = document.getElementById('main-screen');
  const successScreen = document.getElementById('success-screen');
  const btnReset = document.getElementById('btn-reset');
  const btnCoolVideo = document.getElementById('btn-cool-video');
  const videoScreen = document.getElementById('video-screen');
  const coolVideo = document.getElementById('cool-video');

  let isEscapingActive = false;
  let escapeCount = 0;

  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'F12' || e.keyCode === 123) {
      e.preventDefault();
      return false;
    }
    if (e.ctrlKey && e.shiftKey && (['I', 'i', 'J', 'j', 'C', 'c'].includes(e.key))) {
      e.preventDefault();
      return false;
    }
    if (e.ctrlKey && (['U', 'u', 'S', 's'].includes(e.key))) {
      e.preventDefault();
      return false;
    }
  });

  setInterval(() => {
    const startTime = performance.now();
    (function () {
      return false;
    })
      .constructor('debugger')();
    const endTime = performance.now();
    if (endTime - startTime > 100) {
      speechBubble.textContent = "Close DevTools bro! 👁️👁️";
    }
  }, 500);

  const checkDevToolsOpened = () => {
    const threshold = 160;
    const widthDiff = window.outerWidth - window.innerWidth > threshold;
    const heightDiff = window.outerHeight - window.innerHeight > threshold;

    if (widthDiff || heightDiff) {
      speechBubble.textContent = "Caught you opening DevTools! 👁️👁️";
    }
  };
  window.addEventListener('resize', checkDevToolsOpened);

  const taunts = [
    "ONLY ACEPT IT BRO",
    "TOO SLOW HAHA",
    "LMAO YOU ARE STUPID? ONLY ACEPT BRO",
    "Bro acept NOW!",
    "Nope",
    "you cant!",
    "aaaaaah",
    "acept",
    "accept it man",
    "you can't escape"
  ];

  const quotes = [
    "Bro... accept the cookie. 🍪",
    "Why are you running? 🤨",
    "It's chocolate chip, bro! Take it! 🍫",
    "I've been holding this cookie for hours! ⏰",
    "You really think you can click Deny? 😂",
    "Just click Yes, Please! 🏠",
    "I can do this all day bro! 🍪🔥"
  ];

  function moveDenyButton(cursorX, cursorY) {
    if (!isEscapingActive) {
      denyBtn.classList.add('escaping');
      isEscapingActive = true;
    }

    const btnWidth = denyBtn.offsetWidth || 130;
    const btnHeight = denyBtn.offsetHeight || 48;
    const margin = 30;

    const maxX = window.innerWidth - btnWidth - margin;
    const maxY = window.innerHeight - btnHeight - margin;

    let newX, newY, distance;
    let attempts = 0;

    do {
      newX = Math.max(margin, Math.floor(Math.random() * maxX));
      newY = Math.max(margin, Math.floor(Math.random() * maxY));

      const distToCursor = Math.hypot(newX + btnWidth / 2 - cursorX, newY + btnHeight / 2 - cursorY);
      distance = distToCursor;
      attempts++;
    } while (distance < 200 && attempts < 20);

    denyBtn.style.left = `${newX}px`;
    denyBtn.style.top = `${newY}px`;

    escapeCount++;

    denyBtn.textContent = taunts[Math.floor(Math.random() * taunts.length)];

    const quoteIndex = Math.min(Math.floor(escapeCount / 2), quotes.length - 1);
    speechBubble.textContent = quotes[quoteIndex];
  }

  document.addEventListener('mousemove', (e) => {
    const rect = denyBtn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    const dist = Math.hypot(e.clientX - btnCenterX, e.clientY - btnCenterY);

    if (dist < 100) {
      moveDenyButton(e.clientX, e.clientY);
    }
  });

  denyBtn.addEventListener('mouseenter', (e) => {
    moveDenyButton(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
  });

  denyBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    moveDenyButton(touch.clientX, touch.clientY);
  });

  denyBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveDenyButton(window.innerWidth / 2, window.innerHeight / 2);
  });

  acceptBtn.addEventListener('click', () => {
    mainScreen.classList.add('hidden');
    denyBtn.style.display = 'none';
    successScreen.classList.remove('hidden');
  });

  function resetToMainScreen() {
    successScreen.classList.add('hidden');
    videoScreen.classList.add('hidden');
    mainScreen.classList.remove('hidden');

    if (coolVideo) {
      coolVideo.pause();
      coolVideo.currentTime = 0;
    }

    denyBtn.classList.remove('escaping');
    denyBtn.style.display = '';
    denyBtn.style.position = '';
    denyBtn.style.left = '';
    denyBtn.style.top = '';
    denyBtn.textContent = 'Maybe later';
    isEscapingActive = false;
    escapeCount = 0;
    speechBubble.textContent = "Bro... accept the cookie. 🍪";
  }

  btnReset.addEventListener('click', resetToMainScreen);

  if (btnCoolVideo) {
    btnCoolVideo.addEventListener('click', () => {
      successScreen.classList.add('hidden');
      videoScreen.classList.remove('hidden');
      if (coolVideo) {
        coolVideo.currentTime = 0;
        coolVideo.play().catch(err => console.log('Autoplay error:', err));
      }
    });
  }

  if (coolVideo) {
    coolVideo.addEventListener('ended', () => {
      resetToMainScreen();
    });
  }
});
