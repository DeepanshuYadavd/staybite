import React, { useState } from "react";
import {
  MapPin,
  Utensils,
  Home as HomeIcon,
  Star,
  Heart,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";

import room1 from "../assets/photos/roomsphoto/room1.jpg"
import room2 from "../assets/photos/roomsphoto/room2.jpg";
import room3 from "../assets/photos/roomsphoto/room3.jpg";
import room4 from "../assets/photos/roomsphoto/room4.jpg";
import room5 from "../assets/photos/roomsphoto/room5.jpg";
import room6 from "../assets/photos/roomsphoto/room6.jpg";
import room7 from "../assets/photos/roomsphoto/room7.jpg";
import room8 from "../assets/photos/roomsphoto/room8.jpg";


const pgData = [
  {
    id: 1,
    title: "Premium Boys PG",
    price: 6500,
    rating: 4.6,
    image: room1,
  },
  {
    id: 2,
    title: "Luxury Girls PG",
    price: 7200,
    rating: 4.8,
    image: room2,
  },
  {
    id: 3,
    title: "Fully Furnished PG",
    price: 6800,
    rating: 4.5,
    image: room3,
  },
  {
    id: 4,
    title: "Elite PG Stay",
    price: 8000,
    rating: 4.9,
    image: room4,
  },
  {
    id: 5,
    title: "Budget Premium PG",
    price: 6000,
    rating: 4.3,
    image: room5,
  },
   {
    id: 6,
    title: "Budget Premium PG",
    price: 6000,
    rating: 4.3,
    image: room6,
  }, {
    id: 7,
    title: "Budget Premium PG",
    price: 6000,
    rating: 4.3,
    image: room7,
  },
   {
    id: 8,
    title: "Budget Premium PG",
    price: 6000,
    rating: 4.3,
    image: room8,
  },
];

const Home = () => {
  const [search, setSearch] = useState("");

  const [activeIndex, setActiveIndex] = useState(0);

  const activePg = pgData[activeIndex];



  return (
    <>
      {/* ================= HEADER ================= */}
    
 <div className="main-background">

      <div className="home-wrapper">
        {/* ================= HERO ================= */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              Your Home, Your Meal, <span>One Web</span>
            </h1>

            <p className="hero-subtitle">
              Premium PG Accommodations & Healthy Tiffin Services
            </p>

            <div className="glass-search">
              <div className="search-group">
                <MapPin className="icon" />
                <input
                  type="text"
                  placeholder="Where are you moving to?"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button className="main-search-btn">Search</button>
            </div>
          </div>

  
        </section>



        {/* ================= HERO SWIPER ================= */}

       {/* ================= DYNAMIC CONTENT ================= */}
        <div className="pg-highlight">
          <h2>{activePg.title}</h2>

          <div className="rating">
            <Star size={18} />
            <span>{activePg.rating}</span>
          </div>

          <p className="price">₹ {activePg.price} / month</p>
        </div>

        {/* ================= SWIPER ================= */}
        <Swiper
          modules={[Autoplay, EffectCoverflow]}
          effect="coverflow"
          centeredSlides
          slidesPerView="auto"
          loop
          autoplay={{ delay: 2000 }}
          onSlideChange={(swiper) =>
            setActiveIndex(swiper.realIndex)
          }
          coverflowEffect={{
            rotate: 0,
            depth: 150,
            modifier: 2.5,
            slideShadows: false,
          }}
          className="hero-swiper"
        >
          {pgData.map((pg) => (
            <SwiperSlide key={pg.id} className="room-slide">
              <div className="room-card">
                <img src={pg.image} alt={pg.title} />
                <button className="heart-btn">
                  <Heart size={18} />
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>


        {/* ================= HORIZONTAL LISTING ================= */}
        <section className="listing-section">
          <h2>Popular PGs Near You</h2>

          <div className="listing-row">
            {[room1, room2, room3, room4, room5,room1, room2, room3, room4, room5,room2, room3, room4, room5,room1, room2, room3, room4, room5,room6 ].map((img, i) => (
              <div className="listing-card" key={i}>
                <img src={img} alt="PG" />

                <button className="heart-btn">
                  <Heart size={16} />
                </button>

                <h4>Luxury PG Room</h4>
                <p>₹7,000 / month</p>
              </div>
            ))}
          </div>
        </section>
      </div>
</div>
    </>
  );
};

export default Home;
