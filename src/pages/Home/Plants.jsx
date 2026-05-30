import "./plants.css";
import superr from "../../assets/Super Sale Banner.png";
import { Link } from "react-router-dom";
import img5 from "../../assets//image 7.png"
import img2 from "../../assets//image 2.png"
import ping1 from "../../assets/01.png"
import ping2 from "../../assets/02.png"
import ping3 from "../../assets/03.png"
import ping4 from "../../assets/04.png"



function Plants() {
  return (
    <div>
      <div className="dis">
        
        <div className="All-Plants">
          <div>
            <h2 style={{ marginLeft: "15px", paddingTop: "20px" }}>Categories</h2>
            
            <div style={{ display: "flex", justifyContent: "space-around", color: "#46a358", marginTop: "20px", gap: "20px" }}>
              <h3>House Plants</h3>
              <span>(33)</span>
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "18px", color: "gray", gap: "19px" }}>
              <h3>Potter Plants</h3>
              <span>(12)</span>
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "18px", color: "gray", gap: "75px" }}>
              <h3>Seeds</h3>
              <span>(65)</span>
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "18px", color: "gray", gap: "19px" }}>
              <h3>Small Plants</h3>
              <span>(39)</span>
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "18px", color: "gray", gap: "40px" }}>
              <h3>Big Plants</h3>
              <span>(23)</span>
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "18px", color: "gray", gap: "39px" }}>
              <h3>Succulents</h3>
              <span>(17)</span>
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "18px", color: "gray", gap: "37px" }}>
              <h3>Gardening</h3>
              <span>(19)</span>
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "18px", color: "gray", gap: "33px" }}>
              <h3>Accessories</h3>
              <span>(13)</span>
            </div>

            <h2 style={{ marginLeft: "15px", marginTop: "30px" }}>Price Range</h2>
            <p className="pin1">Price:<span className="span1"> $39 - $1230</span></p>
            <button className="btn2">Filter</button>
            
            <h2 style={{ marginLeft: "15px", marginTop: "25px" }}>Size</h2>
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "18px", color: "gray", gap: "110px" }}>
              <h3>Small</h3>
              <span>(12)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "18px", color: "gray", gap: "86px" }}>
              <h3>Medium</h3>
              <span>(12)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "18px", color: "gray", gap: "110px" }}>
              <h3>Large</h3>
              <span>(65)</span>
            </div>
            
            <img className="ing1" src={superr} alt="Banner" />
          </div>
        </div>

        <div>

          <div className="divli1">
            <div className="bar1">
              <div className="imgg1">
                <div className="imgk"></div>
                <div className="bolin">
                  <div className="divinn">
                    <Link className="linkk" to="/shop"><i className="fa-solid fa-cart-shopping"></i></Link>
                  </div>
                  <div className="divinn">
                    <i className="fa-regular fa-heart"></i>
                  </div>
                  <div className="divinn">
                    <Link className="link" to="/shop"><i className="fa-solid fa-magnifying-glass"></i></Link>
                  </div>
                </div>
              </div>
              <h3>Barberton Daisy</h3>
              <p className="pin12">$119.00</p>
            </div>

            <div className="bar1">
              <div className="imgg2">
                <div className="imgk"></div>
                <div className="bolin">
                  <div className="divinn">
                    <Link className="linkk" to="/shop"><i className="fa-solid fa-cart-shopping"></i></Link>
                  </div>
                  <div className="divinn">
                    <i className="fa-regular fa-heart"></i>
                  </div>
                  <div className="divinn">
                    <Link className="link" to="/shop"><i className="fa-solid fa-magnifying-glass"></i></Link>
                  </div>
                </div>
              </div>
              <h3>Angel Wing Begonia</h3>
              <p className="pin12">$169.00</p>
            </div>

            <div className="bar1">
              <div className="imgg3">
                <div className="imgk"></div>
                <div className="bolin">
                  <div className="divinn">
                    <Link className="linkk" to="/shop"><i className="fa-solid fa-cart-shopping"></i></Link>
                  </div>
                  <div className="divinn">
                    <i className="fa-regular fa-heart"></i>
                  </div>
                  <div className="divinn">
                    <Link className="link" to="/shop"><i className="fa-solid fa-magnifying-glass"></i></Link>
                  </div>
                </div>
              </div>
              <h3>Angel Wing Begonia</h3>
              <p className="pin12">$169.00</p>
            </div>
          </div>

          <div className="divli2">
            <div className="bar1">
              <div className="imgg4">
                <div className="imgk"></div>
                <div className="bolin">
                  <div className="divinn">
                    <Link className="linkk" to="/shop"><i className="fa-solid fa-cart-shopping"></i></Link>
                  </div>
                  <div className="divinn">
                    <i className="fa-regular fa-heart"></i>
                  </div>
                  <div className="divinn">
                    <Link className="link" to="/shop"><i className="fa-solid fa-magnifying-glass"></i></Link>
                  </div>
                </div>
              </div>
              <h3>Barberton Daisy</h3>
              <p className="pin12">$119.00</p>
            </div>

            <div className="bar1">
              <div className="imgg5">
                <div className="imgk"></div>
                <div className="bolin">
                  <div className="divinn">
                    <Link className="linkk" to="/shop"><i className="fa-solid fa-cart-shopping"></i></Link>
                  </div>
                  <div className="divinn">
                    <i className="fa-regular fa-heart"></i>
                  </div>
                  <div className="divinn">
                    <Link className="link" to="/shop"><i className="fa-solid fa-magnifying-glass"></i></Link>
                  </div>
                </div>
              </div>
              <h3>Angel Wing Begonia</h3>
              <p className="pin12">$169.00</p>
            </div>

            <div className="bar1">
              <div className="imgg6">
                <div className="imgk"></div>
                <div className="bolin">
                  <div className="divinn">
                    <Link className="linkk" to="/shop"><i className="fa-solid fa-cart-shopping"></i></Link>
                  </div>
                  <div className="divinn">
                    <i className="fa-regular fa-heart"></i>
                  </div>
                  <div className="divinn">
                    <Link className="link" to="/shop"><i className="fa-solid fa-magnifying-glass"></i></Link>
                  </div>
                </div>
              </div>
              <h3>Angel Wing Begonia</h3>
              <p className="pin12">$169.00</p>
            </div>
          </div>

          <div className="divli2">
            <div className="bar1">
              <div className="imgg7">
                <div className="imgk"></div>
                <div className="bolin">
                  <div className="divinn">
                    <Link className="linkk" to="/shop"><i className="fa-solid fa-cart-shopping"></i></Link>
                  </div>
                  <div className="divinn">
                    <i className="fa-regular fa-heart"></i>
                  </div>
                  <div className="divinn">
                    <Link className="link" to="/shop"><i className="fa-solid fa-magnifying-glass"></i></Link>
                  </div>
                </div>
              </div>
              <h3>Barberton Daisy</h3>
              <p className="pin12">$119.00</p>
            </div>

            <div className="bar1">
              <div className="imgg8">
                <div className="imgk"></div>
                <div className="bolin">
                  <div className="divinn">
                    <Link className="linkk" to="/shop"><i className="fa-solid fa-cart-shopping"></i></Link>
                  </div>
                  <div className="divinn">
                    <i className="fa-regular fa-heart"></i>
                  </div>
                  <div className="divinn">
                    <Link className="link" to="/shop"><i className="fa-solid fa-magnifying-glass"></i></Link>
                  </div>
                </div>
              </div>
              <h3>Angel Wing Begonia</h3>
              <p className="pin12">$169.00</p>
            </div>

            <div className="bar1">
              <div className="imgg6">
                <div className="imgk"></div>
                <div className="bolin">
                  <div className="divinn">
                    <Link className="linkk" to="/shop"><i className="fa-solid fa-cart-shopping"></i></Link>
                  </div>
                  <div className="divinn">
                    <i className="fa-regular fa-heart"></i>
                  </div>
                  <div className="divinn">
                    <Link className="link" to="/shop"><i className="fa-solid fa-magnifying-glass"></i></Link>
                  </div>
                </div>
              </div>
              <h3>Angel Wing Begonia</h3>
              <p className="pin12">$169.00</p>
            </div>
          </div>

        </div> 
      </div>

      <div className="divv">
        <div className="divin3">
            <img src={img5} alt="" />
            <div style={{textAlign:"right"}}>
                <h2>Summer cactus <br />& succulents</h2>
                <p style={{marginTop:10}}>Lorem ipsum, consectetur adipisicing elit. <br /> perferendis dicta quam labore fugit.
                </p>
                <button className="btn3">Find More</button>
            </div>
        </div>
        <div className="divin3">
            <img src={img2} alt="" />
            <div style={{textAlign:"right"}}>
                <h2>Summer cactus <br />& succulents</h2>
                <p style={{marginTop:10}}>Lorem ipsum, consectetur adipisicing elit. <br /> perferendis dicta quam labore fugit.
                </p>
                <button className="btn3">Find More</button>
            </div>
        </div>
      </div>

      <h1 style={{textAlign:"center",marginTop:40,}}>Our Blog Posts</h1>
      <p style={{textAlign:"center",marginTop:10,}}>We are an online plant shop offering a wide range of cheap and trendy plants. </p>
      <div className="tips">
        <div>
          <img className="imggg" src={ping1} alt="" />
          <div className="divvv">
            <p className="pgrn">September 12  I Read in 6 minutes</p>
            <h2 style={{marginTop:7}}>Cactus & Succulent <br />Care Tips</h2>
            <p style={{marginTop:7}}>Cacti are succulents are easy care <br />plants for any home or patio.</p>
            <h3 style={{marginTop:7}}>Read More</h3>
          </div>
        </div>
        <div>
          <img className="imggg" src={ping2} alt="" />
          <div className="divvv">
            <p className="pgrn">September 13  I Read in 2 minutes</p>
            <h2 style={{marginTop:7}}>Top 10 Succulents for <br />Your Home</h2>
            <p style={{marginTop:7}}>Best in hanging baskets. Prefers <br />medium to high light.</p>
            <h3 style={{marginTop:7}}>Read More</h3>
          </div>
        </div>
        <div>
          <img className="imggg" src={ping3} alt="" />
          <div className="divvv">
            <p className="pgrn">September 15  I Read in 3 minutes</p>
            <h2 style={{marginTop:7}}>Cacti & Succulent <br />Care Tips</h2>
            <p style={{marginTop:7}}>Cacti and succulents thrive in <br />containers and because most are..</p>
            <h3 style={{marginTop:7}}>Read More</h3>
          </div>
        </div>
        <div>
          <img className="imggg" src={ping4} alt="" />
          <div className="divvv">
            <p className="pgrn">September 15  I Read in 3 minutes</p>
            <h2 style={{marginTop:7}}>Best Houseplants <br />Room by Room</h2>
            <p style={{marginTop:7}}>The benefits of houseplants are <br />endless. In addition to..</p>
            <h3 style={{marginTop:7}}>Read More</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Plants;