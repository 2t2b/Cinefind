// Sample data so the app works with no API key. Every title here is made up.
const GENRES = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 18, name: 'Drama' },
  { id: 27, name: 'Horror' },
  { id: 9648, name: 'Mystery' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Sci-Fi' },
  { id: 53, name: 'Thriller' },
];

// id, title, year, rating, runtime, genre ids, tagline, overview
const RAW = [
  [1, 'Last Light Over Marrow Bay', 2024, 8.1, 128, [18, 53], 'Some towns keep their secrets under the tide.', 'When a lighthouse keeper vanishes, his estranged daughter returns to a fishing town that would rather she left things alone.'],
  [2, 'The Quiet Orbit', 2025, 7.8, 142, [878, 18], 'Eleven months from anyone.', 'A two-person crew on a failing relay station must decide whether to repair it or answer a signal that should not exist.'],
  [3, 'Neon Harbor', 2023, 7.2, 109, [28, 53], 'The city never sleeps. Neither does she.', 'A night-shift port inspector stumbles onto a smuggling ring run from inside the harbor authority.'],
  [4, "Aunt Dottie's Revenge", 2022, 6.9, 98, [35], 'Never skip the family reunion.', 'Three cousins try to stop their eighty-year-old aunt from settling a forty-year feud at her own birthday party.'],
  [5, 'Paper Lanterns', 2024, 8.4, 115, [10749, 18], 'Every wish costs something.', 'Two lantern makers from rival families fall in love during the week of a festival that decides their shops’ futures.'],
  [6, 'Ironwood', 2025, 7.0, 131, [28, 12], 'Cross the forest. Beat the winter.', 'A retired guide leads a convoy of strangers over a mountain pass with a storm and a bounty hunter close behind.'],
  [7, 'Small Hours', 2021, 7.6, 101, [18], 'A year of 3 a.m. phone calls.', 'A hospice night nurse and a lonely radio host become each other’s only company between midnight and dawn.'],
  [8, 'Moth & Marlowe', 2023, 8.0, 95, [16, 12], 'A very small journey.', 'A moth with a broken wing and a retired pirate crow set out to carry a letter across the whole valley.'],
  [9, 'The Hollow Floor', 2024, 6.8, 104, [27, 9648], 'Something is under the boards.', 'A couple renovating an old theater discover the stage is rebuilt every night by something that never shows itself.'],
  [10, 'Saltwater Hearts', 2022, 7.1, 112, [10749, 35], 'Second chances float.', 'Two ex-sailing partners are forced to share a boat for a coastal race neither of them wants to win.'],
  [11, 'Meridian Station', 2025, 8.3, 137, [878, 53], 'The last train leaves at dawn.', 'On a planet with a single railway, a conductor realizes the passengers boarding each day are the same people.'],
  [12, 'A Field of Borrowed Suns', 2020, 8.6, 149, [18, 12], 'The harvest is only the beginning.', 'Three generations of a farming family cross a continent to reclaim land that was never legally theirs.'],
  [13, 'Backroom Bingo', 2023, 7.4, 92, [35], 'Housey housey. High stakes.', 'A struggling community hall turns to underground bingo and accidentally upsets the wrong committee.'],
  [14, 'Cobalt Run', 2024, 6.6, 118, [28], 'Fast cars. Faster lies.', 'A getaway driver takes one last job and finds she is the one being delivered.'],
  [15, "The Lantern Keeper's Daughter", 2021, 7.9, 108, [16, 12], 'Light the way home.', 'A girl inherits her father’s lamp and learns it can guide lost things, including the ones that are not alive.'],
  [16, 'Static', 2025, 7.3, 99, [27, 53], 'Do not adjust your set.', 'A late-night broadcast begins repeating the viewers’ own living rooms back at them.'],
  [17, 'Winterlight Waltz', 2022, 6.7, 117, [10749], 'One dance. One winter.', 'A ballroom instructor and a grieving widower meet every Thursday until the studio is sold.'],
  [18, 'Kestrel Point', 2023, 7.7, 126, [9648, 53], 'Nobody leaves the island.', 'A detective on a remote island has until the next ferry to find out which of the twelve residents is lying.'],
  [19, 'Brass Monkeys', 2020, 7.0, 105, [35, 28], 'Retirement is a crime.', 'A band of former stuntmen reunite to rob a film studio that owes them decades of pay.'],
  [20, 'Beneath the Quiet Sea', 2024, 8.2, 133, [878, 12], 'The signal comes from below.', 'A deep-sea survey team follows a song to a city that has been waiting for them.'],
  [21, 'Ferrymen', 2021, 7.5, 121, [18, 9648], 'Everyone pays at the crossing.', 'On a river that divides two countries, a ferry pilot keeps a ledger of every passenger who never arrived.'],
  [22, 'Pocket Dragons', 2025, 7.2, 90, [16, 35], 'Small fire. Big trouble.', 'A shy kid adopts three pocket dragons and has until Friday to hide them from the school inspector.'],
  [23, 'The Ninth Floor', 2022, 6.9, 101, [27], 'The elevator knows.', 'A night guard counts eight floors in the building, and the elevator keeps stopping at nine.'],
  [24, 'Long Way to Lisbon', 2023, 7.6, 110, [10749, 18], 'Take the slow route.', 'Two strangers sharing a rental car across Europe each have a reason not to arrive.'],
  [25, 'Redline Ghosts', 2024, 6.5, 114, [28, 53], 'The race that never ended.', 'A retired racer is pulled back to a street circuit where the previous winners keep disappearing.'],
  [26, 'Atlas of Small Things', 2021, 8.0, 103, [18], 'A life in objects.', 'A museum archivist catalogues the belongings of a stranger and slowly pieces together her own family story.'],
  [27, 'Dust Cathedral', 2025, 7.8, 139, [878, 12], 'Faith survives the end.', 'In a drowned future, pilgrims cross a salt desert toward a cathedral said to hold the last library.'],
  [28, 'Midnight at the Mothership', 2023, 6.8, 96, [35, 878], 'Take us to your leader. Please.', 'A diner owner tries to keep the peace when an alien delegation books a table on the same night as a city inspection.'],
  [29, "The Cartographer's Wife", 2020, 7.9, 124, [10749, 9648], 'Some maps are love letters.', 'After her husband’s death, a widow finds a map with her name on it and a route nobody has walked.'],
  [30, 'Thunderbird Road', 2022, 7.1, 116, [28, 12], 'Ride out before the storm.', 'A motorcycle courier crosses the desert with a package that three different gangs want opened.'],
];

const MOVIES = RAW.map(([id, title, year, vote_average, runtime, genre_ids, tagline, overview]) => ({
  id,
  title,
  release_date: `${year}-0${(id % 9) + 1}-1${id % 9}`,
  vote_average,
  vote_count: 500 + ((id * 137) % 9000),
  runtime,
  genre_ids,
  tagline,
  overview,
  poster_path: null,
  backdrop_path: null,
  popularity: (id * 37) % 100,
  buzz: (id * 53) % 31,
}));

const PAGE = 12;
const paged = (list, page = 1) => ({
  page,
  total_pages: Math.max(1, Math.ceil(list.length / PAGE)),
  results: list.slice((page - 1) * PAGE, page * PAGE),
});
const wait = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 250));
const sortBy = (key) => [...MOVIES].sort((a, b) => b[key] - a[key]);

export const mockApi = {
  trending: (page = 1) => wait(paged(sortBy('buzz'), page)),
  popular: (page = 1) => wait(paged(sortBy('popularity'), page)),
  topRated: (page = 1) => wait(paged(sortBy('vote_average'), page)),
  search: (query, page = 1) =>
    wait(paged(MOVIES.filter((m) => m.title.toLowerCase().includes(query.toLowerCase())), page)),
  details: (id) => {
    const m = MOVIES.find((x) => x.id === Number(id));
    if (!m) return Promise.reject(new Error('Movie not found'));
    return wait({ ...m, genres: GENRES.filter((g) => m.genre_ids.includes(g.id)) });
  },
  recommendations: (id) => {
    const m = MOVIES.find((x) => x.id === Number(id));
    const similar = MOVIES.filter(
      (x) => x.id !== m?.id && x.genre_ids.some((g) => m?.genre_ids.includes(g))
    ).sort((a, b) => b.vote_average - a.vote_average);
    return wait(paged(similar, 1));
  },
  genres: () => wait({ genres: GENRES }),
  byGenre: (genreId, page = 1) =>
    wait(paged(sortBy('popularity').filter((m) => m.genre_ids.includes(Number(genreId))), page)),
  discover: () => wait(paged(sortBy('vote_average'), 1)),
};
