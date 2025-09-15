const result = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "AC") {
      expression = "";
      result.textContent = "0";
    } else if (value === "⌫") {
      expression = expression.slice(0, -1);
      result.textContent = expression || "0";
    } else if (value === "=") {
      try {
        const sanitized = expression
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/−/g, "-");
        expression = eval(sanitized).toString();
        result.textContent = expression;
      } catch {
        result.textContent = "Error";
        expression = "";
      }
    } else {
      expression += value;
      result.textContent = expression;
    }
  });
});