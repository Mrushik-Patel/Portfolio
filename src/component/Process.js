import React from "react";
import "./Process.css";

const steps = [
  {
    number: 1,
    title: "Discovery & Strategy",
    text: "We start by defining your goals, target audience, and requirements. I believe in clear communication to align on a shared vision before writing a single line of code."
  },
  {
    number: 2,
    title: "Design & Development",
    text: "I create intuitive prototypes and build the functional product using modern, scalable technologies, ensuring you are involved at key milestones."
  },
  {
    number: 3,
    title: "Testing & Launch",
    text: "I rigorously test for performance, responsiveness, and cross-browser compatibility. Once approved, I handle a smooth deployment to your live environment."
  },
  {
    number: 4,
    title: "Support & Growth",
    text: "My job isn't done at launch. I offer post-launch support and discuss future enhancements to help your digital presence grow."
  }
];

const Process = () => {
  return (
    <div id="Process" className="PS">
      <div className="container Process">
        <div className="row">
          <h4>How I Work With Clients.</h4>
          <h5>A simple 4-step framework</h5>
        </div>
      </div>

      <div className="container Pstep">
        <div className="row wrap">
          {steps.map((step) => (
            <div className="stepCard" key={step.number}>
              <div className="stepNumber">{step.number}</div>
              <h4>{step.title}</h4>
              <h5>{step.text}</h5>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Process;
