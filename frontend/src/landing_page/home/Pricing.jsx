import React from "react";

function Pricing() {
  return (
    <div className="container mt-4 mt-lg-5 ">
      <div className="row">
        <div className="col-12 col-lg-4">
          <h1 className="mb-3 fs-2">Unbeatable pricing</h1>
          <p>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="" style={{ textDecoration: "none" }}>
            See Pricing{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>

        <div className="d-none d-lg-block col-lg-2"></div>

        <div className="col-12 col-lg-6 mt-4 mt-lg-0 mb-4 mb-lg-5">
          <div className="row text-center">
            <div className="col p-3 border">
              <h1 className="mb-3">
                <i className="fa fa-inr" aria-hidden="true"></i>0
              </h1>
              <p>
                Free equity delivery and <br />
                direct mutual funds
              </p>
            </div>
            <div className="col p-3 border">
              <h1 className="mb-3">
                <i className="fa fa-inr" aria-hidden="true"></i>20
              </h1>
              <p>Intraday and F&amp;O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
