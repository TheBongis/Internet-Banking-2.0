const video = document.getElementById('videoPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const volumeControl = document.getElementById('volumeControl');
const fullscreenBtn = document.getElementById('fullscreenBtn');

// Play/Pause Button
playPauseBtn.addEventListener('click', () => {
  if (video.paused) 
    {
      video.play();
      playPauseBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16" class="w-6 h-6"><path d="M5.5 3.5A.5.5 0 0 1 6 3v10a.5.5 0 0 1-.757.429l-5-3a.5.5 0 0 1 0-.858l5-3A.5.5 0 0 1 5.5 3.5z"/></svg>';
    } 
  else 
    {
      video.pause();
      playPauseBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16" class="w-6 h-6"><path d="M4.5 4.5v7h-1v-7h1zm3 0v7h-1v-7h1zm3 0v7h-1v-7h1z"/></svg>';
    }
});

// Volume Control
volumeControl.addEventListener('input', (e) => {
  video.volume = e.target.value / 100;
});

// Fullscreen Button
fullscreenBtn.addEventListener('click', () => {
  if (video.requestFullscreen) {
    video.requestFullscreen();
  } else if (video.mozRequestFullScreen) { /* Firefox */
    video.mozRequestFullScreen();
  } else if (video.webkitRequestFullscreen) { /* Chrome, Safari and Opera */
    video.webkitRequestFullscreen();
  } else if (video.msRequestFullscreen) { /* IE/Edge */
    video.msRequestFullscreen();
  }
});