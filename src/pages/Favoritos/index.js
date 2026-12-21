import './index.css'

import { Link } from 'react-router-dom';
import {useEffect, useState} from 'react'
import { ToastContainer, toast } from 'react-toastify';

function Favoritos(){

    const [filmes, setFilmes] = useState([]);

    useEffect(() => {

        const minhaLista = localStorage.getItem('@primeFlix');
        setFilmes(JSON.parse(minhaLista) || []);
    }, [])


    function excluirFilme(id) {
        let filtrarFilmes = filmes.filter( (item) => {
            return(item.id !== id)
        })

        setFilmes(filtrarFilmes);
        localStorage.setItem('@primeFlix', JSON.stringify(filtrarFilmes))
        toast.success('removido com sucesso!')
    }


    return(
        <div className='container-favoritos'>
            <div className='header-favoritos'>
                <h1>Meus filmes salvos</h1>
                {filmes.length > 0 && (
                    <span className='badge-quantidade'>
                        {filmes.length} {filmes.length === 1 ? 'Filme' : 'Filmes'}
                    </span>
                )} 
            </div>

        {filmes.length === 0 ? (
            <div className = 'lista-vazia'> 
                <h2>Nao a nenhum filme salvo aqui :(</h2>
            </div>
        ) : (
            <div className='lista-favoritos'> 
                {filmes.map((filme) => (
                    <article key={filme.id} className='card-favorito'>
                        <img 
                        src={`https://image.tmdb.org/t/p/w200${filme.poster_path}`}
                        alt={filme.title}
                        className='poster-favorito'>
                        </img>

                        <div className='info-favoritos'>
                            <h2>{filme.title}</h2>
                            {filme.vote_average && ( <span className='nota'>★ {filme.vote_average.toFixed(1)} / 10</span>
                        )}
                            <p className='sinopse'> {filme.overview || 'Sem sinopse disponivel.'}</p>
                        </div>

                        <div className='acoes-favoritos'>
                            <Link to={`/Filme/${filme.id}`} className='btn-detalhes'>Ver Detalhes</Link>
                            <button onClick={() =>excluirFilme(filme.id)} className='btn-excluir'> Excluir </button>
                        </div>
                    </article>
                ))}
            </div>
        )}
        </div>
    )
}

export default Favoritos;