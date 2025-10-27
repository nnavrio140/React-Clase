const Pizza = (props) => {
  return(
  <div className={`pizza ${props.pizza.soldOut ? "sold-out" : ""}`}> 
    <img src={props.pizza.photoName} alt={props.pizza.name}/>
    <div className="pizza-text">
    <h3>{props.pizza.name}</h3>
    <p>{props.pizza.ingredients}</p></div>
  </div>);
};

export default Pizza;