import Pizza from "./Pizza";
import pizzaData from "../data/data.js";  
const Menu = () => {
    return (
        <div className="menu">
            <h2>Menu Pizza</h2>
            <div className="pizzas">
                {pizzaData.map((itemPizza) => ( <Pizza pizza ={itemPizza}/>))}
            </div>
        </div>
    );
};

export default Menu;