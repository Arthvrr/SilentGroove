const tracksData = [
    {src:"musics/jazz.mp3", name:"1h30 Full Jazz Study", img:"images/jazz.jpg", type:"classic"},
    {src:"musics/lakey_inspired.mp3", name:"33 Songs Lakey Inspired", img:"images/lakey inspired.jpg", type:"lofi"},
    {src:"musics/lofi_relax.mp3", name:"2h Lofi Hip Hop Relax", img:"images/lofi girl.png", type:"lofi"},
    {src:"musics/city_pop.mp3", name:"1h City Pop", img:"images/city_pop.jpg",type:"upbeat"},
    {src:"musics/jungle.mp3", name:"1h Jungle", img:"images/jungle.jpg",type:"upbeat"},
    {src:"musics/playboi_carti.mp3", name:"1h Playboi Carti Type Beat", img:"images/playboi_carti.jpg",type:"urban"},
    {src:"musics/spatial_ambiant.mp3", name:"1h Spatial Ambiant Music", img:"images/spatial_ambiant.jpg",type:"ambient"},
    {src:"musics/brazil_lofi.mp3", name:"1h Brazil Lofi", img:"images/brazil_lofi.jpg", type:"lofi"},
    {src:"musics/cloud.mp3", name:"45min Cloud Lofi", img:"images/cloud.jpg",type:"lofi"},
    {src:"musics/house_zara.mp3", name:"1h Zara House", img:"images/house_zara.jpg",type:"upbeat"},
    {src:"musics/classic_music.mp3", name:"1h Classic Music", img:"images/classic_music.jpg", type:"classic"},
    {src:"musics/synthwave_retro.mp3", name:"40min Synthwave Retro", img:"images/synthwave_retro.jpg",type:"upbeat"},
    {src:"musics/wood_fire.mp3", name:"1h Wood Fire", img:"images/wood_fire.jpg",type:"ambient"},
    {src:"musics/rain.mp3", name:"1h Rain", img:"images/rain.jpg",type:"ambient"},
    {src:"musics/waves.mp3", name:"1h Waves", img:"images/waves.jpg",type:"ambient"},
    {src:"musics/meditation.mp3", name:"1h Meditation", img:"images/meditation.jpg",type:"ambient"},
    {src:"musics/nintendo_vibes.mp3", name:"1h Nintendo Vibes", img:"images/nintendo_vibes.jpg",type:"lofi"},
    {src:"musics/aesthetic_study.mp3", name:"1h Aesthetic Study", img:"images/aesthetic_study.jpg", type:"lofi"},
    {src:"musics/jazz_lofi.mp3", name:"1h Jazz Lofi", img:"images/jazz_lofi.png", type:"lofi"},
    {src:"musics/deep_house.mp3", name:"1h Deep House", img:"images/deep_house.jpg",type:"upbeat"},
    {src:"musics/lofi_hip_hop.mp3", name:"1h Lofi Hip Hop", img:"images/lofi_hip_hop.jpg", type:"lofi"},
    {src:"musics/1am_lofi.mp3", name:"1h Lofi Night Study", img:"images/1am_lofi.jpg", type:"lofi"},
    {src:"musics/homer_drive.mp3", name:"1h Chill Driving Music", img:"images/homer_drive.jpg",type:"lofi"},
    {src:"musics/heavenly_beats.mp3", name:"80min Heavenly Type Beats", img:"images/heavenly_beats.png",type:"urban"},
    {src:"musics/underground_house.mp3", name:"40min Underground House", img:"images/underground_house.png",type:"upbeat"},
    {src:"musics/us_type_beats.mp3", name:"1h US Type Beats", img:"images/us_type_beats.jpg",type:"urban"},
    {src:"musics/ambiant_classic_jazz.mp3", name:"1h Ambiant Classic Jazz", img:"images/ambiant_classic_jazz.jpg",type:"classic"},
    {src:"musics/winter_chill.mp3", name:"1h Winter Chill Beats", img:"images/winter_chill.jpg",type:"urban"},
    {src:"musics/spongebob_relaxing.mp3", name:"1h Spongebob Relaxing Music", img:"images/spongebob_relaxing.jpg",type:"lofi"},
    {src:"musics/morning_lofi.mp3", name:"1h Morning Coffee Lofi", img:"images/morning_lofi.jpg",type:"lofi"},
    {src:"musics/scenic_drive.mp3", name:"1h Scenic Drive Beats", img:"images/scenic_drive.jpg",type:"urban"},
    {src:"musics/atmospheric_jungle.mp3", name:"1h Atmospheric Jungle", img:"images/atmospheric_jungle.jpg",type:"upbeat"},
    {src:"musics/space_jazz.mp3", name:"1h Space Jazz Beats", img:"images/space_jazz.jpg",type:"urban"},
    {src:"musics/studio_ghibli.mp3", name:"1h Studio Ghibli Theme Music", img:"images/studio_ghibli.png",type:"classic"},
    {src:"musics/post_rock.mp3", name:"75min Post Rock Instrumental", img:"images/post_rock.jpg",type:"classic"},
    {src:"musics/liquid_drum_and_bass.mp3", name:"1h Liquid Drum & Bass Music", img:"images/liquid_drum_and_bass.jpg",type:"upbeat"},
    {src:"musics/deep_space_drone.mp3", name:"1h Deep Space Drone Music", img:"images/deep_space_drone.jpg",type:"ambient"},
    {src:"musics/vaporwave_mallsoft.mp3", name:"1h Vaporwave Mallsoft Music", img:"images/vaporwave_mallsoft.jpg",type:"ambient"},
    {src:"musics/deep_focus_binaural_beats.mp3", name:"1h Deep Focus Binaural Beats", img:"images/deep_focus_binaural_beats.png",type:"ambient"},
    {src:"musics/japan_lofi.mp3", name:"1h Japanese Lofi Work", img:"images/japan_lofi.jpg",type:"lofi"},
    {src:"musics/coding_vibes.mp3", name:"1h Coding Vibes Music", img:"images/coding_vibes.png",type:"lofi"},
    {src:"musics/trip_to_dreamworld.mp3", name:"Trip to Dreamworld - ADTurnUp", img:"images/trip_to_dreamworld.jpg",type:"lofi"},
    {src:"musics/hypnotic_techno.mp3", name:"1h Deep Hypnotic Techno", img:"images/hypnotic_techno.png",type:"upbeat"},
    {src:"musics/90s_hip_hop.mp3", name:"1h 90's Hip Hop Music", img:"images/90s_hip_hop.jpg",type:"urban"},
    {src:"musics/nostalgic_drum_and_bass.mp3", name:"1h Nostalgic Drum & Bass", img:"images/nostalgic_drum_and_bass.jpg",type:"upbeat"},
    
];

// ---------- CATEGORIES ----------
const CATEGORIES = {
    all:     { label: 'All',                emoji: '🎵' },
    lofi:    { label: 'Lo-Fi & Chill',      emoji: '☕' },
    classic: { label: 'Classic & Acoustic', emoji: '🎻' },
    upbeat:  { label: 'Upbeat & Energy',    emoji: '⚡' },
    ambient: { label: 'Ambient & Nature',   emoji: '☁️' },
    urban:   { label: 'Urban & Beats',      emoji: '🎧' },
};

// ---------- ICONS (inline SVG, no dependency) ----------
const svg = (path, extra = '') =>
    `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" ${extra}>${path}</svg>`;
const stroke = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

const ICONS = {
    play:    svg('<path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.03-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z" fill="currentColor"/>'),
    pause:   svg('<rect x="6" y="4.5" width="4" height="15" rx="1.2" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" rx="1.2" fill="currentColor"/>'),
    next:    svg('<path d="M5 5.5v13a1 1 0 0 0 1.55.83l9.2-6.5a1 1 0 0 0 0-1.66l-9.2-6.5A1 1 0 0 0 5 5.5z" fill="currentColor"/><rect x="17" y="5" width="2.5" height="14" rx="1" fill="currentColor"/>'),
    prev:    svg('<path d="M19 5.5v13a1 1 0 0 1-1.55.83l-9.2-6.5a1 1 0 0 1 0-1.66l9.2-6.5A1 1 0 0 1 19 5.5z" fill="currentColor"/><rect x="4.5" y="5" width="2.5" height="14" rx="1" fill="currentColor"/>'),
    shuffle: svg('<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>', stroke),
    repeat:  svg('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>', stroke),
    volume:  svg('<path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>', stroke),
    mute:    svg('<path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>', stroke),
    sun:     svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>', stroke),
    moon:    svg('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>', stroke),
    menu:    svg('<path d="M4 7h16M4 12h16M4 17h16"/>', stroke),
    close:   svg('<path d="M18 6 6 18M6 6l12 12"/>', stroke),
    search:  svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', stroke),
    mail:    svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', stroke),
    github:  svg('<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>', stroke),
    heart:   svg('<path d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.9 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.7 1.1-1.6 2.7-2.7 4.7-2.7 3.4 0 5.7 3.3 4.5 6.7-1.7 4.7-9.2 9.3-9.2 9.3z"/>', stroke),
    expand:  svg('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>', stroke),
    install: svg('<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>', stroke),
    arrow:   svg('<path d="M7 17 17 7M8 7h9v9"/>', stroke),
};

// Split "1h30 Full Jazz Study" -> { length: "1h30", title: "Full Jazz Study" }
function splitTrackName(name = '') {
    const match = name.match(/^(\d+\s?h(?:\d+)?|\d+\s?min)\s+(.*)$/i);
    return match ? { length: match[1], title: match[2] } : { length: '', title: name };
}

function escapeHTML(str = '') {
    return str.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------- DOM REFERENCES ----------
const player = document.getElementById('audioPlayer');
const playerBar = document.querySelector('.player-bar');
const playerThumbnail = document.getElementById('playerThumbnail');
const currentTrack = document.getElementById('currentTrack');
const currentCategory = document.getElementById('currentCategory');
const progress = document.getElementById('progress');
const currentTime = document.getElementById('currentTime');
const duration = document.getElementById('duration');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const muteBtn = document.getElementById('muteBtn');
const volumeSlider = document.getElementById('volumeSlider');
const mainContent = document.getElementById('main-content');
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const root = document.documentElement;
const body = document.body;
const shuffleBtn = document.getElementById('shuffleBtn');
const favBtn = document.getElementById('favBtn');
const focusBtn = document.getElementById('focusBtn');
const installBtn = document.getElementById('installBtn');
const focusMode = document.getElementById('focusMode');

// ---------- STATE ----------
let filteredTracks = tracksData.slice(); // tracks currently shown / navigable
let currentFilteredIndex = -1;           // index inside filteredTracks
let currentSrc = null;                   // src of the track loaded in the player
let isShuffleOn = false;

let currentSearchTerm = '';
let currentFilterType = 'all';

// ---------- PERSISTENCE (resume + favorites) ----------
function readJSON(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

// { [src]: { t: seconds, d: duration } } — where each track was left
let positions = readJSON('sg_positions', {});
let favorites = new Set(readJSON('sg_favorites', []));
let lastSaveAt = 0;
let isRestoring = false; // true while we seek to a saved position

function savePosition(force = false) {
    if (!currentSrc || isRestoring || isNaN(player.duration)) return;
    if (!force && Date.now() - lastSaveAt < 5000) return;
    lastSaveAt = Date.now();

    const t = player.currentTime;
    const d = player.duration;
    // nothing worth resuming at the very start or the very end
    if (t < 15 || t > d - 20) delete positions[currentSrc];
    else positions[currentSrc] = { t: Math.round(t), d: Math.round(d) };

    localStorage.setItem('sg_positions', JSON.stringify(positions));
    localStorage.setItem('sg_last', currentSrc);
}

function isFavorite(src) {
    return favorites.has(src);
}

function toggleFavorite(src) {
    if (!src) return;
    if (favorites.has(src)) favorites.delete(src);
    else favorites.add(src);
    localStorage.setItem('sg_favorites', JSON.stringify([...favorites]));
    updateFavoriteButtons();
    if (currentFilterType === 'favorites') applyFilters();
}

function updateFavoriteButtons() {
    document.querySelectorAll('.track-fav').forEach(btn => {
        const on = isFavorite(btn.dataset.src);
        btn.classList.toggle('is-fav', on);
        btn.setAttribute('aria-pressed', on);
        btn.setAttribute('aria-label', on ? 'Remove from favorites' : 'Add to favorites');
    });
    if (favBtn) {
        const on = isFavorite(currentSrc);
        favBtn.classList.toggle('is-fav', on);
        favBtn.setAttribute('aria-pressed', on);
        favBtn.setAttribute('aria-label', on ? 'Remove from favorites' : 'Add to favorites');
    }
    const count = document.getElementById('favCount');
    if (count) count.textContent = favorites.size ? favorites.size : '';
}

// ---------- RANGE FILL (custom slider styling) ----------
function updateRangeFill(input) {
    if (!input) return;
    const min = Number(input.min) || 0;
    const max = Number(input.max) || 100;
    const pct = max > min ? ((Number(input.value) - min) / (max - min)) * 100 : 0;
    input.style.setProperty('--fill', `${pct}%`);
}

// ensure volume slider has a sensible default
if (volumeSlider) {
    volumeSlider.value = localStorage.getItem('sg_volume') ?? 1;
    player.volume = Number(volumeSlider.value);
    updateRangeFill(volumeSlider);
}

// ---------- PLAYER HELPERS ----------
function formatTime(seconds = 0) {
    const h = Math.floor(seconds / 3600);
    const min = Math.floor((seconds % 3600) / 60);
    const sec = Math.floor(seconds % 60).toString().padStart(2, '0');
    return h > 0 ? `${h}:${min.toString().padStart(2, '0')}:${sec}` : `${min}:${sec}`;
}

function showPlayerBar() {
    if (playerBar) playerBar.classList.remove('hidden');
    body.classList.add('has-player');
}

function hidePlayerBar() {
    if (playerBar) playerBar.classList.add('hidden');
    body.classList.remove('has-player');
}

function updatePlayIcon() {
    if (!playPauseBtn) return;
    const playing = !player.paused;
    playPauseBtn.innerHTML = playing ? ICONS.pause : ICONS.play;
    playPauseBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    body.classList.toggle('is-playing', playing);
    const focusPlay = document.getElementById('focusPlay');
    if (focusPlay) focusPlay.innerHTML = playing ? ICONS.pause : ICONS.play;
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
    markActiveCard();
}

function updateMuteIcon() {
    if (!muteBtn) return;
    const silent = player.muted || player.volume === 0;
    muteBtn.innerHTML = silent ? ICONS.mute : ICONS.volume;
    muteBtn.setAttribute('aria-label', silent ? 'Unmute' : 'Mute');
}

function updateShuffleIcon() {
    if (!shuffleBtn) return;
    shuffleBtn.innerHTML = isShuffleOn ? ICONS.shuffle : ICONS.repeat;
    shuffleBtn.classList.toggle('active', isShuffleOn);
    shuffleBtn.title = isShuffleOn ? 'Shuffle: on (S)' : 'Repeat playlist (S)';
}

// highlight the card of the track currently loaded
function markActiveCard() {
    document.querySelectorAll('.track').forEach(card => {
        const active = card.dataset.src === currentSrc;
        card.classList.toggle('is-active', active);
        const btn = card.querySelector('.track-play');
        if (btn) btn.innerHTML = active && !player.paused ? ICONS.pause : ICONS.play;
    });
}

function shufflePlay() {
    if (filteredTracks.length === 0) return;

    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * filteredTracks.length);
    } while (newIndex === currentFilteredIndex && filteredTracks.length > 1); // pas de répétition immédiate

    currentFilteredIndex = newIndex;
    playTrack(filteredTracks[currentFilteredIndex].src);
}

// ---------- PLAY / LOAD ----------
function playTrack(src, { autoplay = true } = {}) {
    currentFilteredIndex = filteredTracks.findIndex(t => t.src === src);

    // if not found in filtered selection, fall back to the full list
    if (currentFilteredIndex === -1) {
        const fallbackIndex = tracksData.findIndex(t => t.src === src);
        if (fallbackIndex === -1) return;
        filteredTracks = tracksData.slice();
        currentFilteredIndex = filteredTracks.findIndex(t => t.src === src);
    }

    const track = filteredTracks[currentFilteredIndex];
    if (!track) return;

    document.title = `SilentGroove - ${track.name}`;

    savePosition(true); // remember where the previous track was left
    isRestoring = false;

    currentSrc = track.src;
    player.src = track.src;
    localStorage.setItem('sg_last', track.src);

    // resume from the saved position, if any
    const saved = positions[track.src];
    if (saved) {
        isRestoring = true;
        player.addEventListener('loadedmetadata', () => {
            if (saved.t < player.duration - 20) player.currentTime = saved.t;
            isRestoring = false;
            refreshTimeDisplay();
        }, { once: true });
    }
    lastSaveAt = Date.now();

    if (autoplay) player.play().catch(() => {}); // play may fail if not user gesture
    currentTrack.textContent = track.name || 'Unknown';
    currentTrack.title = track.name || '';
    if (currentCategory) {
        const cat = CATEGORIES[track.type];
        currentCategory.textContent = cat ? `${cat.emoji} ${cat.label}` : '';
    }
    if (playerThumbnail) {
        playerThumbnail.src = track.img || '';
        playerThumbnail.alt = track.name || '';
    }
    if (progress) {
        progress.value = 0;
        updateRangeFill(progress);
    }
    showPlayerBar();
    markActiveCard();
    updateFavoriteButtons();
    updateMediaSession(track);
    updateFocusContent();
}

// ---------- EVENTS: player ----------
playPauseBtn?.addEventListener('click', () => {
    if (!player.src) return;
    if (player.paused) player.play();
    else player.pause();
});

player.addEventListener('play', updatePlayIcon);
player.addEventListener('pause', updatePlayIcon);

function refreshTimeDisplay() {
    if (isNaN(player.duration)) return;
    if (progress) {
        progress.max = player.duration;
        progress.value = player.currentTime;
        updateRangeFill(progress);
    }
    if (currentTime) currentTime.textContent = formatTime(player.currentTime);
    if (duration) duration.textContent = formatTime(player.duration);
    const focusBar = document.getElementById('focusProgress');
    if (focusBar) focusBar.style.width = `${(player.currentTime / player.duration) * 100}%`;
}

player.addEventListener('timeupdate', () => {
    refreshTimeDisplay();
    savePosition();
});

player.addEventListener('loadedmetadata', () => {
    refreshTimeDisplay();
    updatePositionState();
});
player.addEventListener('seeked', updatePositionState);
player.addEventListener('play', updatePositionState);
player.addEventListener('pause', () => savePosition(true));

// save the position when the tab is hidden or closed
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') savePosition(true);
});
window.addEventListener('pagehide', () => savePosition(true));

// when track ends -> advance inside filteredTracks (loop to first)
player.addEventListener('ended', () => {
    // finished: forget its position
    if (currentSrc && positions[currentSrc]) {
        delete positions[currentSrc];
        localStorage.setItem('sg_positions', JSON.stringify(positions));
    }
    if (filteredTracks.length === 0) return;
    if (isShuffleOn) {
        shufflePlay();
    } else {
        currentFilteredIndex = (currentFilteredIndex + 1) % filteredTracks.length;
        playTrack(filteredTracks[currentFilteredIndex].src);
    }
});

// progress seek
progress?.addEventListener('input', (e) => {
    player.currentTime = Number(e.target.value);
    updateRangeFill(progress);
});

// ---------- NEXT / PREV using filteredTracks ----------
nextBtn?.addEventListener('click', () => {
    if (filteredTracks.length === 0) return;
    if (isShuffleOn) {
        shufflePlay();
    } else {
        if (currentFilteredIndex < filteredTracks.length - 1) currentFilteredIndex++;
        else currentFilteredIndex = 0;
        playTrack(filteredTracks[currentFilteredIndex].src);
    }
});

prevBtn?.addEventListener('click', () => {
    if (filteredTracks.length === 0) return;
    if (currentFilteredIndex > 0) currentFilteredIndex--;
    else currentFilteredIndex = filteredTracks.length - 1;
    playTrack(filteredTracks[currentFilteredIndex].src);
});

// ---------- SHUFFLE TOGGLE ----------
shuffleBtn?.addEventListener('click', () => {
    isShuffleOn = !isShuffleOn;
    updateShuffleIcon();
});

// ---------- VOLUME / MUTE ----------
volumeSlider?.addEventListener('input', (e) => {
    player.volume = Number(e.target.value);
    if (player.volume > 0) player.muted = false;
    localStorage.setItem('sg_volume', e.target.value);
    updateRangeFill(volumeSlider);
    updateMuteIcon();
});

muteBtn?.addEventListener('click', () => {
    player.muted = !player.muted;
    if (!player.muted && volumeSlider) volumeSlider.value = player.volume;
    updateMuteIcon();
});

// ---------- GALLERY / SPA ----------
function loadGallery(tracks = filteredTracks) {
    const gallery = document.getElementById('gallery-container');
    if (!gallery) return;
    gallery.innerHTML = '';

    tracks.forEach((track, i) => {
        const { length, title } = splitTrackName(track.name);
        const cat = CATEGORIES[track.type];
        const resume = positions[track.src];
        const resumePct = resume && resume.d ? Math.min(100, (resume.t / resume.d) * 100).toFixed(1) : 0;

        const card = document.createElement('article');
        card.className = 'track';
        card.dataset.src = track.src;
        card.dataset.name = track.name;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Play ${track.name}`);
        card.style.setProperty('--i', Math.min(i, 12));
        card.innerHTML = `
            <div class="track-cover">
                <img src="${escapeHTML(track.img)}" alt="" loading="lazy" decoding="async">
                ${length ? `<span class="track-length">${escapeHTML(length)}</span>` : ''}
                <button type="button" class="track-fav" data-src="${escapeHTML(track.src)}">${ICONS.heart}</button>
                <span class="track-play" aria-hidden="true">${ICONS.play}</span>
                <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                ${resume ? `<span class="track-resume" title="Resume at ${formatTime(resume.t)}"><i style="width:${resumePct}%"></i></span>` : ''}
            </div>
            <div class="track-meta">
                <h3 class="track-title">${escapeHTML(title)}</h3>
                ${cat ? `<span class="track-tag tag-${track.type}">${cat.emoji} ${cat.label}</span>` : ''}
            </div>
        `;

        const activate = () => {
            // clicking the track already loaded toggles play/pause
            if (currentSrc === track.src && player.src) {
                if (player.paused) player.play(); else player.pause();
                return;
            }
            if (!filteredTracks.find(t => t.src === track.src)) {
                filteredTracks = tracksData.slice();
            }
            playTrack(track.src);
        };
        card.addEventListener('click', activate);
        card.addEventListener('keydown', (e) => {
            if (e.target !== card) return;
            if (e.key === 'Enter') { e.preventDefault(); activate(); }
        });
        card.querySelector('.track-fav').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(track.src);
        });
        gallery.appendChild(card);
    });

    const count = document.getElementById('resultsCount');
    if (count) count.textContent = `${tracks.length} session${tracks.length === 1 ? '' : 's'}`;

    const empty = document.getElementById('emptyState');
    if (empty) {
        empty.hidden = tracks.length > 0;
        empty.textContent = currentFilterType === 'favorites' && !currentSearchTerm
            ? 'No favorites yet. Tap the ♡ on a session to save it here.'
            : 'No session matches your search 🌙';
    }

    markActiveCard();
    updateFavoriteButtons();
}

function applyFilters() {
    const searchBar = document.getElementById('searchBar');
    if (!searchBar) return; // not on the home page

    currentSearchTerm = (searchBar.value || '').toLowerCase().trim();

    let tracksByType;
    if (currentFilterType === 'all') tracksByType = tracksData.slice();
    else if (currentFilterType === 'favorites') tracksByType = tracksData.filter(t => favorites.has(t.src));
    else tracksByType = tracksData.filter(t => t.type === currentFilterType);

    filteredTracks = tracksByType.filter(t =>
        t.name.toLowerCase().includes(currentSearchTerm)
    );

    // keep next/prev consistent with the track currently playing
    currentFilteredIndex = filteredTracks.findIndex(t => t.src === currentSrc);

    document.querySelectorAll('.chip').forEach(chip => {
        const on = chip.dataset.type === currentFilterType;
        chip.classList.toggle('active', on);
        chip.setAttribute('aria-pressed', on);
    });

    loadGallery(filteredTracks);
}

function setActiveNav(page) {
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active', a.dataset.page === page);
    });
}

function loadPage(page) {
    setActiveNav(page === 'library' ? 'home' : page);
    mainContent.classList.remove('page-enter');
    void mainContent.offsetWidth; // restart the enter animation
    mainContent.classList.add('page-enter');

    switch (page) {
        case 'home': {
            const chips = Object.entries(CATEGORIES).map(([type, c]) => `
                <button type="button" class="chip" data-type="${type}" aria-pressed="false">
                    <span aria-hidden="true">${c.emoji}</span>${c.label}
                </button>`).join('') + `
                <button type="button" class="chip chip-fav" data-type="favorites" aria-pressed="false">
                    ${ICONS.heart}Favorites<span id="favCount" class="chip-count"></span>
                </button>`;

            mainContent.innerHTML = `
                <section class="hero">
                    <span class="eyebrow"><span class="dot"></span>Free · No ads · No account</span>
                    <h1>Welcome to <span class="gradient-text">SilentGroove</span></h1>
                    <p class="subtitle">Listen to unlimited music, for free! Long sessions of lo-fi, ambient and beats to study, work or unwind.</p>
                </section>

                <div class="filter-controls">
                    <div class="chips" role="group" aria-label="Filter by type">${chips}</div>
                    <label class="search-container">
                        ${ICONS.search}
                        <input type="search" id="searchBar" placeholder="Search by title..." autocomplete="off" spellcheck="false">
                    </label>
                </div>

                <div class="results-bar">
                    <span id="resultsCount" class="results-count"></span>
                    <span class="results-hint">Press <kbd>Space</kbd> to play / pause</span>
                </div>

                <div class="gallery" id="gallery-container"></div>
                <p id="emptyState" class="empty-state" hidden>No session matches your search 🌙</p>
            `;

            const searchBar = document.getElementById('searchBar');
            searchBar.value = currentSearchTerm;
            searchBar.addEventListener('input', applyFilters);

            document.querySelectorAll('.chip').forEach(chip => {
                chip.addEventListener('click', () => {
                    currentFilterType = chip.dataset.type;
                    applyFilters();
                });
            });

            applyFilters();
            break;
        }

        case 'about':
            mainContent.innerHTML = `
                <section class="hero hero-small">
                    <span class="eyebrow"><span class="dot"></span>About</span>
                    <h1>Music that stays <span class="gradient-text">out of your way</span></h1>
                </section>

                <div class="card-grid">
                    <div class="card">
                        <div class="card-icon">🎧</div>
                        <h3>Hand-picked</h3>
                        <p>All the music on SilentGroove comes from royalty-free YouTube videos, carefully selected to provide you with relaxing, fun, and high-quality tracks.</p>
                    </div>
                    <div class="card">
                        <div class="card-icon">✨</div>
                        <h3>Free, forever</h3>
                        <p>Enjoy unlimited music without ever paying a dime and without any ads interrupting your flow. Discover your favorite tunes and let the beats carry you!</p>
                    </div>
                </div>

                <div class="card">
                    <h2>Keyboard Commands</h2>
                    <p class="muted">You can control playback directly with your keyboard (ensure the browser window is active):</p>
                    <ul class="shortcuts">
                        <li><kbd>Space</kbd><span>Pause or resume playback</span></li>
                        <li><kbd>→</kbd><span>Skip to the next track</span></li>
                        <li><kbd>←</kbd><span>Go back to the previous track</span></li>
                        <li><kbd>M</kbd><span>Toggle the sound (Mute / Unmute)</span></li>
                        <li><kbd>S</kbd><span>Toggle shuffle mode (Shuffle On / Off)</span></li>
                        <li><kbd>L</kbd><span>Add / remove the current track from your favorites</span></li>
                        <li><kbd>F</kbd><span>Open / close the full-screen focus mode</span></li>
                    </ul>
                </div>
            `;
            break;

        case 'contact':
            mainContent.innerHTML = `
                <section class="hero hero-small">
                    <span class="eyebrow"><span class="dot"></span>Contact</span>
                    <h1>Let's <span class="gradient-text">talk</span></h1>
                    <p class="subtitle">A suggestion, a track to add or a bug to report? Get in touch.</p>
                </section>

                <div class="card-grid">
                    <a class="card link-card" href="mailto:arthurlouette12@gmail.com">
                        <div class="card-icon">${ICONS.mail}</div>
                        <div>
                            <h3>Email</h3>
                            <p>arthurlouette12@gmail.com</p>
                        </div>
                        <span class="card-arrow">${ICONS.arrow}</span>
                    </a>
                    <a class="card link-card" href="https://github.com/Arthvrr/SilentGroove" target="_blank" rel="noopener">
                        <div class="card-icon">${ICONS.github}</div>
                        <div>
                            <h3>GitHub</h3>
                            <p>View the project here</p>
                        </div>
                        <span class="card-arrow">${ICONS.arrow}</span>
                    </a>
                </div>
            `;
            break;

        case 'library':
            mainContent.innerHTML = `<h1>Music Library</h1><div class="gallery" id="gallery-container"></div>`;
            filteredTracks = tracksData.slice();
            loadGallery();
            break;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- NAVIGATION ----------
document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        loadPage(link.dataset.page);
        closeMenu();
    });
});

const navLinksContainer = document.getElementById('navLinks');

function closeMenu() {
    navLinksContainer?.classList.remove('show-nav');
    if (menuToggle) {
        menuToggle.innerHTML = ICONS.menu;
        menuToggle.setAttribute('aria-expanded', 'false');
    }
}

menuToggle?.addEventListener('click', () => {
    const open = navLinksContainer.classList.toggle('show-nav');
    menuToggle.innerHTML = open ? ICONS.close : ICONS.menu;
    menuToggle.setAttribute('aria-expanded', String(open));
});

// ---------- THEME (system preference + manual choice) ----------
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme(isDark) {
    root.classList.toggle('dark-mode', isDark);
    if (themeToggle) {
        themeToggle.innerHTML = isDark ? ICONS.sun : ICONS.moon;
        themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        themeToggle.title = isDark ? 'Light mode' : 'Dark mode';
    }
}

const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme ? savedTheme === 'dark' : darkQuery.matches);

// follow the OS live, unless the user picked a theme manually
darkQuery.addEventListener?.('change', (e) => {
    if (!localStorage.getItem('theme')) applyTheme(e.matches);
});

themeToggle?.addEventListener('click', () => {
    const isDark = !root.classList.contains('dark-mode');
    applyTheme(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ---------- MEDIA SESSION (lock screen, headphones, media keys) ----------
function setupMediaSession() {
    if (!('mediaSession' in navigator)) return;
    const handlers = {
        play: () => player.play(),
        pause: () => player.pause(),
        previoustrack: () => prevBtn?.click(),
        nexttrack: () => nextBtn?.click(),
        seekbackward: (d) => { player.currentTime = Math.max(0, player.currentTime - (d.seekOffset || 10)); },
        seekforward: (d) => { player.currentTime = Math.min(player.duration || 0, player.currentTime + (d.seekOffset || 10)); },
        seekto: (d) => { if (d.seekTime != null) player.currentTime = d.seekTime; },
        stop: () => player.pause(),
    };
    for (const [action, handler] of Object.entries(handlers)) {
        try { navigator.mediaSession.setActionHandler(action, handler); } catch { /* unsupported action */ }
    }
}

function updateMediaSession(track) {
    if (!('mediaSession' in navigator) || !track) return;
    const cat = CATEGORIES[track.type];
    const artwork = new URL(track.img, location.href).href;
    try {
        navigator.mediaSession.metadata = new MediaMetadata({
            title: track.name,
            artist: 'SilentGroove',
            album: cat ? cat.label : '',
            artwork: [
                { src: artwork, sizes: '512x512' },
                { src: new URL('logo/pwa-512.png', location.href).href, sizes: '512x512', type: 'image/png' },
            ],
        });
    } catch { /* MediaMetadata unsupported */ }
}

function updatePositionState() {
    if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return;
    if (!isFinite(player.duration) || player.duration <= 0) return;
    try {
        navigator.mediaSession.setPositionState({
            duration: player.duration,
            playbackRate: player.playbackRate,
            position: Math.min(player.currentTime, player.duration),
        });
    } catch { /* ignore */ }
}

// ---------- PLAYER EXTRA BUTTONS ----------
favBtn?.addEventListener('click', () => toggleFavorite(currentSrc));
focusBtn?.addEventListener('click', () => openFocus());
playerThumbnail?.addEventListener('click', () => openFocus());

// ---------- FOCUS MODE (full screen) ----------
let clockTimer = null;

function isFocusOpen() {
    return focusMode && !focusMode.hidden;
}

function updateClock() {
    const now = new Date();
    const clock = document.getElementById('focusClock');
    const date = document.getElementById('focusDate');
    if (clock) clock.textContent = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
    if (date) date.textContent = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
}

function updateFocusContent() {
    if (!focusMode) return;
    const track = tracksData.find(t => t.src === currentSrc);
    const cover = document.getElementById('focusCover');
    const bg = focusMode.querySelector('.focus-bg');
    const title = document.getElementById('focusTitle');
    const sub = document.getElementById('focusSub');
    if (!track) return;
    const cat = CATEGORIES[track.type];
    if (cover) { cover.src = track.img; cover.alt = track.name; }
    if (bg) bg.style.backgroundImage = `url("${encodeURI(track.img)}")`;
    if (title) title.textContent = track.name;
    if (sub) sub.textContent = cat ? `${cat.emoji} ${cat.label}` : '';
    refreshTimeDisplay();
}

function openFocus() {
    if (!focusMode || !currentSrc) return;
    updateFocusContent();
    updateClock();
    updatePlayIcon();
    focusMode.hidden = false;
    body.classList.add('focus-open');
    clearInterval(clockTimer);
    clockTimer = setInterval(updateClock, 1000);
    if (document.fullscreenEnabled && !document.fullscreenElement) {
        root.requestFullscreen?.().catch(() => {});
    }
}

function closeFocus() {
    if (!focusMode) return;
    focusMode.hidden = true;
    body.classList.remove('focus-open');
    clearInterval(clockTimer);
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
}

// leaving full screen with Esc also closes focus mode
document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && isFocusOpen()) closeFocus();
});

document.getElementById('focusClose')?.addEventListener('click', closeFocus);
document.getElementById('focusPlay')?.addEventListener('click', () => playPauseBtn?.click());
document.getElementById('focusPrev')?.addEventListener('click', () => prevBtn?.click());
document.getElementById('focusNext')?.addEventListener('click', () => nextBtn?.click());

// ---------- PWA (installable app + offline shell) ----------
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    });
}

let deferredInstall = null;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstall = e;
    if (installBtn) installBtn.hidden = false;
});

installBtn?.addEventListener('click', async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    await deferredInstall.userChoice.catch(() => {});
    deferredInstall = null;
    installBtn.hidden = true;
});

window.addEventListener('appinstalled', () => {
    if (installBtn) installBtn.hidden = true;
});

// ---------- KEYBOARD SHORTCUTS ----------
document.addEventListener('keydown', (e) => {
    // Ignore shortcuts while typing in a text field
    const el = document.activeElement;
    const isTyping = el && (
        el.tagName === 'TEXTAREA' || el.isContentEditable ||
        (el.tagName === 'INPUT' && !['range', 'button', 'checkbox'].includes(el.type))
    );
    if (isTyping) {
        if (e.key === 'Escape') el.blur();
        return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    const key = e.key.toLowerCase();

    if (key === 'escape' && isFocusOpen()) {
        closeFocus();
        return;
    }

    switch (key) {
        case ' ':
            e.preventDefault();
            playPauseBtn?.click();
            break;
        case 'arrowright':
            e.preventDefault();
            nextBtn?.click();
            break;
        case 'arrowleft':
            e.preventDefault();
            prevBtn?.click();
            break;
        case 'm':
            muteBtn?.click();
            break;
        case 's':
            shuffleBtn?.click();
            break;
        case 'l':
            toggleFavorite(currentSrc);
            break;
        case 'f':
            if (isFocusOpen()) closeFocus(); else openFocus();
            break;
    }
});

// ---------- INIT ----------
if (playPauseBtn) playPauseBtn.innerHTML = ICONS.play;
if (prevBtn) prevBtn.innerHTML = ICONS.prev;
if (nextBtn) nextBtn.innerHTML = ICONS.next;
if (menuToggle) menuToggle.innerHTML = ICONS.menu;
if (favBtn) favBtn.innerHTML = ICONS.heart;
if (focusBtn) focusBtn.innerHTML = ICONS.expand;
if (installBtn) installBtn.innerHTML = ICONS.install;
updateMuteIcon();
updateShuffleIcon();
setupMediaSession();
loadPage('home');
hidePlayerBar(); // hide until a track is played

// restore the last track (paused, at its saved position)
const lastSrc = localStorage.getItem('sg_last');
if (lastSrc && tracksData.some(t => t.src === lastSrc)) {
    playTrack(lastSrc, { autoplay: false });
}
