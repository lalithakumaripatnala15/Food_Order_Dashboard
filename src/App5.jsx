import{
    useState,
    useEffect,
    useMemo,
    useCallback
}
from "react";
import Header1 from "./components/Header1";
import AddFood from "./components/AddFood";
import Menu from "./components/Menu";
import Cart from "./components/Cart";

import { RestaurantContext  } from "./context/RestaurantContext";

import "./App5.css";

function App5(){

    const [restaurantName] = useState("Food Hub");

    const [status] = useState("Delivering Now");

    const [menu,setMenu] = useState([]);

    const [cart,setCart] = useState([]);

    useEffect(()=>{

        setMenu([

            {
                id:1,
                name:"Pizza",
                price:250,
                image:"/images/pizza.jpeg"
            },
            {
                id:2,
                name:"Burger",
                price:150,
                image:"/images/burger.jpeg"
            },
            {
                id:3,
                name:"Biryani",
                price:300,
                image:"/images/biryani.jpeg"
            }
        ]);
    }, []);

    const addFood = useCallback((food)=>{

        setMenu((prev)=>[
            ...prev,
            {
                id:Date.now(),
                ...food
            }
        ]);
    }, []);

    const addToCart = useCallback((food) => {

    setCart((prev) => [
        ...prev,
        food
    ]);

    }, []);

    const removeItem = useCallback((id)=>{

        setCart((prev)=>
        
        prev.filter(
            (item)=>
                item.id!==id
        ));
    }, []);

    const total = useMemo(()=>{

        return cart.reduce(

            (sum,item)=>
                sum+item.price,
            0
        );
    }, [cart]);

    return(
        <RestaurantContext.Provider
        value={{
            restaurantName,
            status
        }}
        >

            <div className="container">

                <Header1/>

                <AddFood
                addFood={addFood}/>

                <div className="dashboard">

                    <Menu
                    menu={menu}
                    addToCart={addToCart}/>

                    <Cart
                    cart={cart}
                    removeItem={removeItem}
                    total={total}/>

                </div>
            </div>
        </RestaurantContext.Provider>
    );
}

export default App5;