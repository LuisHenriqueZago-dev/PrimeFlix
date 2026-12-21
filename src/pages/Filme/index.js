import {useEffect, useState} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import api from '../../services/api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

import './style.css';


function Filme() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [salvo, setSalvo] = useState(false);
    const [filme, setFilme] = useState([]);
   


    useEffect(() => {

    
        async function loadFilmes(){
            await api.get(`movie/${id}`, {
                params: {
                    api_key: '5bb49de9512cbb8c468af6ff3f45004c',
                    language: 'pt-BR',
                    page: 1,
                }
            })
            .then((response) => {

                
                setFilme(response.data);
                

                const minhaLista = localStorage.getItem('@primeFlix');

                let listaVazia = [];

                if(minhaLista){
                    try{
                        const parsed = JSON.parse(minhaLista);
                        listaVazia = Array.isArray(parsed) ? parsed : [];
                    } catch {
                        listaVazia = [];
                    }
                }

                const jaSalvo = listaVazia.some((item) => item.id === response.data.id);
                setSalvo(jaSalvo);



                

            })
            .catch(() => {
                
                navigate('/', {replace: true});
                return;
            })
            
        }


        loadFilmes();
    }, [id, navigate])
    
    function salvarFilme(){
        const minhaLista = localStorage.getItem('@primeFlix') 

        let filmeSalvo = JSON.parse(minhaLista) || [];

        const temFilme = filmeSalvo.some( (filmeSalvo)=> filmeSalvo.id === filme.id);

        if(temFilme){
            toast.warn("este filme já está na sua lista")
            setSalvo(true);
            return;
        }

        filmeSalvo.push(filme);
        localStorage.setItem('@primeFlix', JSON.stringify(filmeSalvo))
        setSalvo(true);
        toast.success("filme salvo com sucesso!");



        
    }


    const ano = filme.release_date ? filme.release_date.slice(0, 4) : null;
    const genero = filme.genres?.map((g) => g.name).slice(0, 3).join(', ');


    return(


        <div className='container'>
            <div className='detalhe-topo'>
                <Link to='/' className='btn-voltar-detalhe'>
                    ← Voltar ao catálogo
                </Link>
            </div>

            <article className='detalhe-card'>
                <div className='banner-wrapper'>
                    <img src={`https://image.tmdb.org/t/p/w1280${filme.backdrop_path}`} 
                    alt={filme.title}
                    className='banner'>
                    </img>
                </div>
                <div className='detalhe-conteudo'>
                    <div className='detalhe-cabecalho'>
                        <strong className='titulo'>{filme.title}</strong>
                        <div className='detalhe-meta'>
                            {typeof filme.vote_average === 'number' && (
                                <span className='detalhe-nota'>★ {filme.vote_average.toFixed(1)} / 10</span>
                            )}

                            {ano && <span className='detalhe-info-item'>{ano}</span>}
                            {filme.runtime > 0 && (
                                <span className='detalhe-info-item'>{filme.runtime} min</span>
                            )}

                            {genero && (
                                <span className='detalhe-info-item'>{genero}</span>
                            )}

                        </div>
                    </div>

                    <div className='detalhe-sinopse-bloco'>
                        <h3>Sinopse</h3>
                        <p className='detalhe-sinopse'>{filme.overview || 'Sinopse não disponível.'}</p>
                    </div>

                    <div className='detalhe-acoes'>
                        <button
                        type='button'
                        onClick={salvarFilme}
                        className={`btn-salvar-filme ${salvo ? 'salvo' : ''}`}>
                            {salvo ? 'Salvo em favoritos' : 'Salvar filme'}
                        </button>

                        <a target='blank'
                        rel='noreferrer'
                        href={`https://youtube.com/results?search_query=${filme.title} Trailer`}
                        className='btn-trailer-filme'
                        >Trailer</a>

                    </div>
                </div>
            </article>  
        </div>
    )
}

export default Filme;