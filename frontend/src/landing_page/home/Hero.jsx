import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <>
      <div className="container p-3 p-xl-5 mb-4">
        <div className="row text-center">
          <img
            src="media/images/homeHero.png"
            alt="Hero img"
            className="mb-4 mb-lg-5"
          />
          <h1 className="mt-4 mt-lg-5">Invest in everything</h1>
          <p className="fs-4 mt-2 mb-3">
            Online platform to invest in stocks, derivatives, mutual funds, ETFs,
            bonds, and more
          </p>
          <Link
            className="px-4 py-2 w-auto mx-auto btn btn-primary fs-5 mb-4 mb-lg-5 mt-4"
            to="/signup"
          >
            Sign up for free
          </Link>
        </div>
      </div>
    </>
  );
}

export default Hero;
