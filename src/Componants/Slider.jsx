import React, { useState, useEffect } from "react";

function Slider() {
  const slides = [
    {
      id: 1,
      title: "Hello, I'm Amit Vasava",
      subtitle: "React Developer",
      description:
        "Passionate about building responsive and modern web applications using React JS.",
      button: "View Work",
    },
    {
      id: 2,
      title: "My Skills",
      subtitle: "Frontend Technologies",
      description:
        "HTML, CSS, JavaScript, React JS, Bootstrap, Git & GitHub.",
      button: "Explore Skills",
    },
    {
      id: 3,
      title: "Featured Project",
      subtitle: "E-Commerce Website",
      description:
        "Product filtering, searching, sorting, pagination and responsive design.",
      button: "View Project",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <section className="slider-section" id="home">
      <button
        className="slider-btn prev-btn"
        onClick={prevSlide}>Prev</button>

      <div className="slide-content">
        <h1 className="slide-title">
          {slides[currentSlide].title}
        </h1>

        <h2 className="slide-subtitle">
          {slides[currentSlide].subtitle}
        </h2>

        <p className="slide-description">
          {slides[currentSlide].description}
        </p>

        <button className="slide-action-btn">
          {slides[currentSlide].button}</button>
      </div>

      <button
        className="slider-btn next-btn"
        onClick={nextSlide}>Next</button>

      <div className="slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={
              currentSlide === index
                ? "dot active-dot"
                : "dot"
            }
            onClick={() => setCurrentSlide(index)}>{index + 1}</button>
        ))}
      </div>
    </section>
  );
}

export default Slider;