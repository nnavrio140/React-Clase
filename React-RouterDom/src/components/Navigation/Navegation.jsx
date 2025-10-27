import stylesHeader from './navigation.module.css'
import {Link, NavLink} from "react-router-dom";
function Navegation() {
    return (
         <nav> 
                <ul className={stylesHeader['container-nav']}>
                    <li><NavLink to="/login" className={({isActive}) => (isActive ? stylesHeader.active : "")}>Login</NavLink></li>
                    <li><NavLink to="/registro" className={({isActive}) => (isActive ? stylesHeader.active : "")}>Registro</NavLink></li>
                    <li><NavLink to="/contacto" className={({isActive}) => (isActive ? stylesHeader.active : "")}>Contacto</NavLink></li>
                </ul>    
        </nav>
    )
}

export default Navegation;