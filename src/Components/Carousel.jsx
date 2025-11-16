import React, { useCallback, useEffect, useState } from "react";

const Carousel = () => {
  const [currentSlider, setCurrentSlider] = useState(0);
  const sliders = [
    "https://i.ibb.co.com/xqt4M1zJ/628844-13299918-2507361-c5cb71be-thumbnail.png",
    "https://i.ibb.co.com/nqKbYvG7/download-5.jpg",
    "https://i.ibb.co.com/qFn09T9P/download-6.jpg",
    "https://i.ibb.co.com/7x1dRFGk/images.jpg",
    "https://i.ibb.co.com/wFqwZ4k6/images-2.jpg",
  ];
  const nextSlider = useCallback(() => {
    setCurrentSlider((currentSlider) =>
      currentSlider === sliders.length - 1 ? 0 : currentSlider + 1
    );
  }, [sliders.length]);
  useEffect(() => {
    const intervalId = setInterval(() => {
      nextSlider();
    }, 3000);
    return () => clearInterval(intervalId);
  }, [nextSlider, currentSlider]);
  return (
    <div className="mb-4">
      <div className="mx-auto h-full min-w-[100%] md:h-[540px]">
        <div className="relative overflow-hidden">
          {/* dots */}
          <div className="absolute bottom-1/2 right-0 z-50 flex h-fit w-fit rotate-90 gap-1 rounded-full">
            {sliders.map((_, inx) => (
              <button
                key={inx}
                onClick={() => setCurrentSlider(inx)}
                className={`rounded-full bg-white duration-300 ${
                  currentSlider === inx ? "w-10" : "w-2"
                } h-2`}
              ></button>
            ))}
          </div>
          {/* slider container */}
          <div
            className="relative flex h-60 transform-gpu flex-col duration-300 ease-linear sm:h-96 md:h-[540px]"
            style={{ transform: `translateY(-${currentSlider * 100}%)` }}
          >
            {/* sliders */}
            {sliders.map((_, inx) => (
              <div
                key={inx}
                className="relative min-w-full duration-200 before:absolute before:inset-0 before:-z-10 before:flex before:items-center before:justify-center before:bg-black/20 before:text-3xl before:text-black/40 before:content-['Image']"
              >
                <img
                  width={1200}
                  height={540}
                  src={_}
                  className="h-60 w-full object-cover sm:h-96 md:h-[540px]"
                  alt={`Slider - ${inx + 1}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
