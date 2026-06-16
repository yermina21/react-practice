import './Today.css'
export function Today() {
    return(
      <div>
        <div className="deals-section">

  <h1 className="deals-title">Today's deals</h1>

  <div className="deals-container">

    {/* Left Side */}
    <div className="deals-left">

      <h2>SuperDeals</h2>

      <div className="timer">
        <i className="fa-solid fa-clock"></i>
        <span>Ends in: 23:24:52</span>
      </div>

      <button>Shop now</button>

    </div>

    {/* Products */}
    <div className="products">

      {/* Product 1 */}
      <div className="product-card">

        <img
          src="https://ae-pic-a1.aliexpress-media.com/kf/Scfc9c36739d14f33ab4e8a0b216fc744G.jpg_480x480q75.jpg_.avif"
          alt=""
        />

        <p>
          Fast Delivery 2.5 Ton Mini Excavator...
        </p>

        <h3>ETB 214,103.34</h3>

        <del>ETB 859,247.76</del>

        <div className="discount">-75%</div>

      </div>

      {/* Product 2 */}
      <div className="product-card">

        <img
          src="https://ae-pic-a1.aliexpress-media.com/kf/Sc0b9f3a547d24fd1ba0cad78344ded5bI.jpg_480x480q75.jpg_.avif"
          alt=""
        />

        <p>
          ABIR VC205 Cordless Handheld...
        </p>

        <h3>ETB 24,801.10</h3>

        <del>ETB 85,032.34</del>

        <div className="discount">-70%</div>

      </div>

      {/* Product 3 */}
      <div className="product-card">

        <img
          src="https://www.aliexpress.com/ssr/300002660/Deals-HomePage?spm=a2g0o.home.superdeal.1.236e6278oEkUL6&disableNav=YES&pha_manifest=ssr&_immersiveMode=true&businessCode=guide&source=superdeals"
          alt=""
        />

        <p>
          Kinky Curly Bob Wig with 13x4 Breathab...
        </p>

        <h3>ETB 4,713.25</h3>

        <del>ETB 20,492.38</del>

        <div className="discount">-77%</div>

      </div>

      {/* Product 4 */}
      <div className="product-card">

        <img
          src="https://ae-pic-a1.aliexpress-media.com/kf/S069f5c13e86e444d98a4b1d470537869q.jpg_480x480q75.jpg_.avif"
          alt=""
        />

        <p>
          Retro High-End Luxury Gold Watch...
        </p>

        <h3>ETB 3,903.35</h3>

        <del>ETB 9,608.24</del>

        <div className="discount">-59%</div>

      </div>

    </div>

  </div>

</div>
</div>
    )
}

