// import React from "react";
// import Partners from "./Partners";
// import "./EnterpriseLearning.css";

// const EnterpriseLearning = () => {
//   return (
//     <>
//       <div className="main-section-Learning">
//         <div className="main-content-dev">
//           <h2>Empower Your Teams with Enterprise Learning </h2>
//           <p>
//             Upskill your workforce with hands-on, expert-led IT training
//             tailored for modern enterprises. Transform knowledge into business
//             value with CloudYatra..
//           </p>
//         </div>
       
//        <div className="form-container-page">
//   <h2>Share your training requirement.</h2>
//   <form>
//     <div>
//       <label>First Name</label>
//       <select>
//         <option value="">Select a Learning type</option>
//         <option value="">Cloud Fundamentals</option>
//         <option value="">DevOps</option>
//         <option value="">Cybersecurity</option>
//         <option value="">Data Analytics</option>
//         <option value="">AI & ML</option>
//         <option value="">Custom/Other</option>
//       </select>
//     </div>

//     <div>
//       <label>Last Name *</label>
//       <input type="text" />
//     </div>

//     <div>
//       <label>Email *</label>
//       <input type="text" />
//     </div>

//     <div>
//       <label>Phone Number with Country Code *</label>
//       <input type="text" />
//     </div>

//     <div>
//       <label>Training Requirement *</label>
//       <textarea></textarea>
//     </div>
//   </form>
// </div>

       

//       </div>
//     </>
//   );
// };

// export default EnterpriseLearning;


import React from "react";
import Partners from "./Partners";
import "./EnterpriseLearning.css";

const EnterpriseLearning = () => {
  return (
    <>
      <div className="main-section-learning">
        <div className="main-content-dev">
          <div className="text-content">
            <h2>Empower Your Teams with Enterprise Learning</h2>
            <p>
              Upskill your workforce with hands-on, expert-led IT training
              tailored for modern enterprises. Transform knowledge into
              business value with CloudYatra.
            </p>
          </div>
        </div>
        <div className="h2-cont">
          <h2>Share your training requirement.</h2>
          
        </div>

        <div className="form-container-page">
          <form>
            <div>
              <label>First Name</label>
              <select>
                <option value="">Select a Learning type</option>
                <option value="">Cloud Fundamentals</option>
                <option value="">DevOps</option>
                <option value="">Cybersecurity</option>
                <option value="">Data Analytics</option>
                <option value="">AI & ML</option>
                <option value="">Custom/Other</option>
              </select>
            </div>

            <div>
              <label>Last Name *</label>
              <input type="text" />
            </div>

            <div>
              <label>Email *</label>
              <input type="text" />
            </div>

            <div>
              <label>Phone Number with Country Code *</label>
              <input type="text" />
            </div>

            <div>
              <label>Training Requirement *</label>
              <textarea></textarea>
            </div>

            <button type="submit" className="form-submit-button">Contact Us</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default EnterpriseLearning;
