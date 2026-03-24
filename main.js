document.addEventListener('DOMContentLoaded', () => {
    const launchBtn = document.getElementById('launch-btn');
    const initialState = document.getElementById('initial-state');
    const timerState = document.getElementById('timer-state');
    const timerDisplay = document.getElementById('timer-display');
    
    let countdownInterval;
    let secondsRemaining = 24 * 60 * 60; // 24 hours in seconds

    const updateTimerDisplay = () => {
        const h = Math.floor(secondsRemaining / 3600);
        const m = Math.floor((secondsRemaining % 3600) / 60);
        const s = secondsRemaining % 60;

        const hDisplay = h < 10 ? `0${h}` : h;
        const mDisplay = m < 10 ? `0${m}` : m;
        const sDisplay = s < 10 ? `0${s}` : s;

        timerDisplay.textContent = `${hDisplay} : ${mDisplay} : ${sDisplay}`;
    };

    const startCountdown = () => {
        countdownInterval = setInterval(() => {
            if (secondsRemaining > 0) {
                secondsRemaining--;
                updateTimerDisplay();
            } else {
                clearInterval(countdownInterval);
                timerDisplay.textContent = "00 : 00 : 00";
            }
        }, 1000);
    };

    launchBtn.addEventListener('click', () => {
        // Fade out initial state
        initialState.style.opacity = '0';
        
        setTimeout(() => {
            initialState.classList.remove('active');
            
            // Show timer state
            timerState.classList.add('active');
            
            // Fade in timer state
            setTimeout(() => {
                timerState.style.opacity = '1';
                startCountdown();
            }, 50);
        }, 800);
    });

    // Handle video end (loop) - although video tag loop attribute should handle it
    const bgVideo = document.getElementById('bg-video');
    if (bgVideo) {
        bgVideo.play().catch(e => console.log('Autoplay blocked by browser policy:', e));
    }
});
