import React, { useState } from "react";
import Modal from "@mui/material/Modal";
import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: (uid) => {},
  closeBuyWindow: () => {},
  openSellWindow: (uid) => {},
  closeSellWindow: () => {},
});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");

  const handleOpenBuyWindow = (uid) => {
    setIsSellWindowOpen(false); // close sell if open
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
  };

  const handleOpenSellWindow = (uid) => {
    setIsBuyWindowOpen(false); // close buy if open
    setIsSellWindowOpen(true);
    setSelectedStockUID(uid);
  };

  const handleCloseSellWindow = () => {
    setIsSellWindowOpen(false);
    setSelectedStockUID("");
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        openSellWindow: handleOpenSellWindow,
        closeSellWindow: handleCloseSellWindow,
      }}
    >
      {props.children}
      <Modal
        open={isBuyWindowOpen || isSellWindowOpen}
        onClose={isBuyWindowOpen ? handleCloseBuyWindow : handleCloseSellWindow}
      >
        <div role="dialog" aria-modal="true" aria-label={isBuyWindowOpen ? "Buy stock" : "Sell stock"}>
          {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID} />}
          {isSellWindowOpen && <SellActionWindow uid={selectedStockUID} />}
        </div>
      </Modal>
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
