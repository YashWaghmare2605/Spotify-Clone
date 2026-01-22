/**
 * Spotify Clone - Main Application JavaScript
 * Vanilla JavaScript implementation with HTML5 Audio API
 */

// ====================================
// SAMPLE DATA - Songs & Albums
// ====================================

const songsData = [
    
    {
        id: 1,
        title: "Blinding Lights",
        artist: "The Weeknd",
        album: "After Hours",
        cover: "assets/covers/Blending Lights.jpeg",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        duration: 4.19
        
    },
    {
        id: 2,
        title: "Shape of You",
        artist: "Ed Sheeran",
        album: "÷ (Divide)",
        cover: "assets/covers/Shape of u.jpeg",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        duration: 233
        
    },
    {
        id: 3,
        title: "Levitating",
        artist: "Dua Lipa",
        album: "Future Nostalgia",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        duration: 203
    },
    {
        id: 4,
        title: "Stay",
        artist: "The Kid LAROI & Justin Bieber",
        album: "F*CK LOVE 3",
        cover: "https://images.unsplash.com/photo-1520637836862-4d197d17c93a?w=400&h=400&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        duration: 141
    },
    {
        id: 5,
        title: "Good 4 U",
        artist: "Olivia Rodrigo",
        album: "SOUR",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        duration: 178
    },
    {
        id: 6,
        title: "Watermelon Sugar",
        artist: "Harry Styles",
        album: "Fine Line",
        cover: "https://images.unsplash.com/photo-1520637836862-4d197d17c93a?w=400&h=400&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        duration: 174
    },
    {
        id: 7,
        title: "Don't Start Now",
        artist: "Dua Lipa",
        album: "Future Nostalgia",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        duration: 183
    },
    {
        id: 8,
        title: "Circles",
        artist: "Post Malone",
        album: "Hollywood's Bleeding",
        cover: "https://images.unsplash.com/photo-1520637836862-4d197d17c93a?w=400&h=400&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        duration: 215
    },
    {
        id: 9,
        title: "Bad Guy",
        artist: "Billie Eilish",
        album: "When We All Fall Asleep, Where Do We Go?",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
        duration: 194
    },
    {
        id: 10,
        title: "Thodi si Daru ",
        artist: "AP Dhillon",
        album: "Bollywood Songs",
        cover: "assets/covers/thodi si daru.jpeg",
        audio: "assets/songs/Thodi si Daru.mp3",
        duration: 180
    },
    {
  id: 11,
  title: "Chal Turu Turu",
  artist: "Abhijeet Sawant",
  album: "Marathi Songs",
  cover: "assets/covers/chal-turu-turu.jpg",
  audio: "assets/songs/chal-turu-turu.mp3",
  duration: 259
},
/* ================= BOLLYWOOD (2020–2025) ================= */

{ id: 12, title: "Kesariya", artist: "Arijit Singh", album: "Bollywood Romantic", cover: "assets/covers/kesariya.jpg", audio: "assets/songs/kesariya.mp3", duration: 268 },
{ id: 13, title: "Raatan Lambiyan", artist: "Jubin Nautiyal", album: "Bollywood Romantic", cover: "assets/covers/raatan-lambiyan.jpg", audio: "assets/songs/raatan-lambiyan.mp3", duration: 230 },
{ id: 14, title: "Shayad", artist: "Arijit Singh", album: "Bollywood Romantic", cover: "assets/covers/shayad.jpg", audio: "assets/songs/shayad.mp3", duration: 255 },
{ id: 15, title: "Tere Vaaste", artist: "Varun Jain", album: "Bollywood Romantic", cover: "assets/covers/tere-vaaste.jpg", audio: "assets/songs/tere-vaaste.mp3", duration: 215 },
{ id: 16, title: "Heeriye", artist: "Jasleen Royal", album: "Bollywood Romantic", cover: "assets/covers/heeriye.jpg", audio: "assets/songs/heeriye.mp3", duration: 204 },

{ id: 17, title: "Apna Bana Le", artist: "Arijit Singh", album: "Bollywood Hits", cover: "assets/covers/apna-bana-le.jpg", audio: "assets/songs/apna-bana-le.mp3", duration: 215 },
{ id: 18, title: "Ghungroo", artist: "Arijit Singh", album: "Bollywood Hits", cover: "assets/covers/ghungroo.jpg", audio: "assets/songs/ghungroo.mp3", duration: 260 },
{ id: 19, title: "Pathaan Title Track", artist: "Vishal-Shekhar", album: "Bollywood Hits", cover: "assets/covers/pathaan.jpg", audio: "assets/songs/pathaan.mp3", duration: 210 },
{ id: 20, title: "Jhoome Jo Pathaan", artist: "Arijit Singh", album: "Bollywood Hits", cover: "assets/covers/jhoome-jo-pathaan.jpg", audio: "assets/songs/jhoome-jo-pathaan.mp3", duration: 215 },
{ id: 21, title: "Naatu Naatu", artist: "Rahul Sipligunj", album: "Bollywood Masala", cover: "assets/covers/naatu-naatu.jpg", audio: "assets/songs/naatu-naatu.mp3", duration: 215 },

{ id: 22, title: "What Jhumka", artist: "Arijit Singh", album: "Bollywood Masala", cover: "assets/covers/what-jhumka.jpg", audio: "assets/songs/what-jhumka.mp3", duration: 210 },
{ id: 23, title: "Tum Hi Ho Bandhu", artist: "Neeraj Shridhar", album: "Bollywood Masala", cover: "assets/covers/tum-hi-ho-bandhu.jpg", audio: "assets/songs/tum-hi-ho-bandhu.mp3", duration: 240 },
{ id: 24, title: "Besharam Rang", artist: "Shilpa Rao", album: "Bollywood Masala", cover: "assets/covers/besharam-rang.jpg", audio: "assets/songs/besharam-rang.mp3", duration: 210 },
{ id: 25, title: "Tere Pyaar Mein", artist: "Arijit Singh", album: "Bollywood Romantic", cover: "assets/covers/tere-pyaar-mein.jpg", audio: "assets/songs/tere-pyaar-mein.mp3", duration: 240 },
{ id: 26, title: "O Maahi", artist: "Arijit Singh", album: "Bollywood Romantic", cover: "assets/covers/o-maahi.jpg", audio: "assets/songs/o-maahi.mp3", duration: 245 },

/* ================= MARATHI ================= */

{ id: 27, title: "Chandramukhi", artist: "Ajay Gogavale", album: "Marathi Romantic", cover: "assets/covers/chandramukhi.jpg", audio: "assets/songs/chandramukhi.mp3", duration: 260 },
{ id: 28, title: "Sairat Zaala Ji", artist: "Ajay-Atul", album: "Marathi Hits", cover: "assets/covers/sairat.jpg", audio: "assets/songs/sairat.mp3", duration: 310 },
{ id: 29, title: "Yad Lagla", artist: "Ajay-Atul", album: "Marathi Romantic", cover: "assets/covers/yad-lagla.jpg", audio: "assets/songs/yad-lagla.mp3", duration: 285 },
{ id: 30, title: "Zingaat", artist: "Ajay-Atul", album: "Marathi Masala", cover: "assets/covers/zingaat.jpg", audio: "assets/songs/zingaat.mp3", duration: 245 },
{ id: 31, title: "Chal Turu Turu", artist: "Abhijeet Sawant", album: "Marathi Hits", cover: "assets/covers/chal-turu-turu.jpg", audio: "assets/songs/chal-turu-turu.mp3", duration: 259 },

{ id: 32, title: "Gaarva", artist: "Milind Ingle", album: "Marathi Romantic", cover: "assets/covers/gaarva.jpg", audio: "assets/songs/gaarva.mp3", duration: 270 },
{ id: 33, title: "Apsara Aali", artist: "Ajay-Atul", album: "Marathi Masala", cover: "assets/covers/apsara-aali.jpg", audio: "assets/songs/apsara-aali.mp3", duration: 235 },
{ id: 34, title: "Man Udhan Varyache", artist: "Shankar Mahadevan", album: "Marathi Romantic", cover: "assets/covers/man-udhan.jpg", audio: "assets/songs/man-udhan.mp3", duration: 280 },
{ id: 35, title: "Shivba Raja", artist: "Avadhoot Gupte", album: "Marathi Hits", cover: "assets/covers/shivba-raja.jpg", audio: "assets/songs/shivba-raja.mp3", duration: 250 },
{ id: 36, title: "Deva Shree Ganesha", artist: "Ajay Gogavale", album: "Marathi Hits", cover: "assets/covers/deva-ganesha.jpg", audio: "assets/songs/deva-ganesha.mp3", duration: 320 },

/* ================= SAD BOLLYWOOD ================= */

{ id: 37, title: "Channa Ve", artist: "B Praak", album: "Bollywood Sad", cover: "assets/covers/channa-ve.jpg", audio: "assets/songs/channa-ve.mp3", duration: 245 },
{ id: 38, title: "Khairiyat", artist: "Arijit Singh", album: "Bollywood Sad", cover: "assets/covers/khairiyat.jpg", audio: "assets/songs/khairiyat.mp3", duration: 285 },
{ id: 39, title: "Dil Bechara Title Track", artist: "A.R. Rahman", album: "Bollywood Sad", cover: "assets/covers/dil-bechara.jpg", audio: "assets/songs/dil-bechara.mp3", duration: 300 },
{ id: 40, title: "Tujhe Kitna Chahne Lage", artist: "Arijit Singh", album: "Bollywood Sad", cover: "assets/covers/tujhe-kitna-chahne-lage.jpg", audio: "assets/songs/tujhe-kitna-chahne-lage.mp3", duration: 280 },
{ id: 41, title: "Meri Aashiqui", artist: "Jubin Nautiyal", album: "Bollywood Sad", cover: "assets/covers/meri-aashiqui.jpg", audio: "assets/songs/meri-aashiqui.mp3", duration: 265 },
{ id: 42, title: "Hum Nashe Mein Toh Nahi", artist: "Arijit Singh", album: "Bollywood Sad", cover: "assets/covers/hum-nashe.jpg", audio: "assets/songs/hum-nashe.mp3", duration: 240 },
{ id: 43, title: "Bekhayali", artist: "Sachet Tandon", album: "Bollywood Sad", cover: "assets/covers/bekhayali.jpg", audio: "assets/songs/bekhayali.mp3", duration: 355 },
{ id: 44, title: "Tum Hi Aana", artist: "Jubin Nautiyal", album: "Bollywood Sad", cover: "assets/covers/tum-hi-aana.jpg", audio: "assets/songs/tum-hi-aana.mp3", duration: 255 }





];

const albumsData = [
    {
        id: 1,
        title: "Bollywoods Hits",
        artist: "Many",
        cover: "assets/covers/Bollywoods Hits.jpeg",
        songs: [12,13,17]
    },
    {
        id: 2,
        title: "Marathi Tadka",
        artist: "",
        cover: "assets/covers/marathi playlist.jpeg",
        songs: [33]
    },
    {
        id: 3,
        title: "Valentine's Love",
        artist: "Many",
        cover: "assets/covers/Valentine.jpeg",
        songs: [10,11,12,13,14,15,16,17]
    },
    {
        id: 4,
        title: "Relax",
        artist: "By Many",
        cover: "assets/covers/Relax.jpg",
        songs: [4]
    },
    {
        id: 5,
        title: "Party",
        artist: "",
        cover: "assets/covers/Party.jpg",
        songs: [5,18,19,20,21,23]
    },
    {
        id: 6,
        title: "Sad",
        artist: "",
        cover: "assets/covers/Sad.jpg",
        songs: [6]
    },
    {
        id: 7,
        title: "Hollywood's Bleeding",
        artist: "Post Malone",
        cover: "https://images.unsplash.com/photo-1520637836862-4d197d17c93a?w=400&h=400&fit=crop",
        songs: [8]
    },
    {
        id: 8,
        title: "Bollywood Songs",
        artist: "Billie Eilish",
        cover: "assets/covers/Bollywood-album-cover.jpeg",
        songs: [10]
    },
    {
        id: 9,
        title: "Marathi Songs",
        artist: "Abhijeet ",
        cover: "assets/covers/marathi playlist.jpeg",
        songs: [11]
    },
    { id: 10, title: "Bollywood Romantic", artist: "Various Artists", cover: "assets/covers/bollywood-romantic.jpg", songs: [12,13,14,15,16,25,26] },
{ id: 11, title: "Bollywood Hits", artist: "Various Artists", cover: "assets/covers/bollywood-hits.jpg", songs: [17,18,19,20] },
{ id: 12, title: "Bollywood Masala", artist: "Various Artists", cover: "assets/covers/bollywood-masala.jpg", songs: [21,22,23,24] },

{ id: 13, title: "Marathi Romantic", artist: "Various Artists", cover: "assets/covers/marathi-romantic.jpg", songs: [27,28,32,34] },
{ id: 14, title: "Marathi Hits", artist: "Various Artists", cover: "assets/covers/marathi-hits.jpg", songs: [28,31,35,36] },
{ id: 15, title: "Marathi Masala", artist: "Various Artists", cover: "assets/covers/marathi-masala.jpg", songs: [30,33] },
{ 
  id: 16, 
  title: "Bollywood Sad", 
  artist: "Various Artists", 
  cover: "assets/covers/bollywood-sad.jpg", 
  songs: [37,38,39,40,41,42,43,44] 
}


];

const genresData = [
    { id: 1, name: "Pop", cover: "assets\covers\Country.jpg" },
    { id: 2, name: "Rock", cover: "assets/covers/Rock.jpg" },
    { id: 3, name: "Hip Hop", cover: "assets/covers/HipHop.jpg" },
    { id: 4, name: "Electronic", cover: "assets/covers/Electronic.jpg" },
    { id: 5, name: "Jazz", cover: "assets/covers/Jazz.jpg" },
    { id: 6, name: "Country", cover: "assets/covers/Country.jpg" },
    { id: 7, name: "R&B", cover: "assets/covers/RB.jpeg" },
    { id: 8, name: "Classical", cover: "assets/covers/Classical.jpg" }
];

// ====================================
// APPLICATION STATE
// ====================================

const AppState = {
    currentSong: null,
    currentSongIndex: -1,
    isPlaying: false,
    isShuffled: false,
    isRepeated: false,
    repeatMode: 'none', // 'none', 'one', 'all'
    volume: 0.5,
    currentQueue: [],
    currentAlbum: null,
    currentPage: 'home',
    recentlyPlayed: [],
    likedSongs: new Set()
};

// ====================================
// DOM ELEMENTS
// ====================================

const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const volumeSlider = document.getElementById('volumeSlider');
const progressSlider = document.getElementById('progressSlider');
const progressFill = document.getElementById('progressFill');
const timeCurrent = document.getElementById('timeCurrent');
const timeTotal = document.getElementById('timeTotal');
const currentTitle = document.getElementById('currentTitle');
const currentArtist = document.getElementById('currentArtist');
const currentCover = document.getElementById('currentCover');
const likeBtn = document.getElementById('likeBtn');
const searchInput = document.getElementById('searchInput');
const searchClear = document.getElementById('searchClear');

// ====================================
// UTILITY FUNCTIONS
// ====================================

/**
 * Format time in seconds to MM:SS format
 */
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Get song by ID
 */
function getSongById(id) {
    return songsData.find(song => song.id === id);
}

/**
 * Get album by ID
 */
function getAlbumById(id) {
    return albumsData.find(album => album.id === id);
}

/**
 * Get songs by album ID
 */
function getSongsByAlbumId(albumId) {
    const album = getAlbumById(albumId);
    if (!album) return [];
    return album.songs.map(songId => getSongById(songId)).filter(Boolean);
}

/**
 * Shuffle array
 */
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// ====================================
// AUDIO PLAYER FUNCTIONS
// ====================================

/**
 * Initialize audio player
 */
function initAudioPlayer() {
    audioPlayer.volume = AppState.volume;
    volumeSlider.value = AppState.volume * 100;

    // Event listeners
    audioPlayer.addEventListener('loadedmetadata', updateDuration);
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', handleSongEnd);
    audioPlayer.addEventListener('error', handleAudioError);
}

/**
 * Update duration display
 */
function updateDuration() {
    timeTotal.textContent = formatTime(audioPlayer.duration);
}

/**
 * Update progress bar
 */
function updateProgress() {
    if (audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressFill.style.width = `${progress}%`;
        progressSlider.value = progress;
        timeCurrent.textContent = formatTime(audioPlayer.currentTime);
    }
}

/**
 * Handle song end
 */
function handleSongEnd() {
    if (AppState.repeatMode === 'one') {
        playCurrentSong();
    } else if (AppState.repeatMode === 'all' || AppState.currentSongIndex < AppState.currentQueue.length - 1) {
        playNext();
    } else {
        pauseSong();
    }
}

/**
 * Handle audio error
 */
function handleAudioError(e) {
    console.error('Audio error:', e);
    alert('Error loading audio. Please try another song.');
}

/**
 * Play song
 */
function playSong(song) {
    if (!song) return;

    AppState.currentSong = song;
    audioPlayer.src = song.audio;
    audioPlayer.load();
    audioPlayer.play().catch(error => {
        console.error('Play error:', error);
    });

    updatePlayerUI();
    updateCurrentSongHighlight();
    addToRecentlyPlayed(song);
}

/**
 * Play current song
 */
function playCurrentSong() {
    if (AppState.currentSong) {
        audioPlayer.play().catch(error => {
            console.error('Play error:', error);
        });
        AppState.isPlaying = true;
        updatePlayPauseButton();
    }
}

/**
 * Pause song
 */
function pauseSong() {
    audioPlayer.pause();
    AppState.isPlaying = false;
    updatePlayPauseButton();
}

/**
 * Toggle play/pause
 */
function togglePlayPause() {
    if (AppState.isPlaying) {
        pauseSong();
    } else {
        playCurrentSong();
    }
}

/**
 * Play next song
 */
function playNext() {
    if (AppState.currentQueue.length === 0) return;

    let nextIndex;
    if (AppState.isShuffled) {
        nextIndex = Math.floor(Math.random() * AppState.currentQueue.length);
    } else {
        nextIndex = (AppState.currentSongIndex + 1) % AppState.currentQueue.length;
    }

    if (nextIndex >= 0 && nextIndex < AppState.currentQueue.length) {
        AppState.currentSongIndex = nextIndex;
        const nextSong = AppState.currentQueue[nextIndex];
        playSong(nextSong);
        AppState.isPlaying = true;
        updatePlayPauseButton();
    }
}

/**
 * Play previous song
 */
function playPrevious() {
    if (AppState.currentQueue.length === 0) return;

    let prevIndex;
    if (audioPlayer.currentTime > 3) {
        // If more than 3 seconds in, restart current song
        audioPlayer.currentTime = 0;
        return;
    }

    if (AppState.isShuffled) {
        prevIndex = Math.floor(Math.random() * AppState.currentQueue.length);
    } else {
        prevIndex = AppState.currentSongIndex - 1;
        if (prevIndex < 0) prevIndex = AppState.currentQueue.length - 1;
    }

    if (prevIndex >= 0 && prevIndex < AppState.currentQueue.length) {
        AppState.currentSongIndex = prevIndex;
        const prevSong = AppState.currentQueue[prevIndex];
        playSong(prevSong);
        AppState.isPlaying = true;
        updatePlayPauseButton();
    }
}

/**
 * Set queue and play
 */
function setQueueAndPlay(queue, index = 0) {
    AppState.currentQueue = AppState.isShuffled ? shuffleArray(queue) : queue;
    AppState.currentSongIndex = index;
    const song = AppState.currentQueue[index];
    if (song) {
        playSong(song);
        AppState.isPlaying = true;
        updatePlayPauseButton();
    }
}

/**
 * Seek to position
 */
function seekTo(percent) {
    if (audioPlayer.duration) {
        audioPlayer.currentTime = (percent / 100) * audioPlayer.duration;
    }
}

/**
 * Set volume
 */
function setVolume(value) {
    AppState.volume = value;
    audioPlayer.volume = value;
    volumeSlider.value = value * 100;
}

/**
 * Toggle shuffle
 */
function toggleShuffle() {
    AppState.isShuffled = !AppState.isShuffled;
    shuffleBtn.classList.toggle('active', AppState.isShuffled);
    
    if (AppState.currentQueue.length > 0 && AppState.isShuffled) {
        AppState.currentQueue = shuffleArray(AppState.currentQueue);
    }
}

/**
 * Toggle repeat
 */
function toggleRepeat() {
    const modes = ['none', 'all', 'one'];
    const currentIndex = modes.indexOf(AppState.repeatMode);
    AppState.repeatMode = modes[(currentIndex + 1) % modes.length];
    
    repeatBtn.classList.toggle('active', AppState.repeatMode !== 'none');
    
    if (AppState.repeatMode === 'one') {
        repeatBtn.setAttribute('title', 'Repeat one');
        repeatBtn.querySelector('svg').style.opacity = '1';
    } else if (AppState.repeatMode === 'all') {
        repeatBtn.setAttribute('title', 'Repeat all');
        repeatBtn.querySelector('svg').style.opacity = '1';
    } else {
        repeatBtn.setAttribute('title', 'Enable repeat');
        repeatBtn.querySelector('svg').style.opacity = '0.5';
    }
}

/**
 * Toggle like
 */
function toggleLike() {
    if (AppState.currentSong) {
        if (AppState.likedSongs.has(AppState.currentSong.id)) {
            AppState.likedSongs.delete(AppState.currentSong.id);
        } else {
            AppState.likedSongs.add(AppState.currentSong.id);
        }
        updateLikeButton();
    }
}

/**
 * Update player UI
 */
function updatePlayerUI() {
    if (AppState.currentSong) {
        currentTitle.textContent = AppState.currentSong.title;
        currentArtist.textContent = AppState.currentSong.artist;
        currentCover.src = AppState.currentSong.cover;
        updateLikeButton();
    } else {
        currentTitle.textContent = 'Select a song';
        currentArtist.textContent = 'Artist';
        currentCover.src = '';
    }
}

/**
 * Update play/pause button
 */
function updatePlayPauseButton() {
    const playIcon = playPauseBtn.querySelector('.play-icon');
    const pauseIcon = playPauseBtn.querySelector('.pause-icon');
    
    if (AppState.isPlaying) {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
        playPauseBtn.setAttribute('title', 'Pause');
    } else {
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
        playPauseBtn.setAttribute('title', 'Play');
    }
}

/**
 * Update like button
 */
function updateLikeButton() {
    if (AppState.currentSong && AppState.likedSongs.has(AppState.currentSong.id)) {
        likeBtn.classList.add('active');
    } else {
        likeBtn.classList.remove('active');
    }
}

/**
 * Update current song highlight
 */
function updateCurrentSongHighlight() {
    // Remove playing class from all items
    document.querySelectorAll('.song-item, .album-card, .track-item').forEach(item => {
        item.classList.remove('playing');
    });

    // Add playing class to current song items
    if (AppState.currentSong) {
        document.querySelectorAll(`[data-song-id="${AppState.currentSong.id}"]`).forEach(item => {
            item.classList.add('playing');
        });
    }
}

/**
 * Add to recently played
 */
function addToRecentlyPlayed(song) {
    AppState.recentlyPlayed = AppState.recentlyPlayed.filter(s => s.id !== song.id);
    AppState.recentlyPlayed.unshift(song);
    if (AppState.recentlyPlayed.length > 10) {
        AppState.recentlyPlayed = AppState.recentlyPlayed.slice(0, 10);
    }
}

// ====================================
// UI RENDERING FUNCTIONS
// ====================================

/**
 * Render albums grid
 */
function renderAlbumsGrid(albums, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = albums.map(album => `
        <div class="album-card" data-album-id="${album.id}">
            <div class="album-cover-container">
                <img src="${album.cover}" alt="${album.title}" class="album-cover">
                <button class="album-play-btn" data-album-id="${album.id}">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                </button>
            </div>
            <div class="album-title">${album.title}</div>
            <div class="album-artist">${album.artist}</div>
        </div>
    `).join('');

    // Add click handlers
    container.querySelectorAll('.album-card').forEach(card => {
        const albumId = parseInt(card.dataset.albumId);
        card.addEventListener('click', () => showAlbumDetail(albumId));
    });

    container.querySelectorAll('.album-play-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const albumId = parseInt(btn.dataset.albumId);
            playAlbum(albumId);
        });
    });
}

/**
 * Render genres grid
 */
function renderGenresGrid(genres, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = genres.map(genre => `
        <div class="genre-card" data-genre-id="${genre.id}">
            <div class="genre-title">${genre.name}</div>
        </div>
    `).join('');
}

/**
 * Render songs list
 */
function renderSongsList(songs, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = songs.map((song, index) => `
        <div class="song-item" data-song-id="${song.id}">
            <div class="song-number">${index + 1}</div>
            <img src="${song.cover}" alt="${song.title}" class="song-cover">
            <div class="song-info">
                <div class="song-name">${song.title}</div>
                <div class="song-artist-name">${song.artist}</div>
            </div>
            <div class="song-duration">${formatTime(song.duration)}</div>
        </div>
    `).join('');

    // Add click handlers
    container.querySelectorAll('.song-item').forEach(item => {
        const songId = parseInt(item.dataset.songId);
        item.addEventListener('click', () => {
            const index = songs.findIndex(s => s.id === songId);
            setQueueAndPlay(songs, index);
        });
    });
}

/**
 * Render tracklist
 */
function renderTracklist(songs, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const header = `
        <div class="tracklist-header">
            <div>#</div>
            <div>Title</div>
            <div>Artist</div>
            <div>Duration</div>
        </div>
    `;

    const tracks = songs.map((song, index) => `
        <div class="track-item" data-song-id="${song.id}">
            <div class="track-number">${index + 1}</div>
            <div class="track-name">${song.title}</div>
            <div class="track-artist">${song.artist}</div>
            <div class="track-duration">${formatTime(song.duration)}</div>
        </div>
    `).join('');

    container.innerHTML = header + tracks;

    // Add click handlers
    container.querySelectorAll('.track-item').forEach(item => {
        const songId = parseInt(item.dataset.songId);
        item.addEventListener('click', () => {
            const index = songs.findIndex(s => s.id === songId);
            setQueueAndPlay(songs, index);
        });
    });
}

/**
 * Render album detail
 */
function showAlbumDetail(albumId) {
    const album = getAlbumById(albumId);
    if (!album) return;

    const songs = getSongsByAlbumId(albumId);
    AppState.currentAlbum = album;

    const albumDetailContainer = document.getElementById('albumDetail');
    albumDetailContainer.innerHTML = `
        <div class="album-detail-header">
            <img src="${album.cover}" alt="${album.title}" class="album-detail-cover">
            <div class="album-detail-info">
                <div class="album-detail-type">Album</div>
                <div class="album-detail-title">${album.title}</div>
                <div class="album-detail-artist">${album.artist}</div>
                <div class="album-detail-meta">${songs.length} songs</div>
                <div class="album-detail-actions">
                    <button class="detail-play-btn" data-album-id="${albumId}">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
        <div class="album-tracklist" id="albumTracklist"></div>
    `;

    renderTracklist(songs, 'albumTracklist');

    // Add play album handler
    const playBtn = albumDetailContainer.querySelector('.detail-play-btn');
    if (playBtn) {
        playBtn.addEventListener('click', () => playAlbum(albumId));
    }

    // Switch to album page
    showPage('album');
}

/**
 * Play album
 */
function playAlbum(albumId) {
    const songs = getSongsByAlbumId(albumId);
    if (songs.length > 0) {
        setQueueAndPlay(songs, 0);
    }
}

/**
 * Render search results
 */
function renderSearchResults(query) {
    const resultsContainer = document.getElementById('resultsContainer');
    const searchResults = document.getElementById('searchResults');
    
    if (!query.trim()) {
        resultsContainer.innerHTML = '';
        searchResults.style.display = 'none';
        return;
    }

    searchResults.style.display = 'block';
    const filtered = songsData.filter(song => 
        song.title.toLowerCase().includes(query.toLowerCase()) ||
        song.artist.toLowerCase().includes(query.toLowerCase()) ||
        song.album.toLowerCase().includes(query.toLowerCase())
    );

    if (filtered.length === 0) {
        resultsContainer.innerHTML = '<div style="padding: 24px; text-align: center; color: var(--text-secondary);">No results found</div>';
        return;
    }

    renderSongsList(filtered, 'resultsContainer');
}

/**
 * Render home page
 */
function renderHomePage() {
    // Render featured albums
    renderAlbumsGrid(albumsData.slice(0, 6), 'featuredAlbums');

    // Render recently played
    const recentContainer = document.getElementById('recentAlbums');
    if (recentContainer) {
        const recentAlbums = AppState.recentlyPlayed.length > 0 
            ? AppState.recentlyPlayed.slice(0, 6).map(song => ({
                id: `recent-${song.id}`,
                title: song.album,
                artist: song.artist,
                cover: song.cover
            }))
            : albumsData.slice(0, 6);
        
        renderAlbumsGrid(recentAlbums, 'recentAlbums');
    }

    // Render playlists
    renderAlbumsGrid(albumsData.slice(0, 6), 'playlistsGrid');
}

/**
 * Render search page
 */
function renderSearchPage() {
    renderGenresGrid(genresData, 'genresGrid');
}

/**
 * Render library page
 */
function renderLibraryPage() {
    const libraryItems = document.getElementById('libraryItems');
    if (!libraryItems) return;

    let itemsToShow = [...albumsData];
    
    libraryItems.innerHTML = itemsToShow.map(album => `
        <div class="song-item" data-album-id="${album.id}">
            <img src="${album.cover}" alt="${album.title}" class="song-cover">
            <div class="song-info">
                <div class="song-name">${album.title}</div>
                <div class="song-artist-name">${album.artist}</div>
            </div>
        </div>
    `).join('');

    libraryItems.querySelectorAll('.song-item').forEach(item => {
        const albumId = parseInt(item.dataset.albumId);
        item.addEventListener('click', () => showAlbumDetail(albumId));
    });
}

/**
 * Show page
 */
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page-content').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const pageElement = document.getElementById(`${pageName}Page`);
    if (pageElement) {
        pageElement.classList.add('active');
    }

    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    const navItem = document.querySelector(`[data-page="${pageName}"]`);
    if (navItem) {
        navItem.classList.add('active');
    }

    AppState.currentPage = pageName;

    // Render page content
    if (pageName === 'home') {
        renderHomePage();
    } else if (pageName === 'search') {
        renderSearchPage();
    } else if (pageName === 'library') {
        renderLibraryPage();
    }
}

// ====================================
// EVENT LISTENERS
// ====================================

/**
 * Initialize event listeners
 */
function initEventListeners() {
    // Player controls
    playPauseBtn.addEventListener('click', togglePlayPause);
    prevBtn.addEventListener('click', playPrevious);
    nextBtn.addEventListener('click', playNext);
    shuffleBtn.addEventListener('click', toggleShuffle);
    repeatBtn.addEventListener('click', toggleRepeat);
    likeBtn.addEventListener('click', toggleLike);

    // Progress bar
    progressSlider.addEventListener('input', (e) => {
        seekTo(e.target.value);
    });

    // Volume control
    volumeSlider.addEventListener('input', (e) => {
        setVolume(e.target.value / 100);
    });

    // Search
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        if (query.trim()) {
            searchClear.style.display = 'block';
            renderSearchResults(query);
        } else {
            searchClear.style.display = 'none';
            renderSearchResults('');
        }
    });

    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.style.display = 'none';
        renderSearchResults('');
    });

    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;
            showPage(page);
        });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Space bar for play/pause
        if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
            e.preventDefault();
            togglePlayPause();
        }
    });

    // Progress bar click
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        progressBar.addEventListener('click', (e) => {
            const rect = progressBar.getBoundingClientRect();
            const percent = ((e.clientX - rect.left) / rect.width) * 100;
            seekTo(percent);
        });
    }
}

// ====================================
// INITIALIZATION
// ====================================

/**
 * Initialize application
 */
function init() {
    initAudioPlayer();
    initEventListeners();
    renderHomePage();
    showPage('home');
    console.log('Spotify Clone initialized successfully!');
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

