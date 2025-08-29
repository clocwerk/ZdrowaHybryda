import React from "react";
import { Header } from "./header";
import { Footer } from "./footer";

export const PageLayout = ({ children }) => {
  return (
    <div className="layout">
      <Header />
      <div>{children}</div>
      <Footer />
    </div>
  );
};
