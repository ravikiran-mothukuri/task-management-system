function MobileCartBar({ itemCount, totalPrice, onViewCart }) {
  return (
    <div className="mobile-cart-bar">
      <div>{itemCount} items • ₹{totalPrice}</div>
      <button onClick={onViewCart}>View Cart</button>
    </div>
  );
}

export default MobileCartBar;