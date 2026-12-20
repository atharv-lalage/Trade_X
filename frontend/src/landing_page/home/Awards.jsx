import React from "react";

function Awards() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-12 col-lg-6 p-3 p-xl-5">
          <img src="media/images/largestBroker.svg" alt="Awards" />
        </div>
        <div className="col-12 col-lg-6 p-3 p-xl-5 mt-3">
          <h1>Largest stock broker in India</h1>
          <p className="mb-4 mb-lg-5">
            2+ million TradeX clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>

          <div className="row">
            <div className="col-12 col-lg-6">
              <ul>
                <li>
                  <p>Futures and Option</p>
                </li>
                <li>
                  <p>Commodity derivatives</p>
                </li>
                <li>
                  <p>Currency derivatives</p>
                </li>
              </ul>
            </div>
            <div className="col-12 col-lg-6">
              <ul>
                <li>
                  <p>Stocks &amp; IPO's</p>
                </li>
                <li>
                  <p>Direct mutual funds</p>
                </li>
                <li>
                  <p>Bonds and Govt. Securities</p>
                </li>
              </ul>
            </div>
          </div>
          <img
            src="media/images/pressLogos.png"
            alt="presslogo"
            style={{ width: "90%" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Awards;
