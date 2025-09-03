import React from "react";
import { Link, useParams } from "react-router-dom";
import blogData from "../../../../public/config/blog.config.json";
import "./servicesDetails.scss";
import { PageLayout } from "../../../core/components/layouts/layout";

export const ServicesDetails = () => {
  const { id } = useParams();
  const blogPost = blogData.find((post) => String(post.id) === id);

  if (!blogPost) {
    return <h2>Статтю не знайдено</h2>;
  }

  return (
    <PageLayout
      children={
        <div className="services-details__section">
          <div className="services-details__container">
            <div className="services-details__container-path">
              <Link to="/">
                <p>Dom /</p>
              </Link>

              <Link to="/">
                <p>Usługi /</p>
              </Link>
              <p>
                <span>{blogPost.title}</span>
              </p>
            </div>

            <div className="services-details__content">
              <div className="services-details__left">
                <img src={blogPost.img} alt="" />
              </div>
              <div className="services-details__right">
                <div className="services-details__right-info">
                  <h3 className="services-details__right-title">
                    {blogPost.title}
                  </h3>
                  <p className="services-details__right-error">
                    Numer błędu: <span>{blogPost.error}</span>
                  </p>
                  <p className="services-details__right-brand">
                    Marka samochodu: <span>{blogPost.brand}</span>
                  </p>
                  <p className="services-details__right-price">
                    {blogPost.price}

                    <span>-</span>
                    {blogPost.price}
                    <span>zl</span>
                  </p>
                  <p className="services-details__right-label">
                    {blogPost.label}
                  </p>
                </div>
                <div className="services-details__right-button">
                  <button className="services-details__right-button-contact">
                    Skontaktuj się z nami
                  </button>
                  <button
                    onClick={() =>
                      window.open("https://www.youtube.com", "_blank")
                    }
                    className="services-details__right-button-youtube"
                  >
                    <svg
                      width="22"
                      height="15"
                      viewBox="0 0 22 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M11 0C11.9405 0 12.9052 0.0206251 13.8402 0.0543751L14.9446 0.0993749L16.0017 0.152813L16.9917 0.21L17.8959 0.27C18.8773 0.333648 19.8009 0.690407 20.504 1.27744C21.207 1.86447 21.6445 2.64412 21.7393 3.47906L21.7833 3.8775L21.8658 4.73062C21.9428 5.61469 22 6.57844 22 7.5C22 8.42156 21.9428 9.38531 21.8658 10.2694L21.7833 11.1225L21.7393 11.5209C21.6445 12.356 21.2068 13.1358 20.5035 13.7228C19.8002 14.3099 18.8764 14.6666 17.8948 14.73L16.9928 14.7891L16.0028 14.8472L14.9446 14.9006L13.8402 14.9456C12.894 14.9806 11.9471 14.9987 11 15C10.0529 14.9987 9.10599 14.9806 8.1598 14.9456L7.0554 14.9006L5.9983 14.8472L5.0083 14.7891L4.1041 14.73C3.12269 14.6664 2.19912 14.3096 1.49605 13.7226C0.792977 13.1355 0.35551 12.3559 0.2607 11.5209L0.2167 11.1225L0.1342 10.2694C0.050416 9.34793 0.0056536 8.4242 0 7.5C0 6.57844 0.0572 5.61469 0.1342 4.73062L0.2167 3.8775L0.2607 3.47906C0.355473 2.64427 0.792783 1.86474 1.49563 1.27772C2.19848 0.690711 3.12179 0.333859 4.103 0.27L5.0061 0.21L5.9961 0.152813L7.0543 0.0993749L8.1587 0.0543751C9.10525 0.0194317 10.0526 0.00130273 11 0ZM8.8 5.22656V9.77344C8.8 10.2066 9.35 10.4766 9.79 10.2609L14.41 7.9875C14.5105 7.93818 14.594 7.86715 14.6521 7.78156C14.7102 7.69598 14.7407 7.59886 14.7407 7.5C14.7407 7.40114 14.7102 7.30402 14.6521 7.21844C14.594 7.13285 14.5105 7.06182 14.41 7.0125L9.79 4.74C9.68964 4.69061 9.57578 4.66462 9.45989 4.66464C9.344 4.66466 9.23016 4.69068 9.12982 4.74009C9.02947 4.7895 8.94616 4.86056 8.88826 4.94612C8.83037 5.03168 8.79993 5.12873 8.8 5.2275V5.22656Z"
                        fill="white"
                      />
                    </svg>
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
