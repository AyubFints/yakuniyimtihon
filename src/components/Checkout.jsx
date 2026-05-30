import React from 'react';
import { Link } from 'react-router-dom';

function CartPage({ cart, setCart }) {
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const increaseQty = (id) => {
    setCart(cart.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item));
  };

  const decreaseQty = (id) => {
    setCart(cart.map(item => item.id === id ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 } : item));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = cart.length > 0 ? 16.00 : 0.00;
  const total = subtotal + shipping;

  return (
    <div style={{ padding: "40px 120px", fontFamily: "sans-serif" }}>
      {/* Breadcrumb navigator */}
      <div style={{ marginBottom: "25px", fontSize: "14px", color: "#3d3d3d" }}>
        <span style={{ fontWeight: "bold" }}>Home</span> / Shop / Shopping Cart
      </div>

      <div style={{ display: "flex", gap: "50px", alignItems: "flex-start" }}>
        
        {/* Chap tomon: Rasmdagidek juda ixcham jadval */}
        <div style={{ flex: 2 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #EAEAEA", color: "#3d3d3d", fontSize: "15px" }}>
                <th style={{ paddingBottom: "10px", fontWeight: "500" }}>Products</th>
                <th style={{ paddingBottom: "10px", fontWeight: "500" }}>Price</th>
                <th style={{ paddingBottom: "10px", fontWeight: "500" }}>Quantity</th>
                <th style={{ paddingBottom: "10px", fontWeight: "500" }}>Total</th>
                <th style={{ paddingBottom: "10px" }}></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid #F2F2F2", backgroundColor: "#FBFBFB" }}>
                  {/* Mahsulot nomi va mittigina rasm bloki */}
                  <td style={{ padding: "10px 8px", display: "flex", alignItems: "center", gap: "14px" }}>
                    <div className={item.img} style={{ width: "55px", height: "55px", backgroundSize: "cover", backgroundPosition: "center", borderRadius: "4px", flexShrink: 0 }}></div>
                    <div>
                      <h4 style={{ margin: 0, color: "#3d3d3d", fontSize: "14px", fontWeight: "500" }}>{item.name}</h4>
                      <p style={{ margin: "2px 0 0 0", color: "#A5A5A5", fontSize: "12px" }}>SKU: 199575187{item.id}</p>
                    </div>
                  </td>
                  
                  {/* Asl narxi */}
                  <td style={{ color: "#3d3d3d", fontSize: "14px", padding: "10px 8px" }}>${item.price.toFixed(2)}</td>
                  
                  {/* Ixcham + - tugmalari */}
                  <td style={{ padding: "10px 8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <button onClick={() => decreaseQty(item.id)} style={{ width: "24px", height: "24px", borderRadius: "50%", border: "none", backgroundColor: "#56b268", color: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" }}>-</button>
                      <span style={{ color: "#3d3d3d", fontSize: "14px", fontWeight: "500" }}>{item.qty}</span>
                      <button onClick={() => increaseQty(item.id)} style={{ width: "24px", height: "24px", borderRadius: "50%", border: "none", backgroundColor: "#56b268", color: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>+</button>
                    </div>
                  </td>
                  
                  {/* Yashil rangdagi umumiy narxi */}
                  <td style={{ color: "#46a358", fontWeight: "bold", fontSize: "14px", padding: "10px 8px" }}>${(item.price * item.qty).toFixed(2)}</td>
                  
                  {/* O'chirish ikonka qismi */}
                  <td style={{ padding: "10px 8px" }}>
                    <i className="fa-regular fa-trash-can" onClick={() => removeFromCart(item.id)} style={{ color: "#727272", cursor: "pointer", fontSize: "16px" }}></i>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {cart.length === 0 && (
            <p style={{ textAlign: "center", marginTop: "30px", color: "#727272" }}>Savatingiz hozircha bo'sh.</p>
          )}
        </div>

        {/* O'ng tomon: Cart Totals o'ng bloki */}
        <div style={{ flex: 1, minWidth: "300px" }}>
          <h3 style={{ margin: "0 0 15px 0", borderBottom: "1px solid #EAEAEA", paddingBottom: "10px", color: "#3d3d3d", fontSize: "17px", fontWeight: "bold" }}>Cart Totals</h3>
          
          <p style={{ color: "#3d3d3d", fontSize: "13px", margin: "0 0 6px 0" }}>Coupon Apply</p>
          <div style={{ display: "flex", marginBottom: "20px" }}>
            <input type="text" placeholder="Enter coupon code here..." style={{ flex: 1, padding: "10px", border: "1px solid #46a358", borderTopLeftRadius: "3px", borderBottomLeftRadius: "3px", outline: "none", fontSize: "13px" }} />
            <button style={{ backgroundColor: "#46a358", color: "white", border: "none", padding: "0 20px", borderTopRightRadius: "3px", borderBottomRightRadius: "3px", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}>Apply</button>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "14px", color: "#3d3d3d" }}>
            <span>Subtotal</span>
            <span style={{ fontWeight: "bold" }}>${subtotal.toFixed(2)}</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "14px", color: "#3d3d3d" }}>
            <span>Coupon Discount</span>
            <span>(-) 00.00</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", fontSize: "14px", color: "#3d3d3d" }}>
            <span>Shipping</span>
            <span style={{ fontWeight: "bold" }}>${shipping.toFixed(2)}</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "25px", fontSize: "15px", color: "#3d3d3d", fontWeight: "bold" }}>
            <span>Total</span>
            <span style={{ color: "#46a358", fontSize: "17px" }}>${total.toFixed(2)}</span>
          </div>

          <button style={{ width: "100%", backgroundColor: "#46a358", color: "white", border: "none", padding: "12px", borderRadius: "3px", fontWeight: "bold", fontSize: "15px", cursor: "pointer", marginBottom: "12px" }}>
            Proceed To Checkout
          </button>

          <div style={{ textAlign: "center" }}>
            <Link to="/shop" style={{ color: "#46a358", textDecoration: "none", fontSize: "13px", fontWeight: "500" }}>Continue Shopping</Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CartPage;