// import React, { useState } from "react";

// const items = [
//     {
//         id: 1,
//         label: "Content",
//         text:
//             "An accordion is a musical instrument that consists of a keyboard and a bellows. It is played by compressing and expanding the bellows while pressing the keys to produce sound.",
//     },
//     {
//         id: 2,
//         label: "Summary",
//         text:
//             "An accordion is a musical instrument that produces sound by compressing and expanding a bellows while pressing keys on a keyboard.",
//     },
//     {
//         id: 3,
//         label: "Keywords",
//         text: "accordion the third item",
//     }
// ];

// const Accordion = () => {
//     const [accordingdata, setAccordingdata] = useState(items);
//     const handleClick = (id) => {
//         setAccordingdata((prev) =>
//             prev.map((it) =>
//                 it.id === id ? { ...it, active: !it.active } : it
//             )
//         );
//     };
//     return (
//         <div className="accordion">
//             {accordingdata.map((item) => (
//                 <div className="accordion-item" key={item.id}>
//                     <div
//                         className="accordion-header"
//                         onClick={() => handleClick(item.id)}
//                     >
//                         <span className="accordion-title">{item.label}</span>
//                         <span className="accordion-icon">
//                             {item.active ? "−" : "+"}
//                         </span>
//                     </div>

//                     {item.active && (
//                         <div className="accordion-content">
//                             {item.text}
//                         </div>
//                     )}
//                 </div>
//             ))}
//         </div>
//     );
// };

// export default Accordion;
