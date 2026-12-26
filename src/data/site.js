// What the navigation bar's Videos and Contact entries show, in the app and on the study pages.
export const CONTACT = 'jamscoot22@gmail.com'; // public: shown on every page

// Newest first. `src` and `poster` are paths under public/.
export const VIDEOS = [
  {
    id: 'introduction',
    title: 'Eight civilisations, one timeline',
    summary: 'An introduction to everything Timelines does: travel through time, open a painted scene, compare the rival accounts and their sources, follow the trade routes, light up a theme, choose your own lanes, and study it all.',
    note: '1 minute 20 seconds, with music and on-screen captions',
    src: 'trailer/timelines-introduction.mp4',
    poster: 'trailer/introduction-poster.jpg',
    file: 'timelines-introduction.mp4',
    width: 1920,
    height: 1080,
    duration: 'PT1M20S',
    published: '2026-12-26',
  },
  {
    id: 'trailer',
    title: 'See history happen side by side',
    summary: 'Pull yourself through the ages, step inside the paintings, and discover what the rest of the world was doing at the same moment.',
    note: '68 seconds, with music and on-screen captions',
    src: 'trailer/timelines-trailer.mp4?v=3',
    poster: 'trailer/poster.jpg?v=3',
    file: 'timelines-trailer.mp4',
    width: 1080,
    height: 1920,
    duration: 'PT1M8S',
    published: '2026-12-24',
  },
];
