const video = document.getElementById('wildlifemp4');
const videoWrapper = document.getElementById('vidWrapper');
const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', () => {
    if(videoWrapper.style.display === 'none' || video.paused) {

        videoWrapper.style.display = 'block';
        video.play();
        toggleBtn.textContent = "Hide / Pause Video";

    }else{

        video.pause();
        videoWrapper.style.display = 'none';
        toggleBtn.textContent = "Show & Play Video";

    }
});