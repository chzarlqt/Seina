class DLLNode {
  constructor(song) {
    this.song = song;
    this.prev = null;
    this.next = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.current = null;
    this.size = 0;
  }

  append(song) {
    const newNode = new DLLNode(song);
    if (!this.head) {
      this.head = this.tail = this.current = newNode;
    } else {
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.size++;
    return newNode;
  }

  moveNext() {
    if (this.current && this.current.next) {
      this.current = this.current.next;
      return this.current.song;
    }
    return null;
  }

  movePrev() {
    if (this.current && this.current.prev) {
      this.current = this.current.prev;
      return this.current.song;
    }
    return null;
  }

  setCurrentById(id) {
    let temp = this.head;
    while (temp) {
      if (temp.song.id === id) {
        this.current = temp;
        return temp.song;
      }
      temp = temp.next;
    }
    return null;
  }

  toArray() {
    const arr = [];
    let temp = this.head;
    while (temp) {
      arr.push(temp.song);
      temp = temp.next;
    }
    return arr;
  }

  rebuildFromArray(songs) {
    const currentId = this.current ? this.current.song.id : null;
    this.head = this.tail = this.current = null;
    this.size = 0;
    songs.forEach((s) => this.append(s));
    if (currentId) this.setCurrentById(currentId);
  }
}

class SongQueue {
  constructor() { this.items = []; }
  enqueue(song) { this.items.push(song); }
  dequeue() { return this.items.shift() || null; }
  isEmpty() { return this.items.length === 0; }
}

class HistoryStack {
  constructor() { this.items = []; }
  push(song) { this.items.push(song); }
  pop() { return this.items.pop() || null; }
  isEmpty() { return this.items.length === 0; }
}

class BSTNode {
  constructor(song) {
    this.song = song;
    this.left = null;
    this.right = null;
  }
}

class SongBST {
  constructor() { this.root = null; }

  insert(song) {
    const newNode = new BSTNode(song);
    if (!this.root) { this.root = newNode; return; }
    let curr = this.root;
    while (true) {
      if (song.title.toLowerCase() < curr.song.title.toLowerCase()) {
        if (!curr.left) { curr.left = newNode; break; }
        curr = curr.left;
      } else {
        if (!curr.right) { curr.right = newNode; break; }
        curr = curr.right;
      }
    }
  }

  inOrderTraversal(node = this.root, result = []) {
    if (!node) return result;
    this.inOrderTraversal(node.left, result);
    result.push(node.song);
    this.inOrderTraversal(node.right, result);
    return result;
  }
}


// 2. SONG DATASET & VISUAL CD PLAYLISTS


const sampleSongs = [
  {
    id: 1,
    title: "Midnight Drive",
    artist: "Synthwave Collective",
    mood: "Late Night",
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500&q=80",
    recommended: true,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Chrome Reflections",
    artist: "Velvet Static",
    mood: "Minimalist",
    cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80",
    recommended: true,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Cyberpunk Rain",
    artist: "Neon Pulse",
    mood: "Deep Focus",
    cover: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=500&q=80",
    recommended: true,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: 4,
    title: "Golden Hour",
    artist: "Lo-Fi Chill",
    mood: "Ambient",
    cover: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=500&q=80",
    recommended: true,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    id: 5,
    title: "Acoustic Breeze",
    artist: "Benjamin Tissot",
    mood: "Calm",
    cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500&q=80",
    recommended: false,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  }
];

const visualPlaylists = [
  {
    id: "after-hours",
    name: "After Hours Chrome",
    subtitle: "Late night synth & velvet bass",
    cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80",
    songIds: [1, 2, 3]
  },
  {
    id: "crimson-echo",
    name: "Crimson Echo",
    subtitle: "Moody atmospheric sessions",
    cover: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=600&q=80",
    songIds: [3, 1, 4]
  },
  {
    id: "golden-analog",
    name: "Golden Analog",
    subtitle: "Warm vinyl & mellow acoustics",
    cover: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&q=80",
    songIds: [4, 5, 2]
  },
  {
    id: "monochrome-soul",
    name: "Monochrome Soul",
    subtitle: "Minimalist focus & clean tones",
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=600&q=80",
    songIds: [2, 4, 5]
  }
];

const playlistDLL = new DoublyLinkedList();
const upNextQueue = new SongQueue();
const historyStack = new HistoryStack();
const songHashMap = new Map();
const libraryBST = new SongBST();

let activeSong = null;

sampleSongs.forEach((song) => {
  playlistDLL.append(song);
  songHashMap.set(song.title.toLowerCase(), song);
  libraryBST.insert(song);
});


// 3. PLAYBACK CONTROLLER


const audioPlayer = document.getElementById("audioPlayer");
const statusLog = document.getElementById("statusLog");
const turntable = document.getElementById("turntable");

function updateStatus(message) {
  statusLog.textContent = message;
}

function playSong(song, recordHistory = true) {
  if (!song) return;
  const isTrackChange = !activeSong || activeSong.id !== song.id;

  if (activeSong && recordHistory && isTrackChange) {
    historyStack.push(activeSong);
  }
  activeSong = song;
  playlistDLL.setCurrentById(song.id);

  document.getElementById("trackTitle").textContent = song.title;
  document.getElementById("trackArtist").textContent = song.artist;

  const vinylDisc = document.getElementById("vinylDisc");
  const vinylCover = document.getElementById("vinylCover");

  if (isTrackChange) {
    turntable.classList.remove("is-playing");
    vinylDisc.classList.add("swapping");

    setTimeout(() => {
      vinylCover.src = song.cover;
      vinylDisc.classList.remove("swapping");
      audioPlayer.src = song.url;
      audioPlayer.play();
    }, 260);
  } else {
    vinylCover.src = song.cover;
    audioPlayer.play();
  }

  renderAll();
}

function handleNext() {
  if (!upNextQueue.isEmpty()) {
    const queuedSong = upNextQueue.dequeue();
    updateStatus(`Playing next in queue: "${queuedSong.title}"`);
    playSong(queuedSong);
    return;
  }
  const nextSong = playlistDLL.moveNext();
  if (nextSong) {
    updateStatus(`Now spinning "${nextSong.title}" by ${nextSong.artist}`);
    playSong(nextSong);
  } else {
    updateStatus("Reached the end of the current playlist.");
  }
}

function handlePrev() {
  const prevSong = playlistDLL.movePrev();
  if (prevSong) {
    updateStatus(`Returned to "${prevSong.title}" by ${prevSong.artist}`);
    playSong(prevSong);
  } else {
    updateStatus("Already at the first track.");
  }
}

function handleShuffle() {
  const arr = playlistDLL.toArray();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  playlistDLL.rebuildFromArray(arr);
  updateStatus("Shuffled playlist order.");
  renderAll(arr);
}


// 4. UI RENDERING


function renderRecommendations() {
  const recGrid = document.getElementById("recommendationsGrid");
  const recs = sampleSongs.filter((s) => s.recommended);

  recGrid.innerHTML = recs.map((song) => `
    <div class="rec-card">
      <div>
        <div class="rec-art">
          <img src="${song.cover}" alt="${song.title}" />
        </div>
        <div class="rec-info" style="margin-top: 0.9rem;">
          <h4>${song.title}</h4>
          <p>${song.artist}</p>
          <span class="rec-tag">${song.mood}</span>
        </div>
      </div>
      <div class="rec-actions">
        <button class="chrome-btn" style="flex:1;" onclick="playAndScroll(${song.id})">▶ Play</button>
        <button class="secondary" onclick="queueById(${song.id})">+ Queue</button>
      </div>
    </div>
  `).join("");
}

function renderCDPlaylists() {
  const cdGrid = document.getElementById("cdPlaylistsGrid");

  cdGrid.innerHTML = visualPlaylists.map((pl) => `
    <div class="cd-card" onclick="loadPlaylist('${pl.id}')">
      <div class="jewel-case">
        <div class="jewel-spine"></div>
        <div class="cd-disc">
          <img src="${pl.cover}" alt="${pl.name}" />
          <div class="cd-sheen"></div>
          <div class="cd-center-ring">
            <div class="cd-center-hole"></div>
          </div>
        </div>
        <div class="jewel-glare"></div>
      </div>
      <div class="cd-meta">
        <div>
          <h4>${pl.name}</h4>
          <p>${pl.subtitle} • ${pl.songIds.length} tracks</p>
        </div>
        <button class="chrome-btn small">▶ Spin CD</button>
      </div>
    </div>
  `).join("");
}

function renderPlaylistSongSelector() {
  const container = document.getElementById("songCheckboxes");
  if (!container) return;
  container.innerHTML = sampleSongs.map((s) => `
    <label class="song-pill">
      <input type="checkbox" value="${s.id}" />
      <span>${s.title}</span>
    </label>
  `).join("");
}

function renderAll(customList = null) {
  const songsToShow = customList || playlistDLL.toArray();

  const libraryEl = document.getElementById("libraryList");
  libraryEl.innerHTML = "";
  songsToShow.forEach((song) => {
    const li = document.createElement("li");
    li.className = `song-item ${activeSong && activeSong.id === song.id ? "active" : ""}`;
    li.innerHTML = `
      <div class="song-meta">
        <strong>${song.title}</strong>
        <span>${song.artist}</span>
      </div>
      <div class="song-actions">
        <button class="chrome-btn small" onclick="playById(${song.id})">Play</button>
        <button class="secondary small" onclick="queueById(${song.id})">+ Queue</button>
      </div>
    `;
    libraryEl.appendChild(li);
  });

  const queueEl = document.getElementById("queueList");
  queueEl.innerHTML = upNextQueue.items.length
    ? upNextQueue.items.map((s, idx) => `<li class="song-item"><span>${idx + 1}. ${s.title}</span></li>`).join("")
    : `<li class="song-item"><span style="color:var(--muted)">Queue is empty</span></li>`;

  const historyEl = document.getElementById("historyList");
  historyEl.innerHTML = historyStack.items.length
    ? [...historyStack.items].reverse().map((s) => `<li class="song-item"><span>${s.title}</span></li>`).join("")
    : `<li class="song-item"><span style="color:var(--muted)">No tracks played yet</span></li>`;

  renderPlaylistSongSelector();
}

// 5. INTERACTIONS & EVENT LISTENERS


window.playById = (id) => {
  const song = sampleSongs.find((s) => s.id === id);
  updateStatus(`Now spinning "${song.title}" by ${song.artist}`);
  playSong(song);
};

window.playAndScroll = (id) => {
  window.playById(id);
  document.getElementById("vinyl-studio").scrollIntoView({ behavior: "smooth" });
};

window.queueById = (id) => {
  const song = sampleSongs.find((s) => s.id === id);
  upNextQueue.enqueue(song);
  updateStatus(`Added "${song.title}" to Up Next.`);
  renderAll();
};

window.loadPlaylist = (playlistId) => {
  const pl = visualPlaylists.find((p) => p.id === playlistId);
  if (!pl) return;
  const tracks = pl.songIds.map((id) => sampleSongs.find((s) => s.id === id)).filter(Boolean);
  if (!tracks.length) return;

  playlistDLL.rebuildFromArray(tracks);
  document.getElementById("libraryCountTag").textContent = pl.name;
  updateStatus(`Loaded CD "${pl.name}" (${tracks.length} tracks).`);
  playSong(tracks[0]);
  document.getElementById("vinyl-studio").scrollIntoView({ behavior: "smooth" });
};

document.getElementById("createPlaylistBtn").addEventListener("click", () => {
  const nameInput = document.getElementById("newPlaylistName");
  const subInput = document.getElementById("newPlaylistSub");
  const checkedIds = Array.from(document.querySelectorAll("#songCheckboxes input:checked"))
    .map((cb) => Number(cb.value));

  if (!nameInput.value.trim() || checkedIds.length === 0) {
    updateStatus("Enter a playlist name and select at least one song.");
    return;
  }

  const firstSong = sampleSongs.find((s) => s.id === checkedIds[0]);
  const newCD = {
    id: "cd-" + Date.now(),
    name: nameInput.value.trim(),
    subtitle: subInput.value.trim() || "Custom CD Mix",
    cover: firstSong ? firstSong.cover : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80",
    songIds: checkedIds
  };

  visualPlaylists.push(newCD);
  renderCDPlaylists();
  nameInput.value = "";
  subInput.value = "";
  renderPlaylistSongSelector();
  window.loadPlaylist(newCD.id);
});

document.getElementById("resetLibraryBtn").addEventListener("click", () => {
  playlistDLL.rebuildFromArray(sampleSongs);
  document.getElementById("libraryCountTag").textContent = "All Songs";
  updateStatus("Restored full track library.");
  renderAll();
  document.getElementById("manager").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("playAllRecsBtn").addEventListener("click", () => {
  const recs = sampleSongs.filter((s) => s.recommended);
  if (!recs.length) return;
  recs.slice(1).forEach((s) => upNextQueue.enqueue(s));
  updateStatus(`Queued ${recs.length} recommended tracks.`);
  window.playAndScroll(recs[0].id);
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  const query = e.target.value.trim().toLowerCase();
  if (!query) { renderAll(); return; }
  if (songHashMap.has(query)) {
    renderAll([songHashMap.get(query)]);
  } else {
    const filtered = sampleSongs.filter((s) => s.title.toLowerCase().includes(query));
    renderAll(filtered);
  }
});

document.getElementById("sortBtn").addEventListener("click", () => {
  const sorted = libraryBST.inOrderTraversal();
  updateStatus("Sorted library alphabetically (A–Z).");
  renderAll(sorted);
});

document.getElementById("undoHistoryBtn").addEventListener("click", () => {
  const lastSong = historyStack.pop();
  if (lastSong) {
    updateStatus(`Restored "${lastSong.title}" from listening history.`);
    playSong(lastSong, false);
  } else {
    updateStatus("No earlier tracks in listening history.");
  }
});

document.getElementById("mp3Upload").addEventListener("change", (e) => {
  const files = Array.from(e.target.files);
  if (!files.length) return;

  files.forEach((file) => {
    const cleanTitle = file.name.replace(/\.[^/.]+$/, "");
    const newSong = {
      id: Date.now() + Math.random(),
      title: cleanTitle,
      artist: "Local Track",
      mood: "Uploaded",
      cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&q=80",
      recommended: false,
      url: URL.createObjectURL(file)
    };

    sampleSongs.push(newSong);
    playlistDLL.append(newSong);
    songHashMap.set(newSong.title.toLowerCase(), newSong);
    libraryBST.insert(newSong);
  });

  updateStatus(`Added ${files.length} local track(s) to your library.`);
  renderAll();
});

document.getElementById("nextBtn").addEventListener("click", handleNext);
document.getElementById("prevBtn").addEventListener("click", handlePrev);
document.getElementById("shuffleBtn").addEventListener("click", handleShuffle);
document.getElementById("playPauseBtn").addEventListener("click", () => {
  if (!activeSong) playSong(playlistDLL.head.song);
  else audioPlayer.paused ? audioPlayer.play() : audioPlayer.pause();
});

// Tactile Tonearm & Vinyl Tap Interaction
turntable.addEventListener("click", () => {
  if (!activeSong) {
    playSong(playlistDLL.head.song);
    updateStatus("Tonearm engaged — spinning first track.");
    return;
  }

  if (audioPlayer.paused) {
    audioPlayer.play();
    updateStatus(`Resumed "${activeSong.title}".`);
  } else {
    audioPlayer.pause();
    updateStatus(`Paused "${activeSong.title}".`);
  }
});

audioPlayer.addEventListener("play", () => {
  turntable.classList.add("is-playing");
});

audioPlayer.addEventListener("pause", () => {
  turntable.classList.remove("is-playing");
});

audioPlayer.addEventListener("ended", () => {
  turntable.classList.remove("is-playing");
  handleNext();
});


// Initial Render
renderRecommendations();
renderCDPlaylists();
renderAll();

// 6. GLOBAL MULTI-ARTIST MUSIC CATALOG API


async function searchGlobalCatalog(query, appendToLibrary = false, limit = 10) {
  try {
    updateStatus(`Searching global catalog for "${query}"...`);
    const response = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=${limit}`
    );
    const data = await response.json();

    const fetchedSongs = data.results
      .filter((item) => item.previewUrl)
      .map((item, index) => ({
        id: item.trackId || Date.now() + index,
        title: item.trackName,
        artist: item.artistName,
        mood: item.primaryGenreName || "Top Hit",
        cover: item.artworkUrl100.replace("100x100bb", "600x600bb"),
        recommended: true,
        url: item.previewUrl
      }));

    if (!fetchedSongs.length) {
      updateStatus(`No playable tracks found for "${query}".`);
      return [];
    }

    if (!appendToLibrary) {
      sampleSongs.length = 0;
      playlistDLL.head = playlistDLL.tail = playlistDLL.current = null;
      playlistDLL.size = 0;
      songHashMap.clear();
      libraryBST.root = null;
    }

    fetchedSongs.forEach((song) => {
      if (!songHashMap.has(song.title.toLowerCase())) {
        sampleSongs.push(song);
        playlistDLL.append(song);
        songHashMap.set(song.title.toLowerCase(), song);
        libraryBST.insert(song);
      }
    });

    document.getElementById("libraryCountTag").textContent = `${sampleSongs.length} Songs`;
    renderRecommendations();
    renderAll();
    updateStatus(`Loaded "${query}" (${sampleSongs.length} total tracks in catalog).`);
    return fetchedSongs;
  } catch (err) {
    updateStatus("Could not connect to music catalog. Showing offline tracks.");
    return [];
  }
}

// Load a diverse Spotify-style mix of major global artists on startup
async function loadGlobalHitsMix() {
  const topArtists = [
    "The Weeknd",
    "SZA",
    "Taylor Swift",
    "Billie Eilish",
    "Daniel Caesar",
    "Drake",
    "Ariana Grande",
    "Arijit Singh"
  ];

  updateStatus("Loading global top hits across major artists...");

  // Clear initial placeholder songs
  sampleSongs.length = 0;
  playlistDLL.head = playlistDLL.tail = playlistDLL.current = null;
  playlistDLL.size = 0;
  songHashMap.clear();
  libraryBST.root = null;

  // Fetch top 2 songs from each major artist in parallel
  const results = await Promise.all(
    topArtists.map((artist) =>
      fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(artist)}&media=music&entity=song&limit=2`)
        .then((res) => res.json())
        .catch(() => ({ results: [] }))
    )
  );

  let allTracks = [];
  results.forEach((data) => {
    const valid = (data.results || [])
      .filter((item) => item.previewUrl)
      .map((item, idx) => ({
        id: item.trackId || Date.now() + Math.random(),
        title: item.trackName,
        artist: item.artistName,
        mood: item.primaryGenreName || "Global Hit",
        cover: item.artworkUrl100.replace("100x100bb", "600x600bb"),
        recommended: idx === 0, // Feature 1 top track per artist in Recommendations
        url: item.previewUrl
      }));
    allTracks = allTracks.concat(valid);
  });

  if (allTracks.length) {
    allTracks.forEach((song) => {
      sampleSongs.push(song);
      playlistDLL.append(song);
      songHashMap.set(song.title.toLowerCase(), song);
      libraryBST.insert(song);
    });

    // Populate the 4 CD jewel-case playlists with real multi-artist mixes
    if (visualPlaylists[0]) {
      visualPlaylists[0].songIds = allTracks.slice(0, 4).map((s) => s.id);
      visualPlaylists[0].cover = allTracks[0].cover;
    }
    if (visualPlaylists[1] && allTracks.length >= 8) {
      visualPlaylists[1].songIds = allTracks.slice(4, 8).map((s) => s.id);
      visualPlaylists[1].cover = allTracks[4].cover;
    }
    if (visualPlaylists[2] && allTracks.length >= 12) {
      visualPlaylists[2].songIds = allTracks.slice(8, 12).map((s) => s.id);
      visualPlaylists[2].cover = allTracks[8].cover;
    }
    if (visualPlaylists[3] && allTracks.length >= 16) {
      visualPlaylists[3].songIds = allTracks.slice(12, 16).map((s) => s.id);
      visualPlaylists[3].cover = allTracks[12].cover;
    }

    document.getElementById("libraryCountTag").textContent = `${sampleSongs.length} Global Hits`;
    renderRecommendations();
    renderCDPlaylists();
    renderAll();
    updateStatus(`Loaded ${sampleSongs.length} global tracks. Type any artist or song in Search and press Enter!`);
  }
}

// Press Enter in the search box to search ANY song or artist in the world
document.getElementById("searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.value.trim()) {
    searchGlobalCatalog(e.target.value.trim(), false, 12);
  }
});

// Start with the multi-artist global mix
loadGlobalHitsMix();

// 7. USER LOGIN & SIGN UP SYSTEM


const authModal = document.getElementById("authModal");
const authOpenBtn = document.getElementById("authOpenBtn");
const authCloseBtn = document.getElementById("authCloseBtn");
const loginTabBtn = document.getElementById("loginTabBtn");
const signupTabBtn = document.getElementById("signupTabBtn");
const nameFieldGroup = document.getElementById("nameFieldGroup");
const authForm = document.getElementById("authForm");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const authSubtitle = document.getElementById("authSubtitle");
const authError = document.getElementById("authError");
const userGreeting = document.getElementById("userGreeting");

let isSignupMode = false;

function getStoredUsers() {
  return JSON.parse(localStorage.getItem("seina_users") || "[]");
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("seina_active_user") || "null");
}

function updateAuthUI() {
  const user = getCurrentUser();
  if (user) {
    userGreeting.textContent = `Hi, ${user.name}`;
    authOpenBtn.textContent = "Logout";
    authOpenBtn.classList.remove("chrome-btn");
    authOpenBtn.classList.add("secondary");
  } else {
    userGreeting.textContent = "";
    authOpenBtn.textContent = "Sign In";
    authOpenBtn.classList.add("chrome-btn");
    authOpenBtn.classList.remove("secondary");
  }
}

function switchAuthMode(signup) {
  isSignupMode = signup;
  authError.textContent = "";
  if (signup) {
    signupTabBtn.classList.add("active");
    loginTabBtn.classList.remove("active");
    nameFieldGroup.classList.remove("hidden");
    authSubmitBtn.textContent = "Create Account";
    authSubtitle.textContent = "Create your SEINA profile to save playlists";
  } else {
    loginTabBtn.classList.add("active");
    signupTabBtn.classList.remove("active");
    nameFieldGroup.classList.add("hidden");
    authSubmitBtn.textContent = "Sign In";
    authSubtitle.textContent = "Sign in to access your personal vinyl & CD archive";
  }
}

authOpenBtn.addEventListener("click", () => {
  const user = getCurrentUser();
  if (user) {
    localStorage.removeItem("seina_active_user");
    updateAuthUI();
    updateStatus("Signed out of your SEINA account.");
  } else {
    switchAuthMode(false);
    authModal.classList.remove("hidden");
  }
});

authCloseBtn.addEventListener("click", () => authModal.classList.add("hidden"));
authModal.addEventListener("click", (e) => {
  if (e.target === authModal) authModal.classList.add("hidden");
});

loginTabBtn.addEventListener("click", () => switchAuthMode(false));
signupTabBtn.addEventListener("click", () => switchAuthMode(true));

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("authName").value.trim();
  const email = document.getElementById("authEmail").value.trim().toLowerCase();
  const password = document.getElementById("authPassword").value;
  const users = getStoredUsers();

  if (isSignupMode) {
    if (!name) {
      authError.textContent = "Please enter your name.";
      return;
    }
    if (users.some((u) => u.email === email)) {
      authError.textContent = "An account with this email already exists.";
      return;
    }
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("seina_users", JSON.stringify(users));
    localStorage.setItem("seina_active_user", JSON.stringify(newUser));
    authModal.classList.add("hidden");
    authForm.reset();
    updateAuthUI();
    updateStatus(`Welcome to SEINA, ${name}!`);
  } else {
    const matched = users.find((u) => u.email === email && u.password === password);
    if (!matched) {
      authError.textContent = "Invalid email or password.";
      return;
    }
    localStorage.setItem("seina_active_user", JSON.stringify(matched));
    authModal.classList.add("hidden");
    authForm.reset();
    updateAuthUI();
    updateStatus(`Welcome back, ${matched.name}.`);
  }
});

// Initialize account state on page load
updateAuthUI();
// ==========================================
// 8. SAVE & LOAD USER CD PLAYLISTS PER ACCOUNT
// ==========================================

const defaultPlaylists = JSON.parse(JSON.stringify(visualPlaylists));

function getPlaylistStorageKey() {
  const user = getCurrentUser();
  return user ? `seina_playlists_${user.email}` : "seina_playlists_guest";
}

function saveUserPlaylists() {
  localStorage.setItem(getPlaylistStorageKey(), JSON.stringify(visualPlaylists));
}

function loadUserPlaylists() {
  const saved = localStorage.getItem(getPlaylistStorageKey());
  visualPlaylists.length = 0;
  if (saved) {
    JSON.parse(saved).forEach((pl) => visualPlaylists.push(pl));
  } else {
    defaultPlaylists.forEach((pl) => visualPlaylists.push({ ...pl }));
  }
  renderCDPlaylists();
}

// Auto-save whenever a new CD playlist is created
document.getElementById("createPlaylistBtn").addEventListener("click", () => {
  setTimeout(saveUserPlaylists, 50);
});

// Reload that specific user's playlists on Login / Logout
const origUpdateAuthUI = updateAuthUI;
updateAuthUI = function () {
  origUpdateAuthUI();
  loadUserPlaylists();
};

// Load saved playlists on initial page open
loadUserPlaylists();

