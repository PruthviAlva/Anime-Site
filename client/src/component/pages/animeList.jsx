import { useEffect, useState } from 'react';
import api from '../api/api';

function AnimeList() {
    const [animeList, setAnimeList] = useState([]);

    useEffect(
        () => {
            api.get('/anime').then(response => setAnimeList(response.data.data));
        },[]
    );

    return(
        <div>
            <h1>Anime List</h1>
            {
                animeList.map(anime => (
                    <div key={anime.mal_id}>
                        <h2>{anime.title}</h2>
                        <img src={anime.images.jpg.image_url} width="150" />
                    </div>
                ))
            }
        </div>
    );
}

export default AnimeList;