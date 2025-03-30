import { useState } from "react";
import "./App.css";
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
function App() {
  const [getStep, setStep] = useState(1);

  const increseSteps = () => {
    if (getStep < 3) {
      setStep((prevousStep) => {
        return prevousStep + 1;
      });
    }
  };
  const decreseSteps = () => {
    if (getStep > 1) {
      setStep((prevousStep) => {
        return prevousStep - 1;
      });
    }
  };

  return (
    <div className="steps">
      <div className="numbers">
        <div className={getStep >= 1 && "active"} onClick={() => setStep(1)}>
          1
        </div>
        <div className={getStep >= 2 && "active"} onClick={() => setStep(2)}>
          2
        </div>
        <div className={getStep >= 3 && "active"} onClick={() => setStep(3)}>
          3
        </div>
      </div>

      <p>
        {" "}
        <b>The Step {messages[getStep - 1]} </b>
      </p>

      <div className="buttons">
        <button className="btn-primary" onClick={decreseSteps}>
          Previous
        </button>
        <button className="btn-primary" onClick={increseSteps}>
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
