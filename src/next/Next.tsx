import './next.css'
function Next(){
  return(
    <div className="navbar">

  <div className="all-categories">
    <i className="fa-solid fa-bars"></i>
    <span>All Categories</span>
  </div>

  <div className="nav-links">

    <a href="#" className="active">
      Choice
    </a>

    <a href="#">
      SuperDeals
    </a>

    <a href="#">
      AliExpress Business
    </a>

    <a href="#">
      Automotive
    </a>

    <a href="#">
      Appliances
    </a>

    <a href="#">
      More
      <i className="fa-solid fa-chevron-down"></i>
    </a>

  </div>

</div>
  )
}

export default Next