const audio = document.getElementById('audio-element');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume-slider');
const playlistEl = document.getElementById('playlist');
const disc = document.getElementById('disc');

// Sample royalty-free music URLs for demonstration
const songs = [
    {
        title: 'Dark Ambient',
        artist: 'Noha Khawan',
        src: 'audiocopper-dark-571483.mp3'
    },
    {
        title: 'Wonders of the Earth',
        artist: 'Noha Khawan',
        src: 'grand_project-wonders-of-the-earth-550792.mp3'
    },
    {
        title: 'Moment of Peace',
        artist: 'Noha Khawan',
        src: 'mickeyscat-moment-of-peace-mickeyscat-554494.mp3'
    }
];

let songIndex = 0;
let isPlaying = false;

// Initialize Player
function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.src;
    renderPlaylist();
}

// Play & Pause
function playSong() {
    isPlaying = true;
    playBtn.innerHTML = '&#10074;&#10074;'; // Pause icon
    disc.classList.add('playing');
    audio.play();
}

function pauseSong() {
    isPlaying = false;
    playBtn.innerHTML = '&#9654;'; // Play icon
    disc.classList.remove('playing');
    audio.pause();
}

playBtn.addEventListener('click', () => {
    isPlaying ? pauseSong() : playSong();
});

// Next & Previous
function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }
    loadSong(songs[songIndex]);
    playSong();
}

function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0;
    }
    loadSong(songs[songIndex]);
    playSong();
}

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

// Progress Bar & Timer
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    
    // Update progress bar
    if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        progressBar.value = progressPercent;
    }

    // Format time
    const formatTime = (time) => {
        let min = Math.floor(time / 60);
        let sec = Math.floor(time % 60);
        if (sec < 10) sec = `0${sec}`;
        return `${min}:${sec}`;
    };

    currentTimeEl.innerText = formatTime(currentTime);
    if (duration) {
        durationEl.innerText = formatTime(duration);
    }
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
}

audio.addEventListener('timeupdate', updateProgress);
progressBar.addEventListener('click', setProgress);

// Volume Control
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});

// Autoplay (Bonus Feature)
audio.addEventListener('ended', nextSong);

// Playlist Management (Bonus Feature)
function renderPlaylist() {
    playlistEl.innerHTML = '';
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.innerText = `${song.title} - ${song.artist}`;
        if (index === songIndex) {
            li.classList.add('active');
        }
        li.addEventListener('click', () => {
            songIndex = index;
            loadSong(songs[songIndex]);
            playSong();
        });
        playlistEl.appendChild(li);
    });
}

// On Load
loadSong(songs[songIndex]);
audio.volume = volumeSlider.value;