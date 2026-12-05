
import { Button } from 'react-bootstrap';
import Carousel from 'react-bootstrap/Carousel';
import { NavLink } from 'react-router-dom';
function CarouselComponents() {
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1920&q=85",
      title: "Explore The World",
      description: "Discover beautiful destinations and create unforgettable travel memories.",
      label: "Adventure Awaits"
    },
    {
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=85",
      title: "Discover The Mountains",
      description: "Experience breathtaking mountain views and peaceful nature escapes.",
      label: "Nature & Adventure"
    },
    {
      image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1920&q=85",
      title: "Find Your Paradise",
      description: "Explore amazing places and experience the beauty of nature.",
      label: "Explore More"
    }
  ];

  return (
    <Carousel fade interval={4000} pause="hover">
      {slides.map((slide, index) => (
        <Carousel.Item key={index}>
          <img
            src={slide.image}
            alt={slide.title}
            className="d-block w-100"
            style={{
              height: "550px",
              objectFit: "cover",
              objectPosition: "center"
            }}
          />

          <Carousel.Caption
            style={{
              bottom: "100px",
              textShadow: "0 2px 10px rgba(0,0,0,0.8)"
            }}
          >
            <Button
              as={NavLink}
              to="/trips"
              variant="light"
              style={{
                background: "rgba(255,255,255,0.2)",
                color: "white",
                padding: "10px 25px",
                borderRadius: "30px",
                fontSize: "14px",
                letterSpacing: "1px",
                border: "1px solid white",
                textDecoration: "none"
              }}
            >
              Explore Trips
            </Button>

            <h1 className="fw-bold mt-4"
              style={{ fontSize: "clamp(28px, 5vw, 52px)" }}
            >
              {slide.title}
            </h1>

            <p style={{ fontSize: "clamp(14px, 2vw, 19px)" }}>
              {slide.description}
            </p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default CarouselComponents;
