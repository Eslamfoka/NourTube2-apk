// NourTube2 Web - sample catalog.
// Mirrors the Android app's bundled sample catalogue (app/src/debug/.../SampleIptvSource.kt),
// so the web preview shows exactly what the app's sample mode shows. Art and the sample video
// are the same bundled assets, extracted from the app build.
const SAMPLE = {
  video: "assets/sample.mp4",
  liveCategories: [
    { id: "sample-live-1", name: "SAMPLE · رياضة Sports" },
    { id: "sample-live-2", name: "SAMPLE · أخبار News" },
    { id: "sample-live-3", name: "SAMPLE · أطفال Kids" },
  ],
  channels: [
    { id: "sample-ch-1", name: "SAMPLE · سبورت 1", logo: "assets/logo1.png", cat: "sample-live-1", num: 1 },
    { id: "sample-ch-2", name: "SAMPLE · سبورت 2", logo: "assets/logo2.png", cat: "sample-live-1", num: 2 },
    { id: "sample-ch-3", name: "SAMPLE · نيوز", logo: "assets/logo3.png", cat: "sample-live-2", num: 3 },
    { id: "sample-ch-4", name: "SAMPLE · وثائقي", logo: "assets/logo4.png", cat: "sample-live-2", num: 4 },
    { id: "sample-ch-5", name: "SAMPLE · كيدز", logo: "assets/logo5.png", cat: "sample-live-3", num: 5 },
    { id: "sample-ch-6", name: "SAMPLE · ميوزك", logo: "assets/logo6.png", cat: "sample-live-3", num: 6 },
  ],
  movieCategories: [
    { id: "sample-mov-1", name: "SAMPLE · أكشن Action" },
    { id: "sample-mov-2", name: "SAMPLE · كوميدي Comedy" },
  ],
  movies: [
    { id: "sample-movie-1", name: "SAMPLE · فيلم المغامرة", poster: "assets/poster1.png", cat: "sample-mov-1", addedDaysAgo: 2 },
    { id: "sample-movie-2", name: "SAMPLE · السباق الكبير", poster: "assets/poster2.png", cat: "sample-mov-1", addedDaysAgo: 5 },
    { id: "sample-movie-3", name: "SAMPLE · الليلة الأخيرة", poster: "assets/poster3.png", cat: "sample-mov-1", addedDaysAgo: 9 },
    { id: "sample-movie-4", name: "SAMPLE · ضحك ولعب", poster: "assets/poster4.png", cat: "sample-mov-2", addedDaysAgo: 1 },
    { id: "sample-movie-5", name: "SAMPLE · العائلة", poster: "assets/poster5.png", cat: "sample-mov-2", addedDaysAgo: 12 },
    { id: "sample-movie-6", name: "SAMPLE · الصديقان", poster: "assets/poster6.png", cat: "sample-mov-2", addedDaysAgo: 20 },
  ],
  seriesCategories: [
    { id: "sample-ser-1", name: "SAMPLE · دراما Drama" },
  ],
  series: [
    { id: "sample-series-1", name: "SAMPLE · مسلسل المدينة", cover: "assets/cover1.png", cat: "sample-ser-1", year: "2024" },
    { id: "sample-series-2", name: "SAMPLE · مسلسل البحر", cover: "assets/cover2.png", cat: "sample-ser-1", year: "2023" },
    { id: "sample-series-3", name: "SAMPLE · مسلسل الجبل", cover: "assets/cover3.png", cat: "sample-ser-1", year: "2024" },
    { id: "sample-series-4", name: "SAMPLE · مسلسل الصحراء", cover: "assets/cover4.png", cat: "sample-ser-1", year: "2022" },
  ],
  episodesPerSeries: 3,
};
