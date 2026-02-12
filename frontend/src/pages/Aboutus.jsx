import React from "react";

const AboutUs = () => {
  return (
    <div className="about-page">
      {/* HERO SECTION */}
      <section className="about-hero">
        <h1>About <span>StayBite</span></h1>
        <p>
          Your comfort, our priority.  
          Find the best PGs, Rooms & Food — all in one place.
        </p>
      </section>

      {/* CONTENT SECTION */}
      <section className="about-content">
        <div className="about-card">
          <h2>Who We Are</h2>
          <p>
            StayBite is a platform designed to help students and working
            professionals find affordable PGs, rooms, and hygienic food
            options with ease. No brokers, no stress.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            Our mission is to simplify your stay experience by connecting
            you with verified listings, transparent pricing, and a smooth
            booking process.
          </p>
        </div>

        <div className="about-card">
          <h2>Why Choose Us?</h2>
          <ul>
            <li>✔ Verified PGs & Rooms</li>
            <li>✔ Affordable Pricing</li>
            <li>✔ Clean & Hygienic Food Options</li>
            <li>✔ Student Friendly Support</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
