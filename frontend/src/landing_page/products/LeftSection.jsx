import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container ">
      <div className="row">
        <div className="d-none d-lg-block col-lg-1"></div>
        <div className="col-12 col-lg-5 p-3 p-xl-5">
          <img src={imageURL} alt={productName} style={{ width: "100%" }} />
        </div>
        <div className="col-12 col-lg-6 mt-4 mt-lg-5 p-3 p-xl-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className="d-flex flex-wrap gap-3">
            <a href={tryDemo} style={{ textDecoration: "none" }}>
              Try Demo{" "}
              <i className="fa fa-arrow-right" aria-hidden="true"></i>
            </a>
            <a
              href={learnMore}
              style={{ textDecoration: "none" }}
            >
              Learn More{" "}
              <i className="fa fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
          <br />
          <div className="d-flex flex-wrap gap-3">
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" alt="Google Play" />
            </a>
            <a href={appStore}>
              <img src="media/images/appstoreBadge.svg" alt="App Store" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
