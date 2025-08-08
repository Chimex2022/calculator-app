import React from "react";
import { useState } from "react";
import { evaluate } from "mathjs";

const Calculator = () => {

    const buttons = [
      "7",
      "8",
      "9",
      "/",
      "4",
      "5",
      "6",
      "*",
      "1",
      "2",
      "3",
      "-",
      "0",
      ".",
      "=",
      "+",
      "C",
    ];

    const [input, setInput] = useState("")


  function handleClick(value) {
      if(value === "C") {
        setInput("")
      }
    else if (value === "=") {
        // do math operations
   try {
    const result = evaluate(input).toString()
    setInput(result)
   } catch (error) {
    setInput("Error")
   }
   
    }

    else {
        setInput((prev) => prev + value)
    }
  }
  return (
    <div className="calculator">
      <div className="display">{input || 0}</div>
      <div className="buttons">
        {buttons.map((value, index) => {
          return (
            <button
              key={index}
              className={
                value === "C"
                  ? "clear"
                  : value === "="
                  ? "equals"
                  : ["*", "/", "-", "+"].includes(value)
                  ? "operator"
                  : ""
              }
              onClick={() => handleClick(value)}
            >
              {value}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Calculator;
