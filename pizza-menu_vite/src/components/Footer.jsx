import Order from "./Order";
const Footer = () => {
    const openHour = "10";
    const closeHour = "19";
    const currentHour = new Date().getHours();
    const isOpen = currentHour >= openHour && currentHour < closeHour;

    return(
        <footer className="footer">
            <div>
                 <p>Soy el footer</p>
                 {/* {isOpen && <p>Estamos abiertos</p>} */}
                 {/* {isOpen ? <p>Estamos abiertos hasta las {closeHour}:00</p> : <p>Estamos cerrados, volvemos a las {openHour}:00</p>} */}
                 {isOpen && <Order closeHour={closeHour} openHour ={openHour}/>}
            
            </div>
        </footer>
    )
}

export default Footer;