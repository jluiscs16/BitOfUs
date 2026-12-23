import bitOfUsLogo from "../../assets/BitOfUs.png"
import "./Logo.css"

function Logo() {
    return (
        <div className="brand__container">
            <a href="#" className="brand">
                <img src={bitOfUsLogo} alt="BitOfUs Logo" className="logo"/>
                <div className="info">
                    <h1 className="title">BitOfUs</h1>
                    <p className="subtitle">One pixel, one story</p>                                                
                </div>
            </a>
        </div>
    )
}

export default Logo;