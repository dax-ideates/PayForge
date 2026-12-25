function Hero() {
    return (
      <div className="hero">
        <div className="herotxt">
          <div className="tagline">
            Deploy & Price Your Merchant Payment Fleet
          </div>
          <div className="herotext">
            Compare buy and rent, bulk tier discount, GST Split, and annual TCO
            for multi-outlet Indian merchants.
          </div>
          <div className="herobuttons">
            <button className="explorefleet">Explore Fleet</button>
            <button className="quotehistory">Quote History</button>
          </div>
        </div>
        <div className="heroimg">
          <img src="/posmachine.webp" height={200} width={200} />
        </div>
      </div>
    );
}

export default Hero;