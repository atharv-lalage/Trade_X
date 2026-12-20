import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <div className="container p-3 p-xl-5 mb-4">
      <div className="row text-center">
        <h1 className="mt-4 mt-lg-5">Open a TradeX account</h1>
        <p className="fs-4 mt-2 mb-3">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&amp;O trades.
        </p>
        <Link
          className="px-4 py-2 w-auto mx-auto btn btn-primary fs-5 mb-4 mb-lg-5 mt-4"
          to="/signup"
        >
          Sign up for free
        </Link>
      </div>
    </div>
  );
}

export default OpenAccount;
