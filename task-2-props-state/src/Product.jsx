function Product(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>Price: ₹{props.price}</p>

            <button onClick={props.onAdd}>
                Add to Cart
            </button>
        </div>
    );
}

export default Product;