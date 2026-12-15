import Product from "./Product";

function App() {
    return (
        <div>
            <h1>NOIR COLLECTION</h1>

            <Product name="Classic White Tee" price={1299} />
            <Product name="Classic Denim" price={2499} />
            <Product name="Minimal Sneakers" price={2999} />
        </div>
    );
}

export default App;