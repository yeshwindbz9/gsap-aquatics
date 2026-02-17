import React from "react";
import { petLists, decorLists } from "../../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Aquatics = () => {
  useGSAP(() => {
    const parallaxTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#aquatics",
        start: "top 30%",
        end: "bottom 80%",
        scrub: true,
      },
    });

    parallaxTimeline
      .from("#c-left-leaf", {
        x: -100,
        y: 100,
      })
      .from("#c-right-leaf", {
        x: 100,
        y: 100,
      });
  }, []);

  return (
    <section id="aquatics" className="noisy">
      <img
        src={`${import.meta.env.BASE_URL}images/aquatic-left-leaf.png`}
        alt="l-leaf"
        id="c-left-leaf"
      />
      <img
        src={`${import.meta.env.BASE_URL}images/aquatic-right-leaf.png`}
        alt="r-leaf"
        id="c-right-leaf"
      />
      <div className="list">
        <div className="popular">
          <h2>Trending Aquatic Friends</h2>
          <ul>
            {petLists.map(({ name, country, detail, price }) => (
              <li key={name}>
                <div className="md:me-28">
                  <h3>{name}</h3>
                  <p>
                    {country} | {detail}
                  </p>
                  <span>{price}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="loved">
          <h2>Popular Tank Decors</h2>
          <ul>
            {decorLists.map(({ name, country, detail, price }) => (
              <li key={name}>
                <div className="me-28">
                  <h3>{name}</h3>
                  <p>
                    {country} | {detail}
                  </p>
                  <span>{price}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Aquatics;
