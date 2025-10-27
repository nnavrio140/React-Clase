import stylesHeader from './header.module.css'
import Navegation from './Navigation/Navegation.jsx';

function Header() {
    return (
        <header className={`${stylesHeader.header} ${stylesHeader['color-fondo']}`} > 
            <span>logo</span> 
            <Navegation />
        </header>
    );
}
export default Header;