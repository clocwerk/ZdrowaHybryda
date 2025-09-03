import { Link, useParams } from "react-router-dom";
import catalogData from "../../../../public/config/katalog.config.json";
import GallerySwiper from "./test";

import "./catalogDetails.scss";
import { PageLayout } from "../../../core/components/layouts/layout";
export const CatalogDetails = () => {
  const { id } = useParams();
  const catalogPost = catalogData.find((post) => String(post.id) === id);

  if (!catalogPost) {
    return <h2>Статтю не знайдено</h2>;
  }
  return (
    <PageLayout
      children={
        <div className="catalog-details__section">
          <div className="catalog-details__container">
            <div className="catalog-details__container-path">
              <Link to="/">
                <p>Dom /</p>
              </Link>
              <Link to="/">
                <p>Katalog /</p>
              </Link>
              <p>
                <span>{catalogPost.name}</span>
              </p>
            </div>
            <div className="catalog-details__content">
              <div className="catalog-details__left">
                <GallerySwiper id={id} />
                {/* <img src={catalogPost.images[0]} alt="" /> */}
              </div>
              <div className="catalog-details__right">
                <h3 className="catalog-details__right-title">
                  {catalogPost.name}
                </h3>
                <div className="catalog-details__right-info">
                  <p className="catalog-details__right-quantity">
                    <span></span>
                    {catalogPost.quantity} szt. w magazynie
                  </p>
                  <p className="catalog-details__right-serial">
                    {catalogPost.serial}
                  </p>
                </div>
                <p className="catalog-details__right-price">
                  {catalogPost.price}
                  <span>zl</span>
                </p>
                <p className="catalog-details__right-label">
                  {catalogPost.label}
                </p>
                <div className="catalog-details__right-features">
                  <p>Сechy</p>
                  {catalogPost.features.map((feature) => (
                    <div
                      key={feature.title}
                      className="catalog-details__right-feature"
                    >
                      <p>{feature.title}</p>
                      <p>{feature.description}</p>
                    </div>
                  ))}
                </div>
                <div className="catalog-details__right-button">
                  <button className="catalog-details__right-button-contact">
                    Skontaktuj się z nami
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    ></PageLayout>
  );
};
