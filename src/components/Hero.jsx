const Hero=()=>{
    return(
        <main className="hero">
            <div className="hero-content">
                <h1>Your feet deserves the best</h1>
                <p>your feet deserves the best,we are here to help you with your shoes.</p>
                <div className="hero-btn">
                    <button>Shop now</button>
                    <button className="secondary-btn">Category</button>
                </div>
                 <div className="shopping">
                        <p>Also Available on</p>
                        <div className="brand-icon">
                            <img src="public/amazon.png"/>
                            <img src="public/facebook.png"/>
                        </div>
                    </div>
            </div>
            <div className="hero-image">
                <img src="shoes.png"/>
            </div>
        </main>
    );
};
export default Hero;