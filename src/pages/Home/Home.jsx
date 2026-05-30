import "./home.css"
import unlo from "../../assets/01 1.png"
import Plants from "./Plants";



function Home(){
    return(
        <>
        <div className="div1">
        <div className="grenshop">
            <div>
                <p>Welcome to GreenShop</p>
                <h1>LET'S MAKE A <br />
                BETTER <span>PLANET</span></h1>
                <p className="p">
                We are an online plant shop offering a wide range of cheap and trendy plants. Use <br />our plants to create an unique Urban Jungle. Order your favorite plants!
                </p>
                <button>SHOP NOW</button>
            </div>
            <img src={unlo} alt="" />
        </div>
        </div>
        <Plants/>
        </>
    )
}
export default Home;