export const albums = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "Aurora Sync",
    cover: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    songs: [
      { id: 1, title: "Electric Hearts", duration: "3:45" },
      { id: 2, title: "Digital Lights", duration: "4:12" },
      { id: 3, title: "Synthetic Love", duration: "3:28" }
    ]
  },
  {
    id: 2,
    title: "Cyber Waves",
    artist: "Neon Knights",
    cover: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    songs: [
      { id: 1, title: "Wave Rider", duration: "3:55" },
      { id: 2, title: "Cyber Highway", duration: "4:33" },
      { id: 3, title: "Digital Storm", duration: "3:12" }
    ]
  },
  {
    id: 3,
    title: "Midnight Echo",
    artist: "Luna Collective",
    cover: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    songs: [
      { id: 1, title: "Echoing Pulse", duration: "4:02" },
      { id: 2, title: "Midnight Run", duration: "3:38" },
      { id: 3, title: "Silent Echo", duration: "3:45" }
    ]
  },
  {
    id: 4,
    title: "Vibe Sanctuary",
    artist: "Synth Masters",
    cover: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    songs: [
      { id: 1, title: "Sanctuary Vibes", duration: "3:22" },
      { id: 2, title: "Peaceful Drift", duration: "4:15" },
      { id: 3, title: "Tranquil Beats", duration: "3:50" }
    ]
  },
  {
    id: 5,
    title: "Quantum Realm",
    artist: "Tech Vortex",
    cover: "linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)",
    songs: [
      { id: 1, title: "Quantum Leap", duration: "3:33" },
      { id: 2, title: "Realm Walker", duration: "4:44" },
      { id: 3, title: "Beyond Space", duration: "3:11" }
    ]
  },
  {
    id: 6,
    title: "Aurora Nights",
    artist: "Cosmic Dreams",
    cover: "linear-gradient(135deg, #667eea 0%, #f093fb 100%)",
    songs: [
      { id: 1, title: "Northern Lights", duration: "3:41" },
      { id: 2, title: "Night Sky", duration: "4:08" },
      { id: 3, title: "Dreaming Stars", duration: "3:25" }
    ]
  }
];

export const playlists = [
  { id: "recent", name: "Recently Played", icon: "🕐" },
  { id: "liked", name: "Liked Songs", icon: "❤️" },
  { id: "trending", name: "Trending Now", icon: "🔥" }
];

export const defaultSong = {
  id: 1,
  title: "Electric Hearts",
  artist: "Aurora Sync",
  duration: 225,
  cover: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
};
