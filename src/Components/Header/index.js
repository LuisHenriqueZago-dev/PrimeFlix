import { Link } from 'react-router-dom';
import './header.css';
import logo from '../../assets/logo.png';
import iconSalvar from '../../assets/icon-salvar.png';

function Header() {

    return(
       <header>
        <Link className='logo'to='/'>
         <img src={logo} alt="Prime Flix" className="logo-icon"/>
         Prime Flix
        </Link>

        <div className='nav-links'>
            <Link className='inicio' to='/'>Inicio</Link>
            
            <Link className='favoritos'to='/Favoritos'>
             <img src={iconSalvar} alt='Favoritos' className='icon-favoritos'/>
             Favoritos </Link>
        </div>

       </header>
    )
}

export default Header;