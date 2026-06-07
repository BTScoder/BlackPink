// import { useEffect } from "react";
// import useEmblaCarousel from "embla-carousel-react";
// import Autoplay from "embla-carousel-autoplay";
// import { div } from "framer-motion/client";
function Brands() {
  //   const logos = ["/logo1.png", "/logo2.png", "/logo3.png", "/logo4.png"];
  const logos = [
    "/brands/jisoo/dior.png",
    "/brands/jisoo/cartier.png",
    "/brands/jisoo/tommy.png",
    "/brands/jisoo/dyson.png",
    "/brands/jisoo/kitty.png",
    "/brands/jisoo/alo.png",
    "/brands/jisoo/blisoo.png",
    // "/brands/jisoo/dior.png",
  ];
  //   const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div className="animate-marquee flex w-max gap-10">
        {[...logos, ...logos].map((logo, index) => (
          <div className="h-25 w-35" key={index}>
            <img src={logo} alt="" className="h-full w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Brands;
