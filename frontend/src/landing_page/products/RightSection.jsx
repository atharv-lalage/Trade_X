import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container mt-4 mt-lg-5">
      <div className="row">
        <div className="col-12 col-lg-6 mt-4 mt-lg-5 p-3 p-xl-5">
          <h1 className="mt-4 mt-lg-5">{productName}</h1>
          <p>{productDescription}</p>
          <a href={learnMore} style={{ textDecoration: "none" }}>
            Learn More{" "}
            <i className="fa fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>

        <div className="col-12 col-lg-5 order-first order-lg-0 p-3 p-xl-5">
          <img src={imageURL} alt={productName} style={{ width: "100%" }} />
        </div>

        <div className="d-none d-lg-block col-lg-1"></div>
      </div>
    </div>
  );
}

export default RightSection;
