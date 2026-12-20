import React from "react";

function Universe() {
  return (
    <div className="container p-3 p-xl-5 mb-4">
      <div className="row text-center">
        <h1 className="mt-4 mt-lg-5 fs-3">The TradeX Universe</h1>
        <p className="fs-5 mt-2 mb-3">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>
      <div className="row text-center mt-3">
        <div className="col-12 col-sm-4 p-3">
          <img
            src="media/images/smallcaselogo.png"
            alt="Smallcase logo"
            style={{ maxWidth: "150px", height: "auto" }}
          />
          <p className="text-small text-muted mt-3">
            Thematic investing platform
          </p>
        </div>
        <div className="col-12 col-sm-4 p-3">
          <img
            src="media/images/streakLogo.png"
            alt="Streak logo"
            style={{ maxWidth: "150px", height: "auto" }}
          />
          <p className="text-small text-muted mt-3">Algo &amp; strategy platform</p>
        </div>
        <div className="col-12 col-sm-4 p-3">
          <img
            src="media/images/sensibullLogo.svg"
            alt="Sensibull logo"
            style={{ maxWidth: "150px", height: "auto" }}
          />
          <p className="text-small text-muted mt-3">Option trading platform</p>
        </div>
      </div>
      <div className="row text-center mt-4">
        <div className="col-12 col-sm-4 p-3">
          <img
            src="media/images/zerodhaFundhouse.png"
            alt="Fundhouse"
            style={{ maxWidth: "150px", height: "auto" }}
          />
          <p className="text-small text-muted mt-3">Asset management</p>
        </div>
        <div className="col-12 col-sm-4 p-3">
          <img
            src="media/images/goldenpiLogo.png"
            alt="GoldenPi"
            style={{ maxWidth: "150px", height: "auto" }}
          />
          <p className="text-small text-muted mt-3">Bonds trading platform</p>
        </div>
        <div className="col-12 col-sm-4 p-3">
          <img
            src="media/images/dittologo.png"
            alt="Ditto"
            style={{ maxWidth: "150px", height: "auto" }}
          />
          <p className="text-small text-muted mt-3">Insurance</p>
        </div>
      </div>
      <div className="row text-center">
        <button
          className="px-4 py-2 w-auto mx-auto btn btn-primary fs-5 mb-4 mb-lg-5 mt-4"
        >
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default Universe;
