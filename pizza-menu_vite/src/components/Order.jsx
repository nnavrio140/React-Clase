const Order = ({ openHour, closeHour}) => {

    return (
    <div className="order">
        <p>Estamos desde las {openHour}:00, hasta las {closeHour}:00</p>
        <button className="btn">Comprar</button>
    </div>);
};

export default Order;