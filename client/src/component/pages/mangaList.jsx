import { useEffect, useState } from "react";
// import api from '../api/api';
import axios from "axios";

function AnimeList() {
  const [mangaist, setMangaList] = useState([]);

  useEffect(() => {
    axios
      .get("https://api.mangadex.org/manga")
      .then((response) => setMangaList(response.data.data));
  }, []);

  return (
    <div>
      <h1>Anime List</h1>
      {mangaist.map((manga) => (
        <div key={manga.id}>
          <h2>{manga.attributes.title}</h2>
        </div>
      ))}
    </div>
  );
}

export default AnimeList;
