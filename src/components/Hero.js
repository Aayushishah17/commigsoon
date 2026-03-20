// import React, { useEffect } from "react";
// import "./Hero.css";

// export default function Hero() {
//   useEffect(() => {
//     const elements = document.querySelectorAll(".fade-up");
//     elements.forEach((el, i) => {
//       setTimeout(() => {
//         el.classList.add("show");
//       }, i * 200);
//     });
//   }, []);

//   return (
//     <div className="hero-container">
//       {/* Overlay */}
//       <div className="overlay" />

//       {/* Floating shapes */}
//       <div className="blur-circle one"></div>
//       <div className="blur-circle two"></div>

//       {/* Navbar */}
//       <div className="navbar">
//         <img src="/logo.png"  className="logo" />
//       </div>

//       {/* Content */}
//       <div className="hero-content">
//         {/* LEFT */}
//         <div className="left">
//           <div className="badge fade-up">Coming Soon</div>

//           <h1 className="headline fade-up">
//             Find Your <br /> Perfect Connection
//           </h1>

//           <p className="subtext fade-up">
//             A new way to meet, chat and connect with amazing people around you.
//           </p>
//         </div>

//         {/* RIGHT */}
//         <div className="right fade-up">
//            <img src="/image.png"  className="iamge" />
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useEffect } from "react";
import "./Hero.css";

export default function Hero() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up");
    elements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add("show");
      }, i * 200);
    });
  }, []);

  return (
    <div className="hero-container">
      {/* Overlay */}
      <div className="overlay" />

      {/* Floating shapes */}
      <div className="blur-circle one"></div>
      <div className="blur-circle two"></div>

      {/* Navbar */}
      <div className="navbar">
        <img src="/logo.png" className="logo" alt="Logo" />
      </div>

      {/* Content */}
      <div className="hero-content">
        {/* LEFT */}
        <div className="left">
          <div className="badge fade-up">Coming Soon</div>

          <h1 className="headline fade-up">
             Your Identity, Your Community.Your HelloQ
          </h1>

          <p className="subtext fade-up">
           A Dating app that feels like home
          </p>

          {/* ADDED EMAIL INPUT AND NOTIFY BUTTON */}
          <div className="email-form fade-up">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="email-input" 
            />
            <button className="notify-btn">
              Notify Me
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="right fade-up">
           <img src="/image.png" className="image" alt="Hero illustration" />
        </div>
      </div>
    </div>
  );
}