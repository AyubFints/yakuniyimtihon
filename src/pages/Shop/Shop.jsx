import React from "react";
import { Link } from "react-router-dom";

function Shop({ addToCart }) {
  const products = [
    { id: 1, name: "Beach Spider Lily", price: 129.00, img: "imgg7" },
    { id: 2, name: "Blushing Bromeliad", price: 139.00, img: "imgg8" },
    { id: 3, name: "Aluminum Plant", price: 179.00, img: "imgg9" },
    { id: 4, name: "Bird's Nest Fern", price: 99.00, img: "imgg4" },
    { id: 5, name: "Chinese Evergreen", price: 39.00, img: "imgg6" },
    { id: 6, name: "Barberton Daisy", price: 119.00, img: "imgg1" },
    { id: 7, name: "Angel Wing Begonia", price: 169.00, img: "imgg2" },
    { id: 8, name: "African Violet", price: 199.00, img: "imgg3" },
    { id: 9, name: "Broadleaf Lady Palm", price: 149.00, img: "imgg5" },
    { id: 10, name: "Miniature Peperomia", price: 85.00, img: "imgg1" },
    { id: 11, name: "Snake Plant", price: 69.00, img: "imgg2" },
    { id: 12, name: "Boston Fern", price: 79.00, img: "imgg3" },
    { id: 13, name: "Jade Plant", price: 49.00, img: "imgg4" },
    { id: 14, name: "Peace Lily", price: 95.00, img: "imgg5" },
    { id: 15, name: "Spider Plant", price: 55.00, img: "imgg6" }
  ];

  return (
    <div style={{ padding: "40px 120px", fontFamily: "sans-serif" }}>
      

      <div style={{ marginBottom: "30px", fontSize: "14px", color: "#3d3d3d" }}>
        <Link to="/" style={{ fontWeight: "bold", color: "#3d3d3d", textDecoration: "none" }}>Home</Link> / Shop
      </div>


      <h2 style={{ color: "#3d3d3d", marginBottom: "25px" }}>Our Products</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "40px 20px" }}>
        {products.map((product) => (
          <div key={product.id} className="bar1" style={{ width: "100%" }}>
            <div className={product.img} style={{ position: "relative", overflow: "hidden",width:220,height:243}}>
              <div className="imgk"></div>
              <div className="bolin">

                <div className="divinn" onClick={() => addToCart(product)} style={{ cursor: "pointer",marginTop:-90 }}>
                  <i className="fa-solid fa-cart-shopping" style={{ color: "#45a358" }}></i>
                </div>
                <div className="divinn"style={{marginTop:-90 }}>
                  <i className="fa-regular fa-heart"></i>
                </div>
                <div className="divinn" style={{marginTop:-90 }}>
                  <Link className="link" to="/"><i className="fa-solid fa-magnifying-glass"></i></Link>
                </div>
              </div>
            </div>
            <h3 style={{ fontSize: "16px", marginTop: "12px", fontWeight: "normal", color: "#3d3d3d" }}>{product.name}</h3>
            <p className="pin12" style={{ color: "#46a358", fontWeight: "bold", marginTop: "6px" }}>${product.price.toFixed(2)}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Shop;