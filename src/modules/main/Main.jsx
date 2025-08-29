import React from "react";
import { PageLayout } from "../../core/components/layouts/layout";
import { Youtube } from "./components/youtube/Youtube.component";
import { CatalogPreview } from "./components/catalog-preview/catalog-preview.component";
import { About } from "./components/about/about";
import { Blog } from "./components/blog/blog";
import { Info } from "./components/info/info.component";

export const MainPage = () => {
  return (
    <PageLayout
      children={
        <>
          <About />
          <Youtube />
          <CatalogPreview />
          <Blog />
          <Info />
        </>
      }
    ></PageLayout>
  );
};
