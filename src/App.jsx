import React, { useEffect, useState } from "react";

const ImageGallery = () => {
  const [images, setImages] = useState([]);
  const [index, setIndex] = useState(0);

  const IMAGES_PER_PAGE = 4;

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        // Extract all images from products
        const allImages = data.products.flatMap((product) => product.images);
        setImages(allImages);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleNext = () => {
    if (index + IMAGES_PER_PAGE < images.length) {
      setIndex(index + IMAGES_PER_PAGE);
    }
  };

  const handlePrev = () => {
    if (index - IMAGES_PER_PAGE >= 0) {
      setIndex(index - IMAGES_PER_PAGE);
    }
  };

  const visibleImages = images.slice(index, index + IMAGES_PER_PAGE);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>DummyJSON Image Gallery</h2>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" , backgroundColor: "lightcoral" }}>
        {visibleImages.map((img, i) => (
          <img
            key={i}
            src={img}
            alt="product"
            width="250"
            height="250"
            style={{ objectFit: "cover" }}
          />
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        <button onClick={handlePrev} disabled={index === 0}>
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={index + IMAGES_PER_PAGE >= images.length}
          style={{ marginLeft: "10px" }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ImageGallery;