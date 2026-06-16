import './header.css'
function Header(){
    return(     
  <header className="header">

    
    <div className="logo">
      <span>Ali</span>Express
    </div>

   
    <div className="search-box">
      <input type="text" placeholder="Jewelry 18k Real Gold" />

      <div className="search-icons">
        <i className="fa-solid fa-camera"></i>
        <i className="fa-solid fa-magnifying-glass"></i>
      </div>
    </div>

  
    <div className="right-menu">

      <div className="menu-item">
        <i className="fa-solid fa-qrcode"></i>
        <span>Download the AliExpress app</span>
      </div>

      <div className="menu-item">
        <span>EN / ETB</span>
      </div>

      <div className="menu-item">
        <i className="fa-regular fa-user"></i>
        <span>
            Welcome<br />
            <b>Sign in / Register</b>
            </span>
      </div>

      <div className="menu-item cart">
        <i className="fa-solid fa-cart-shopping"></i>
        <div className="cart-count">0</div>
        <span>Cart</span>
      </div>

    </div>

  </header>


            

    )
}

export default Header