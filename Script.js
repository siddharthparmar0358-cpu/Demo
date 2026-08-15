// ==========================================
// 🎵 PLAYLIST
// ==========================================

const songs = [

  {
    title: "Zara Sa",
    artist: "Jannat",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },

  {
    title: "Hale Dil",
    artist: "Murder 2",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },

  {
    title: "Phir Mohabbat",
    artist: "Murder 2",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },

  {
    title: "Tu Hi Haqeeqat",
    artist: "Tum Mile",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },

  {
    title: "Dil Ibaadat",
    artist: "Tum Mile",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },

  {
    title: "Toh Phir Aao",
    artist: "Awarapan",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  },

  {
    title: "Woh Lamhe",
    artist: "Zeher",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
  },

  {
    title: "Agar Tum Mil Jao",
    artist: "Zeher",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  },

  {
    title: "Tu Hi Meri Shab Hai",
    artist: "Gangster",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
  },

  {
    title: "Teri Yaadon Mein",
    artist: "The Killer",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
  },

  {
    title: "Deewana Kar Raha Hai",
    artist: "Raaz 3",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"
  },

  {
    title: "Lo Maan Liya",
    artist: "Raaz Reboot",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
  },

  {
    title: "Jo Bheji Thi Duaa",
    artist: "Shanghai",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3"
  },

  {
    title: "Pee Loon",
    artist: "Once Upon A Time In Mumbaai",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3"
  },

  {
    title: "Ishq Sufiyana",
    artist: "The Dirty Picture",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3"
  }

];


// ==========================================
// ELEMENTS
// ==========================================

const audio = document.getElementById("audio");
const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");
const progress = document.getElementById("progress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const playBtn = document.getElementById("playBtn");
const controlBtn = document.getElementById("controlBtn");

const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");

const introPlay = document.getElementById("introPlay");
const playlist = document.getElementById("playlist");

const commentInput =
  document.getElementById("commentInput");

const commentBtn =
  document.getElementById("commentBtn");

const commentsList =
  document.getElementById("commentsList");

const charCount =
  document.getElementById("charCount");


let currentSong = 0;


// ==========================================
// LOAD SONG
// ==========================================

function loadSong(index) {

  currentSong = index;

  const song = songs[currentSong];

  songTitle.textContent = song.title;

  songArtist.textContent =
    song.artist + " ♡";

  audio.src = song.src;

  audio.load();

  progress.value = 0;

  currentTime.textContent = "0:00";

  duration.textContent = "0:00";

  updateActiveSong();
}


// ==========================================
// PLAY
// ==========================================

async function playSong() {

  try {

    await audio.play();

    setPlaying(true);

  } catch (error) {

    console.error(
      "Audio playback error:",
      error
    );

  }

}


// ==========================================
// PAUSE
// ==========================================

function pauseSong() {

  audio.pause();

  setPlaying(false);

}


// ==========================================
// PLAY / PAUSE UI
// ==========================================

function setPlaying(isPlaying) {

  if (isPlaying) {

    playBtn.textContent = "Ⅱ";

    controlBtn.textContent = "Ⅱ";

    document.body.classList.add(
      "playing"
    );

  } else {

    playBtn.textContent = "▶";

    controlBtn.textContent = "▶";

    document.body.classList.remove(
      "playing"
    );

  }

}


// ==========================================
// TOGGLE
// ==========================================

function togglePlay() {

  if (audio.paused) {

    playSong();

  } else {

    pauseSong();

  }

}


// ==========================================
// NEXT
// ==========================================

function nextSong() {

  currentSong++;

  if (
    currentSong >= songs.length
  ) {

    currentSong = 0;

  }

  loadSong(currentSong);

  playSong();

}


// ==========================================
// PREVIOUS
// ==========================================

function previousSong() {

  currentSong--;

  if (currentSong < 0) {

    currentSong =
      songs.length - 1;

  }

  loadSong(currentSong);

  playSong();

}


// ==========================================
// AUTO NEXT
// ==========================================

audio.addEventListener(
  "ended",
  () => {

    nextSong();

  }
);


// ==========================================
// TIME UPDATE
// ==========================================

audio.addEventListener(
  "timeupdate",
  () => {

    if (
      !Number.isFinite(
        audio.duration
      )
    ) {

      return;

    }

    progress.value =
      (
        audio.currentTime /
        audio.duration
      ) * 100;

    currentTime.textContent =
      formatTime(
        audio.currentTime
      );

  }
);


// ==========================================
// DURATION
// ==========================================

audio.addEventListener(
  "loadedmetadata",
  () => {

    duration.textContent =
      formatTime(
        audio.duration
      );

  }
);


// ==========================================
// SEEK
// ==========================================

progress.addEventListener(
  "input",
  () => {

    if (
      !Number.isFinite(
        audio.duration
      )
    ) {

      return;

    }

    audio.currentTime =
      (
        progress.value / 100
      ) *
      audio.duration;

  }
);


// ==========================================
// FORMAT TIME
// ==========================================

function formatTime(seconds) {

  if (
    !Number.isFinite(seconds)
  ) {

    return "0:00";

  }

  const minutes =
    Math.floor(
      seconds / 60
    );

  const secondsPart =
    Math.floor(
      seconds % 60
    )
    .toString()
    .padStart(2, "0");

  return (
    minutes +
    ":" +
    secondsPart
  );

}


// ==========================================
// PLAYLIST UI
// ==========================================

function renderPlaylist() {

  playlist.innerHTML = "";

  songs.forEach(
    (song, index) => {

      const item =
        document.createElement(
          "div"
        );

      item.className =
        "song-item";

      item.innerHTML = `

        <div class="song-number">
          ${String(index + 1).padStart(2, "0")}
        </div>

        <div class="song-details">

          <strong>
            ${escapeHTML(song.title)}
          </strong>

          <small>
            ${escapeHTML(song.artist)}
          </small>

        </div>

        <div class="song-play">
          ▶
        </div>

      `;

      item.addEventListener(
        "click",
        () => {

          loadSong(index);

          playSong();

        }
      );

      playlist.appendChild(item);

    }
  );

}


// ==========================================
// ACTIVE SONG
// ==========================================

function updateActiveSong() {

  const items =
    document.querySelectorAll(
      ".song-item"
    );

  items.forEach(
    (item, index) => {

      item.classList.toggle(
        "active",
        index === currentSong
      );

    }
  );

}


// ==========================================
// COMMENTS
// ==========================================

function addComment() {

  const text =
    commentInput.value.trim();

  if (!text) {

    return;

  }

  const comment =
    document.createElement(
      "div"
    );

  comment.className =
    "comment";

  comment.innerHTML = `

    <div class="comment-user">
      Anonymous ♡
    </div>

    <div class="comment-text">
      ${escapeHTML(text)}
    </div>

  `;

  commentsList.prepend(
    comment
  );

  saveComments();

  commentInput.value = "";

  updateCharacterCount();

}


// ==========================================
// SAVE COMMENTS
// ==========================================

function saveComments() {

  localStorage.setItem(
    "siddharth_playlist_comments",
    commentsList.innerHTML
  );

}


// ==========================================
// LOAD COMMENTS
// ==========================================

function loadComments() {

  const saved =
    localStorage.getItem(
      "siddharth_playlist_comments"
    );

  if (saved) {

    commentsList.innerHTML =
      saved;

  }

}


// ==========================================
// CHARACTER COUNT
// ==========================================

function updateCharacterCount() {

  charCount.textContent =
    commentInput.value.length +
    " / 300";

}


// ==========================================
// SECURITY
// ==========================================

function escapeHTML(text) {

  const div =
    document.createElement(
      "div"
    );

  div.textContent = text;

  return div.innerHTML;

}


// ==========================================
// BUTTONS
// ==========================================

playBtn.addEventListener(
  "click",
  togglePlay
);

controlBtn.addEventListener(
  "click",
  togglePlay
);

previousBtn.addEventListener(
  "click",
  previousSong
);

nextBtn.addEventListener(
  "click",
  nextSong
);

introPlay.addEventListener(
  "click",
  playSong
);

commentBtn.addEventListener(
  "click",
  addComment
);

commentInput.addEventListener(
  "input",
  updateCharacterCount
);


// ==========================================
// START WEBSITE
// ==========================================

renderPlaylist();

loadSong(0);

loadComments();

updateCharacterCount();
