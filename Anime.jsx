/*
AnimeSite - Single-file React app (default export)
Features:
- Search anime (Jikan API)
- Top anime list
- Responsive grid with posters
- Details modal (fetches full details)
- Favorites stored in localStorage
- Clean UI built with Tailwind CSS classes

Run instructions (recommended):
1. Create a new Vite + React project:
   npm create vite@latest anime-site --template react
   cd anime-site
2. Install dependencies (if you want Framer Motion):
   npm install
3. Setup Tailwind CSS (recommended for styling):
   Follow the official Tailwind + Vite React guide: https://tailwindcss.com/docs/guides/vite
   (or use plain CSS and remove Tailwind classes below)
4. Replace src/App.jsx with the contents of this file (or import this component into your app).
5. Run: npm run dev

Notes:
- This component uses the public Jikan API (https://api.jikan.moe). There's rate-limiting; for production add your own backend proxy or caching.
- No external images are bundled; posters are loaded from the API.
*/

import React, { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

export default function AnimeSite() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [topAnime, setTopAnime] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("anime_favs") || "[]");
    } catch (e) {
        console.log(e);
      return [];
    }
  });
//   const [page, setPage] = useState(1);

  useEffect(() => {
    fetchTop();
  }, []);

  useEffect(() => {
    localStorage.setItem("anime_favs", JSON.stringify(favorites));
  }, [favorites]);

  async function fetchTop() {
    try {
      setLoading(true);
      const res = await fetch("https://api.jikan.moe/v4/top/anime?limit=20");
      const json = await res.json();
      setTopAnime(json.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function search(q, p = 1) {
    if (!q) {
      setResults([]);
      return;
    }
    try {
      setLoading(true);
      const url = `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(q)}&page=${p}&limit=24`;
      const res = await fetch(url);
      const json = await res.json();
      setResults(json.data || []);
    //   setPage(p);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  // simple debounce
  useEffect(() => {
    const id = setTimeout(() => {
      if (query.trim()) search(query.trim(), 1);
      else setResults([]);
    }, 400);
    return () => clearTimeout(id);
  }, [query]);

  async function openDetails(id) {
    try {
      setLoading(true);
      const res = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`);
      const json = await res.json();
      setSelected(json.data || null);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  function toggleFav(item) {
    const exists = favorites.find((f) => f.mal_id === item.mal_id);
    if (exists) setFavorites(favorites.filter((f) => f.mal_id !== item.mal_id));
    else setFavorites([item, ...favorites].slice(0, 200));
  }

  function isFav(item) {
    return favorites.some((f) => f.mal_id === item.mal_id);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-slate-100 p-6">
      <header className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-extrabold tracking-tight">AnimeSpot</h1>
          <div className="flex items-center gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search anime... e.g. Naruto"
              className="bg-slate-700 placeholder:text-slate-300 px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-sky-500 w-64"
            />
            <button
              onClick={() => { query && search(query.trim(), 1); }}
              className="px-3 py-2 rounded-md bg-sky-500 text-slate-900 font-semibold"
            >
              Search
            </button>
            <button
              onClick={() => { setQuery(""); setResults([]); fetchTop(); }}
              className="px-3 py-2 rounded-md bg-slate-700/50 border border-slate-600"
            >
              Reset
            </button>
          </div>
        </div>
        <p className="text-slate-400 mt-2">Browse top anime, search by title, and save favorites (stored locally).</p>
      </header>

      <main className="max-w-6xl mx-auto mt-8">
        <section>
          <h2 className="text-2xl font-bold mb-4">{query ? `Results for "${query}"` : "Top Anime"}</h2>

          {loading && <div className="text-slate-300">Loading...</div>}

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {(query ? results : topAnime).map((a) => (
              <article key={a.mal_id} className="bg-slate-800 rounded-lg overflow-hidden shadow-md">
                <button className="block" onClick={() => openDetails(a.mal_id)}>
                  <img
                    src={a.images?.jpg?.image_url || a.images?.jpg?.large_image_url}
                    alt={a.title}
                    loading="lazy"
                    className="w-full h-48 object-cover"
                  />
                </button>
                <div className="p-2">
                  <h3 className="text-sm font-semibold leading-tight line-clamp-2">{a.title}</h3>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-slate-400">{a.type || a.broadcast?.string || "Anime"}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleFav(a)}
                        className={`px-2 py-1 text-xs rounded ${isFav(a) ? "bg-rose-500 text-white" : "bg-slate-700 text-slate-200"}`}
                      >
                        {isFav(a) ? "♥" : "♡"}
                      </button>
                      <button
                        onClick={() => openDetails(a.mal_id)}
                        className="px-2 py-1 bg-slate-700 text-xs rounded"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {!query && topAnime.length === 0 && !loading && (
            <div className="text-slate-400 mt-4">No top anime found.</div>
          )}

          {query && results.length === 0 && !loading && (
            <div className="text-slate-400 mt-4">No results. Try another keyword.</div>
          )}

          {/* Favorites preview */}
          <div className="mt-8">
            <h3 className="text-xl font-bold">Favorites ({favorites.length})</h3>
            {favorites.length === 0 ? (
              <p className="text-slate-400">You haven't added favorites yet. Click the ♥ icon to save items.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 mt-3">
                {favorites.map((f) => (
                  <div key={f.mal_id} className="bg-slate-800 rounded overflow-hidden">
                    <img src={f.images?.jpg?.image_url} alt={f.title} loading="lazy" className="w-full h-36 object-cover" />
                    <div className="p-2 text-xs">
                      <div className="font-semibold line-clamp-2">{f.title}</div>
                      <div className="mt-1 flex gap-2">
                        <button onClick={() => openDetails(f.mal_id)} className="text-xs bg-slate-700 px-2 py-1 rounded">View</button>
                        <button onClick={() => toggleFav(f)} className="text-xs bg-rose-600 px-2 py-1 rounded">Remove</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 rounded-lg max-w-4xl w-full overflow-auto max-h-[90vh] p-4 shadow-2xl"
            >
              <div className="flex gap-4">
                <img src={selected.images?.jpg?.large_image_url} alt={selected.title} className="w-40 h-56 object-cover rounded" />
                <div>
                  <h2 className="text-2xl font-bold">{selected.title}</h2>
                  <p className="text-slate-400 text-sm mt-1">{selected.title_japanese}</p>
                  <div className="mt-2 text-slate-300 text-sm">
                    <div><strong>Type:</strong> {selected.type}</div>
                    <div><strong>Episodes:</strong> {selected.episodes ?? "—"}</div>
                    <div><strong>Score:</strong> {selected.score ?? "—"}</div>
                    <div><strong>Rated:</strong> {selected.rating ?? "—"}</div>
                    <div className="mt-2"><strong>Synopsis:</strong>
                      <p className="text-sm text-slate-300 mt-1">{selected.synopsis}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button onClick={() => toggleFav(selected)} className={`px-3 py-2 rounded ${isFav(selected) ? "bg-rose-500" : "bg-slate-700"}`}>
                      {isFav(selected) ? "Remove Favorite" : "Add to Favorites"}
                    </button>
                    <a href={selected.url} target="_blank" rel="noreferrer" className="px-3 py-2 rounded bg-sky-600">Open on MyAnimeList</a>
                    <button onClick={() => setSelected(null)} className="px-3 py-2 rounded bg-slate-600">Close</button>
                  </div>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="max-w-6xl mx-auto mt-8 text-slate-500 text-sm">
        <p>Built with ♥ · Data from Jikan (MyAnimeList unofficial API). For production use cache results and respect rate limits.</p>
      </footer>
    </div>
  );
}
