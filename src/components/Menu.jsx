function Menu({

    menu,
    addToCart
}){

    return(
        <div className="menu">

            <h2>🍽️ Menu</h2>

            {
                menu.map(
                    (item)=>(

                        <div className="card" key={item.id}
                        >
                            <img src={item.image} alt={item.name} />
                            
                            <div className="card-content">

                                <h3>
                                    {item.name}
                                </h3>

                                <p>
                                   ₹{item.price} 
                                </p>
                            </div>
                                <button onClick={()=> addToCart(item) } >
                                    Add To Cart
                                </button>
                            </div>

                    )
                )
            }
        </div>
    );
}

export default Menu;