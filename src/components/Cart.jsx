function Cart({ cart,removeItem,total }){

return(

    <div className="cart">

      <h2>🛒 Cart</h2>

      {cart.length===0&&

      <p>Cart is empty</p>
      }

      {cart.map((item)=>(

       <div className="cart-item" key={item.id}>

           <img src={item.image} alt={item.name} className="cart-img"/>

            <div className="cart-details">

                <h3>{item.name}</h3>

                <p>₹{item.price}</p>

            </div>

            <button onClick={() => removeItem(item.id)}>
             Remove
            </button>

       </div>

       ))

       }

       <h2>Total ₹ {total}</h2>

    </div>

);

}

export default Cart;