import React, { useState } from 'react';

function Account() {
  const [activeTab, setActiveTab] = useState('Address'); // Default holatda Address bo'limi ochilishi uchun
  const [showPass, setShowPass] = useState({ current: false, new: false, confirm: false });
  const [sameAsBilling, setSameAsBilling] = useState(false);

  const menuItems = [
    { name: 'Account Details', icon: 'fa-regular fa-user' },
    { name: 'Address', icon: 'fa-solid fa-location-dot' },
    { name: 'Orders', icon: 'fa-solid fa-cart-shopping' },
    { name: 'Wishlist', icon: 'fa-regular fa-heart' },
    { name: 'Reports', icon: 'fa-solid fa-chart-line' },
    { name: 'Downloads', icon: 'fa-solid fa-download' },
    { name: 'Support', icon: 'fa-regular fa-life-ring' },
  ];

  // Umumiy input stillari
  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    border: "1px solid #e5e5e5",
    borderRadius: "5px",
    outline: "none",
    fontSize: "14px",
    marginTop: "6px",
    color: "#3d3d3d",
    boxSizing: "border-box"
  };

  const labelStyle = {
    fontSize: "14px",
    color: "#3d3d3d",
    fontWeight: "500"
  };

  return (
    <div style={{ display: "flex", padding: "40px 120px", gap: "60px", fontFamily: "sans-serif", minHeight: "70vh" }}>
      
      {/* CHAP TOMONDAGI MENYU */}
      <div style={{ width: "260px", backgroundColor: "#fbfbfb", padding: "15px 0", borderRadius: "5px", height: "fit-content" }}>
        <h3 style={{ padding: "0 20px", margin: "0 0 15px 0", color: "#3d3d3d", fontSize: "16px", fontWeight: "bold" }}>My Account</h3>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {menuItems.map((item) => (
            <div
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 20px",
                cursor: "pointer",
                fontSize: "14px",
                color: activeTab === item.name ? "#46a358" : "#727272",
                fontWeight: activeTab === item.name ? "bold" : "normal",
                borderLeft: activeTab === item.name ? "5px solid #46a358" : "5px solid transparent",
                backgroundColor: activeTab === item.name ? "#fff" : "transparent",
              }}
            >
              <i className={item.icon}></i>
              {item.name}
            </div>
          ))}
          <hr style={{ border: "none", borderTop: "1px solid #eaeaea", margin: "15px 0" }} />
          <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 20px", cursor: "pointer", fontSize: "14px", color: "#46a358", fontWeight: "bold" }}>
            <i className="fa-solid fa-arrow-right-from-bracket"></i>
            Logout
          </div>
        </div>
      </div>

      {/* O'NG TOMONDAGI DINAMIK KONTENT */}
      <div style={{ flex: 1 }}>
        
        {/* 1. ADDRESS BO'LIMI (YANGI RASMDAGI DIZAYN) */}
        {activeTab === 'Address' && (
          <div>
            <div style={{ display: "flex", justifyContent: "span-between", alignItems: "center", marginBottom: "5px" }}>
              <h3 style={{ margin: 0, color: "#3d3d3d", fontSize: "17px", fontWeight: "bold" }}>Billing Address</h3>
              <button style={{ background: "none", border: "none", color: "#46a358", fontSize: "15px", fontWeight: "600", cursor: "pointer" }}>Add</button>
            </div>
            <p style={{ color: "#727272", fontSize: "13px", margin: "0 0 25px 0" }}>The following addresses will be used on the checkout page by default.</p>

            <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px 40px" }}>
                <div>
                  <label style={labelStyle}>First Name <span style={{ color: "#46a358" }}>*</span></label>
                  <input type="text" style={inputStyle} required />
                </div>
                <div>
                  <label style={labelStyle}>Last Name <span style={{ color: "#46a358" }}>*</span></label>
                  <input type="text" style={inputStyle} required />
                </div>
                <div>
                  <label style={labelStyle}>Country / Region <span style={{ color: "#46a358" }}>*</span></label>
                  <select style={inputStyle} defaultValue="">
                    <option value="" disabled>Select a country / region</option>
                    <option value="uz">Uzbekistan</option>
                    <option value="sa">Saudi Arabia</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Town / City <span style={{ color: "#46a358" }}>*</span></label>
                  <input type="text" style={inputStyle} required />
                </div>
                <div>
                  <label style={labelStyle}>Street Address <span style={{ color: "#46a358" }}>*</span></label>
                  <input type="text" placeholder="House number and street name" style={inputStyle} required />
                </div>
                <div>
                  <label style={labelStyle}>&nbsp;</label>
                  <input type="text" placeholder="Appartment, suite, unit, etc. (optional)" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>State <span style={{ color: "#46a358" }}>*</span></label>
                  <select style={inputStyle} defaultValue="">
                    <option value="" disabled>Select a state</option>
                    <option value="tash">Tashkent</option>
                    <option value="sam">Samarkand</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Zip <span style={{ color: "#46a358" }}>*</span></label>
                  <input type="text" style={inputStyle} required />
                </div>
                <div>
                  <label style={labelStyle}>Email address <span style={{ color: "#46a358" }}>*</span></label>
                  <input type="email" style={inputStyle} required />
                </div>
                <div>
                  <label style={labelStyle}>Phone Number <span style={{ color: "#46a358" }}>*</span></label>
                  <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
                    <select style={{ ...inputStyle, width: "85px", marginTop: 0 }}>
                      <option>+966</option>
                      <option>+998</option>
                    </select>
                    <input type="tel" style={{ ...inputStyle, marginTop: 0 }} required />
                  </div>
                </div>
              </div>

              <button type="submit" style={{ backgroundColor: "#46a358", color: "white", border: "none", padding: "12px 25px", borderRadius: "4px", fontSize: "14px", fontWeight: "bold", cursor: "pointer", width: "fit-content", marginTop: "10px" }}>
                Save Address
              </button>
            </form>

            {/* SHIPPING ADDRESS QISMI */}
            <div style={{ marginTop: "50px", borderTop: "1px solid #eaeaea", paddingTop: "30px" }}>
              <div style={{ display: "flex", justifyContent: "span-between", alignItems: "center", marginBottom: "5px" }}>
                <h3 style={{ margin: 0, color: "#3d3d3d", fontSize: "17px", fontWeight: "bold" }}>Shipping Address</h3>
                <button style={{ background: "none", border: "none", color: "#46a358", fontSize: "15px", fontWeight: "600", cursor: "pointer" }}>Add</button>
              </div>
              <p style={{ color: "#727272", fontSize: "13px", margin: "0 0 20px 0" }}>You have not set up this type of address yet.</p>
              
              <div 
                onClick={() => setSameAsBilling(!sameAsBilling)} 
                style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", fontSize: "14px", color: "#3d3d3d" }}
              >
                <div style={{ width: "18px", height: "18px", borderRadius: "50%", border: "2px solid #46a358", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {sameAsBilling && <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#46a358" }}></div>}
                </div>
                Same as billing address
              </div>
            </div>
          </div>
        )}

        {/* 2. ACCOUNT DETAILS BO'LIMI (ESKI PERSONAL INFORMATION DIZAYNI) */}
        {activeTab === 'Account Details' && (
          <div>
            <h3 style={{ margin: "0 0 25px 0", color: "#3d3d3d", fontSize: "16px", fontWeight: "bold" }}>Personal Information</h3>
            <form style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px 40px" }}>
                <div>
                  <label style={labelStyle}>First Name <span style={{ color: "red" }}>*</span></label>
                  <input type="text" style={inputStyle} required />
                </div>
                <div>
                  <label style={labelStyle}>Last Name <span style={{ color: "red" }}>*</span></label>
                  <input type="text" style={inputStyle} required />
                </div>
                <div>
                  <label style={labelStyle}>Email address <span style={{ color: "red" }}>*</span></label>
                  <input type="email" style={inputStyle} required />
                </div>
                <div>
                  <label style={labelStyle}>Phone Number <span style={{ color: "red" }}>*</span></label>
                  <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
                    <select style={{ ...inputStyle, width: "80px", marginTop: 0 }}><option>+966</option><option>+998</option></select>
                    <input type="tel" style={{ ...inputStyle, marginTop: 0 }} required />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Username <span style={{ color: "red" }}>*</span></label>
                  <input type="text" style={inputStyle} required />
                </div>
                <div>
                  <label style={labelStyle}>Photo</label>
                  <div style={{ display: "flex", alignItems: "center", gap: "15px", marginTop: "8px" }}>
                    <div style={{ width: "50px", height: "50px", borderRadius: "50%", border: "1px solid #46a358", display: "flex", alignItems: "center", justifyContent: "center", color: "#46a358" }}><i className="fa-solid fa-globe" style={{ fontSize: "20px" }}></i></div>
                    <button type="button" style={{ backgroundColor: "#46a358", color: "white", border: "none", padding: "8px 18px", borderRadius: "4px", fontSize: "14px", cursor: "pointer", fontWeight: "500" }}>Change</button>
                    <span style={{ color: "#727272", fontSize: "14px", cursor: "pointer" }}>Remove</span>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "15px", display: "flex", flexDirection: "column", gap: "20px", maxWidth: "500px" }}>
                <h4 style={{ margin: 0, color: "#3d3d3d", fontSize: "15px", fontWeight: "bold" }}>Password change</h4>
                <div style={{ position: "relative" }}>
                  <label style={labelStyle}>Current password</label>
                  <input type={showPass.current ? "text" : "password"} style={inputStyle} />
                  <i onClick={() => setShowPass({ ...showPass, current: !showPass.current })} className={showPass.current ? "fa-regular fa-eye" : "fa-regular fa-eye-slash"} style={{ position: "absolute", right: "12px", bottom: "12px", color: "#727272", cursor: "pointer" }}></i>
                </div>
                <div style={{ position: "relative" }}>
                  <label style={labelStyle}>New password</label>
                  <input type={showPass.new ? "text" : "password"} style={inputStyle} />
                  <i onClick={() => setShowPass({ ...showPass, new: !showPass.new })} className={showPass.new ? "fa-regular fa-eye" : "fa-regular fa-eye-slash"} style={{ position: "absolute", right: "12px", bottom: "12px", color: "#727272", cursor: "pointer" }}></i>
                </div>
                <div style={{ position: "relative" }}>
                  <label style={labelStyle}>Confirm new password</label>
                  <input type={showPass.confirm ? "text" : "password"} style={inputStyle} />
                  <i onClick={() => setShowPass({ ...showPass, confirm: !showPass.confirm })} className={showPass.confirm ? "fa-regular fa-eye" : "fa-regular fa-eye-slash"} style={{ position: "absolute", right: "12px", bottom: "12px", color: "#727272", cursor: "pointer" }}></i>
                </div>
              </div>

              <button type="submit" style={{ backgroundColor: "#46a358", color: "white", border: "none", padding: "12px 25px", borderRadius: "4px", fontSize: "14px", fontWeight: "bold", cursor: "pointer", width: "fit-content", marginTop: "10px" }}>Save Change</button>
            </form>
          </div>
        )}

        {/* 3. BOSHQA BO'LIMLAR UCHUN BACKUP */}
        {activeTab !== 'Address' && activeTab !== 'Account Details' && (
          <div style={{ textAlign: "center", padding: "50px 0", color: "#727272" }}>
            <h3>{activeTab} bo'limi kontenti</h3>
            <p>Ushbu bo'lim loyihaning keyingi bosqichlarida ulanadi.</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Account;