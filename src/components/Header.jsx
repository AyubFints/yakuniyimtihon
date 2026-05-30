import React, { useState } from 'react';
import group from "../assets/Group.png";
import { NavLink, Link, useNavigate } from "react-router-dom"; // 1. useNavigate qo'shildi
import "./header.css";

function Header({ cart = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(false); 
  const [showPassword, setShowPassword] = useState(false);
  const [activeField, setActiveField] = useState(null);

  const navigate = useNavigate(); // 2. Hookni ishga tushiramiz

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  // Register yoki Ijtimoiy tarmoqlar bosilganda ishlaydigan funksiya
  const handleRegisterSuccess = (e) => {
    if(e) e.preventDefault();
    setIsOpen(false); // Modal oynani yopish
    navigate('/account'); // To'liq ekranli account sahifasiga o'tish
  };

  const socialButtonStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    width: "100%",
    padding: "12px",
    border: "1px solid #eaeaea",
    borderRadius: "5px",
    backgroundColor: "#fff",
    cursor: "pointer",
    fontSize: "14px",
    color: "#727272"
  };

  const inputStyle = (fieldName) => ({
    width: "100%",
    padding: "12px",
    border: "1px solid #e5e5e5",
    borderColor: activeField === fieldName ? "#46a358" : "#e5e5e5",
    borderRadius: "5px",
    outline: "none",
    fontSize: "14px",
    color: "#3d3d3d",
    transition: "border-color 0.2s"
  });

  return (
    <>
      <header>
        <img src={group} alt="Logotip" />
        <div className="to-link">
          <NavLink to="/" className="link">Home</NavLink>
          <NavLink to="/shop" className="link">Shop</NavLink>
          <NavLink to="/care" className="link">Plant Care</NavLink>
          <NavLink to="/blogs" className="link">Blogs</NavLink>
        </div>
        <div className="icon">
          <i className="fa-solid fa-magnifying-glass"></i>
          <Link to="/cart" style={{ position: "relative", color: "black", textDecoration: "none" }}>
            <i className="fa-sharp fa-solid fa-cart-shopping"></i>
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </Link>
          <button 
            onClick={() => setIsOpen(true)} 
            style={{ width: 100, height: 35, borderRadius: 8, background: "#46a358", color: "#fff", border: "none", cursor: "pointer", fontWeight: "bold" }}
          >
            Login
          </button>
        </div>
      </header>
      <hr />

      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)} 
          style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: "rgba(0, 0, 0, 0.45)", backdropFilter: "blur(5px)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 9999 }}
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            style={{ backgroundColor: "#fff", width: "400px", padding: "40px", borderRadius: "10px 10px 0 0", boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.15)", position: "relative", fontFamily: "sans-serif", borderBottom: "4px solid #46a358" }}
          >
            <button 
              onClick={() => setIsOpen(false)} 
              style={{ position: "absolute", top: "15px", right: "15px", background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#46a358" }}
            >
              ×
            </button>

            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", marginBottom: "30px", fontSize: "18px", fontWeight: "bold" }}>
              <span onClick={() => setIsLogin(true)} style={{ cursor: "pointer", color: isLogin ? "#46a358" : "#3d3d3d" }}>Login</span>
              <span style={{ color: "#3d3d3d", fontWeight: "normal" }}>|</span>
              <span onClick={() => setIsLogin(false)} style={{ cursor: "pointer", color: !isLogin ? "#46a358" : "#3d3d3d" }}>Register</span>
            </div>

            {isLogin ? (
              <form onSubmit={handleRegisterSuccess} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <p style={{ color: "#727272", fontSize: "13px", textAlign: "center", margin: "0 0 10px 0" }}>Enter your username and password to login.</p>
                <input type="email" placeholder="...@gmail.com" onFocus={() => setActiveField('loginEmail')} onBlur={() => setActiveField(null)} style={inputStyle('loginEmail')} required />
                <div style={{ position: "relative" }}>
                  <input type={showPassword ? "text" : "password"} placeholder="***********" onFocus={() => setActiveField('loginPassword')} onBlur={() => setActiveField(null)} style={{ ...inputStyle('loginPassword'), paddingRight: "45px" }} required />
                  <i className={showPassword ? "fa-regular fa-eye" : "fa-regular fa-eye-slash"} onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", top: "50%", transform: "translateY(-50%)", right: "15px", color: "#727272", cursor: "pointer", fontSize: "16px" }}></i>
                </div>
                <Link to="" style={{ color: "#46a358", textDecoration: "none", fontSize: "13px", textAlign: "right", marginTop: "-5px" }}>Forgot Password?</Link>
                <button type="submit" style={{ width: "100%", padding: "12px", background: "#46a358", color: "#fff", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer", marginTop: "10px", fontSize: "15px" }}>Login</button>
              </form>
            ) : (
              // 3. Register formasi yuborilganda 'handleRegisterSuccess' ishlaydi
              <form onSubmit={handleRegisterSuccess} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <p style={{ color: "#3d3d3d", fontSize: "13px", textAlign: "center", margin: "0 0 10px 0" }}>Enter your email and password to register.</p>
                <input type="text" placeholder="Username" onFocus={() => setActiveField('regUser')} onBlur={() => setActiveField(null)} style={inputStyle('regUser')} required />
                <input type="email" placeholder="Enter your email address" onFocus={() => setActiveField('regEmail')} onBlur={() => setActiveField(null)} style={inputStyle('regEmail')} required />
                <div style={{ position: "relative" }}>
                  <input type={showPassword ? "text" : "password"} placeholder="Password" onFocus={() => setActiveField('regPass')} onBlur={() => setActiveField(null)} style={{ ...inputStyle('regPass'), paddingRight: "45px" }} required />
                  <i className={showPassword ? "fa-regular fa-eye" : "fa-regular fa-eye-slash"} onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", top: "50%", transform: "translateY(-50%)", right: "15px", color: "#727272", cursor: "pointer", fontSize: "16px" }}></i>
                </div>
                <input type="password" placeholder="Confirm Password" onFocus={() => setActiveField('regConfirm')} onBlur={() => setActiveField(null)} style={inputStyle('regConfirm')} required />
                <button type="submit" style={{ width: "100%", padding: "12px", background: "#46a358", color: "#fff", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer", marginTop: "10px", fontSize: "15px" }}>Register</button>
              </form>
            )}

            <div style={{ margin: "30px 0 20px 0", display: "flex", alignItems: "center", color: "#e5e5e5" }}>
              <div style={{ flex: 1, height: "1px", backgroundColor: "#e5e5e5" }}></div>
              <span style={{ margin: "0 10px", color: "#727272", fontSize: "13px" }}>Or {isLogin ? "login" : "register"} with</span>
              <div style={{ flex: 1, height: "1px", backgroundColor: "#e5e5e5" }}></div>
            </div>

            {/* 4. Google va Facebook bosilganda ham to'g'ridan to'g'ri o'tadi */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <button type="button" onClick={handleRegisterSuccess} style={socialButtonStyle}>
                <img src="https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=20" alt="Google" style={{ width: 18 }} />
                Continue with Google
              </button>
              <button type="button" onClick={handleRegisterSuccess} style={socialButtonStyle}>
                <i className="fa-brands fa-facebook-f" style={{ color: "#1877F2", fontSize: "16px" }}></i>
                Continue with Facebook
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default Header;