import { useContext } from "react";

import { RestaurantContext } from "../context/RestaurantContext";

function Header1(){
    const {restaurantName, status } = useContext( RestaurantContext );

    return(

        <div className="header">

            <h1>
                🍽 {restaurantName}
            </h1>

            <p>
                {status}
            </p>
        </div>
    );
}

export default Header1;