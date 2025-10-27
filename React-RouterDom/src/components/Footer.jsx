import classesFooter from './footer.module.css';
import SocialLinks from './socialLinks/SocialLinks'
function Footer() {
    return (
        <footer className ={`${classesFooter.footer} ${classesFooter['color-fondo']}`} > 
            <span>logo</span>
            <span>movidas</span>
            <SocialLinks />
        </footer>
    );
}

export default Footer;