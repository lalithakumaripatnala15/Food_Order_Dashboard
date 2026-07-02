import { useState } from "react";

function AddFood({

    addFood

}){

    const [name,setName]=useState("");

    const [price,setPrice]=useState("");

    const handleAdd=()=>{

        if(
            !name.trim() ||
            !price
        )
        return;

        addFood({

            name,
            price:Number(price),
            image:"/images/pizza.jpeg"
        });

        setName("");
        setPrice("");
    };

    return(
        <div className="add-food">

            <h2>🍕 Add Food</h2>

            <input
            placeholder="Food Name"
            value={name}
            onChange={
                (e)=>
                    setName(
                        e.target.value
                    )
            }
            />

            <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={
                (e)=>
                    setPrice(
                        e.target.value
                    )
            }
            />

            <button
            onClick={handleAdd}
            >
                Add Food
            </button>
        </div>
    );
}

export default AddFood;