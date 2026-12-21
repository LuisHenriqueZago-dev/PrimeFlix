import {useEffect, useState} from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

import './style.css';
//url da api: https://api.themoviedb.org/3/movie/now_playing?api_key=5bb49de9512cbb8c468af6ff3f45004c
function Home() {
    
    const [filmes, setFilmes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadFilmes(){
            const response = await api.get('movie/now_playing', {
                params: {
                    api_key: '5bb49de9512cbb8c468af6ff3f45004c',
                    language: 'pt-BR',
                    page: 1,
                }
            })

            setFilmes(response.data.results.slice(0,10));



        }

        loadFilmes();
        setLoading(false);

    }, [])

    if(loading){
        return(
            <div className='loading'>
                <h2>Carregando filmes...</h2>
            </div>
        )
    }

    return(

        <div className='container'>
            <h1 className='titulo-home'>Em cartaz / Now Playing</h1>
            <div className='lista-filmes'>
                {filmes.map((filme) => {
                    return(
                        <article key={filme.id}>
                            <img src={`https://image.tmdb.org/t/p/w1280${filme.poster_path}`} alt={filme.title}></img>
                            <strong className='titulo'>{filme.title}</strong>
                            <Link to={`/Filme/${filme.id}`} className='botao'>Acessar</Link>
                        </article>
                    )
                    
                })}
            </div>
        </div>
    )
}

export default Home;