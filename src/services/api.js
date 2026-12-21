import axios from 'axios';


///base da url: https://api.themoviedb.org/3/
///url da api: https://api.themoviedb.org/3/movie/now_playing?api_key=5bb49de9512cbb8c468af6ff3f45004c

const api = axios.create({
    baseURL:'https://api.themoviedb.org/3/'
});

export default api