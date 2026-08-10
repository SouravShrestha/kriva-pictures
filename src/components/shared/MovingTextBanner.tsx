import { Fragment } from "react";
import Marquee from "react-fast-marquee";
import texts from "@/resources/texts";

const MovingTextBanner = () => (
  <div
    className="overflow-hidden relative"
    style={{ height: "48px" }}
  >
    <Marquee
      gradient={false}
      speed={20}
      pauseOnHover={false}
      className="flex items-center h-full"
    >
      <div className="flex items-center">
        {[
          ...texts.movingTextBanner.textItems,
          ...texts.movingTextBanner.textItems,
          ...texts.movingTextBanner.textItems,
        ].map((item, idx) => (
          <Fragment key={idx}>
            <span className="mx-8 md:mx-10 text-sm font-ubermove tracking-wide">{item}</span>
          </Fragment>
        ))}
      </div>
    </Marquee>
  </div>
);

export default MovingTextBanner;
