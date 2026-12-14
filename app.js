// ==========================================
// 1. UNDERLYING DATA STRUCTURES
// ==========================================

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

// ==========================================
// 2. SONG DATASET & VISUAL CD PLAYLISTS
// ==========================================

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

// ==========================================
// 3. PLAYBACK CONTROLLER
// ==========================================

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

// ==========================================
// 4. UI RENDERING
// ==========================================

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
// ==========================================
// 5. INTERACTIONS & EVENT LISTENERS
// ==========================================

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