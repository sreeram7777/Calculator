import React, { useState } from "react";
import "./calculator.css";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (element) => {
    setInput(input + element);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("error");
    }
    console.log(input);
  };

  return (
    <div className="calci">
      <input type="text" value={input} className="input" />
      <div className="numbers">
        <button className="element" onClick={() => handleClick("/")}>
          /
        </button>
        <button className="element" onClick={() => handleClick("+")}>
          +
        </button>
        <button className="element" onClick={() => handleClick("-")}>
          -
        </button>
        <button className="element" onClick={() => handleClick("*")}>
          *
        </button>
        <button className="element" onClick={() => handleClick("1")}>
          1
        </button>
        <button className="element" onClick={() => handleClick("2")}>
          2
        </button>
        <button className="element" onClick={() => handleClick("3")}>
          3
        </button>
        <button className="element" onClick={() => handleClick("4")}>
          4
        </button>
        <button className="element" onClick={() => handleClick("5")}>
          5
        </button>
        <button className="element" onClick={() => handleClick("6")}>
          6
        </button>
        <button className="element" onClick={() => handleClick("7")}>
          7
        </button>
        <button className="element" onClick={() => handleClick("8")}>
          8
        </button>
        <button className="element" onClick={() => handleClick("9")}>
          9
        </button>
        <button className="element" onClick={handleClear}>
          C
        </button>
        <button className="element" onClick={handleCalculate}>
          Calculate
        </button>
      </div>
    </div>
  );
}

export default Calculator;
