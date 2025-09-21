import { useMemo, useState } from "react";
import Slider from "react-slick";

const ImageSliderBottom = ({ images }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const randomImages = useMemo(() => {
    if (images.length <= 4) return images;
    const shuffled = [...images].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 4);
  }, [images]);

  const rotations = useMemo(() => {
    return randomImages.map(() => Math.floor(Math.random() * 11) - 5); // -5 to 5 degrees
  }, [randomImages]);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
  };

  return (
    <div className="fixed bottom-0 left-15 w-full p-4 z-50">
      <Slider {...settings}>
        {randomImages.map((img, idx) => {
          const isHovered = hoveredIndex === idx;
          return (
            <div
              key={idx}
              className="px-1 py-2 transition-all duration-1000"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={img}
                alt={`Slide ${idx}`}
                className={`w-64 h-64 object-cover rounded-lg border-2 border-orange-100 transition-transform duration-300`}
                style={{
                  transform: `
                    rotate(${rotations[idx]}deg) 
                    scale(${isHovered ? 1.02 : 0.95})
                  `,
                  filter: hoveredIndex !== null && !isHovered ? "grayscale(90%) brightness(80%)" : "none",
                  transformOrigin: "center",
                }}
              />
              
            </div>
          );
        })}
      </Slider>
    </div>
  );
};

export default ImageSliderBottom;
