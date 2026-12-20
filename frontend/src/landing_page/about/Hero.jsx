import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-3 p-xl-5 mb-4 mb-lg-5 mt-4 mt-lg-5">
        <h1 className="fs-3 text-center">
          We pioneered the discount broking model in India.
          <br />
          Now, we are breaking ground with our technology.
        </h1>
      </div>
      <div className="row p-3 p-xl-5 mt-4 mt-lg-5 border-top  text-muted fs-6">
        <div className="col-12 col-lg-6">
          <p>
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology. We named the company TradeX,
            a combination of Trade and "X", the English word for Trading.
            <br />
            <br /> Today, our disruptive pricing models and in-house technology
            have made us the biggest stock broker in India.
            <br />
            <br /> Over 1.6+ crore clients place billions of orders every year
            through our powerful ecosystem of investment platforms, contributing
            over 15% of all Indian retail trading volumes.
          </p>
        </div>
        <div className="col-12 col-lg-6">
          <p>
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
            <br />
            <br />
            <a href="" style={{ textDecoration: "none" }}>
              Rainmatter
            </a>
            , our fintech fund and incubator, has invested in several fintech
            startups with the goal of growing the Indian capital markets.
            <br />
            <br />
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our blog or see what the media is saying about
            us or learn more about our business and product{" "}
            <a href="" style={{ textDecoration: "none" }}>
              philosophies
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
