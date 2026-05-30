import "./footer.css"
import group from "../assets/Group 23.png"
import grensho from "../assets/Group.png"
import visa from "../assets/image 16.png"



function Footer(){
    return(
        <div>
            <img style={{paddingLeft:145,marginTop:120,width:1390}} src={group} alt="" />
            <div className="divgren">
                <img src={grensho} alt="" />
                <p>70 West Buckingham Ave. <br />
                Farmingdale, NY 11735</p>
                <p>contact@greenshop.com</p>
                +998 77 278 18 08
            </div>
            <div className="divs">
                <div style={{lineHeight:1.4}}>
                    <h2>My Account</h2>
                    <p>My Account</p>
                    <p>Our stores</p>
                    <p>Contact us</p>
                    <p>Career</p>
                    <p>Spaciels</p>
                </div>
                <div style={{lineHeight:1.4}}>
                    <h2>Help & Guide</h2>
                    <p>My Account</p>
                    <p>Our stores</p>
                    <p>Contact us</p>
                    <p>Career</p>
                    <p>Spaciels</p>
                </div>

                <div style={{lineHeight:1.4}}>
                    <h2>Categories</h2>
                    <p>My Account</p>
                    <p>Our stores</p>
                    <p>Contact us</p>
                    <p>Career</p>
                    <p>Spaciels</p>
                </div>
                <div style={{lineHeight:2.2}}>
                    <h2>Social Media</h2>
                    <p>f insta qush IN  yutube</p>
                    <h2>We accept</h2>
                    <img src={visa} alt="" />
                </div>

            </div>
            
        </div>
    )
}

export default Footer;