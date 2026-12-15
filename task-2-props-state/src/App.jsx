import { useState } from "react";
import Product from "./Product";

function App() {

    const [cart, setCart] = useState(0);

    function addToCart() {
        setCart(cart + 1);
    }

    return (
        <div>
            <h1>NOIR COLLECTION</h1>

            <h2>Cart: {cart}</h2>

            <Product
                name="Classic White Tee"
                price={1299}
                onAdd={addToCart}
            />

            <Product
                name="Classic Denim"
                price={2499}
                onAdd={addToCart}
            />

            <Product
                name="Minimal Sneakers"
                price={2999}
                onAdd={addToCart}
            />
        </div>
    );
}

export default App;