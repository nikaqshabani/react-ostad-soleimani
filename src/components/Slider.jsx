
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./Slider.css";

const Slider = () => {

  const images = [
    {
      id: 1,
      title: "Laptop",
      image: "https://img.aloghesti.com/insecure/rs:fit:1024:0/aHR0cHM6Ly9hZ3N0YXRpY3MtcHVibGljLmFsb2doZXN0aS5jb20vMjAyNi8wNS9sZW5vdm8tbG9xLTE1LWpwZy4td2VicC0xNzc3ODA5MDk5LndlYnA.webp"
    },
    {
      id: 2,
      title: "Phone",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4817rA0X9TntcE9amYgtd3HJ9W4e4XTzX4RkLOrZrog&s"
    },
    {
      id: 3,
      title: "Watch",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfinOKwMQxhcWqFljy56yPTMnvcn3DAQUgQ7hqaj9Onw&s=10"
    }
  ];

  return (
    <div className="sliders-container">

      {/* Slider One */}
      <section className="container my-4">
        <h2>Featured Products</h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          spaceBetween={20}
          slidesPerView={1}
          className="main-slider"
        >
          {images.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="slide-item">
                <img src={item.image} alt={item.title} />
                <h3>{item.title}</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Slider Two */}
      <section className="container my-5">
        <h2>Our Gallery</h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            576: {
              slidesPerView: 2
            },
            992: {
              slidesPerView: 3
            }
          }}
          className="gallery-slider"
        >
          {images.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="gallery-item">
                <img src={item.image} alt={item.title} />
                <h3>{item.title}</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

    </div>
  );
};

export default Slider;
