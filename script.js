let runningTotal = 0;
let buffer = "0";
let previousOperator = null;
let previousNumber = "0";

const screen = document.querySelector(".screen");
const clk = document.querySelector(".calcBtn");

const handleClick = (value) => {
  if (isNaN(value)) {
    handleSymbol(value);
  } else {
    handleNumber(value);
  }

  screen.innerText = buffer;
};

const handleSymbol = (symbol) => {
  switch (symbol) {
    case "AC":
      buffer = "0";
      runningTotal = 0;
      previousOperator = null;
      previousNumber = "0";
      break;

    case "=":
      if (previousOperator === null) return;
      flushOperation(parseFloat(previousNumber));
      previousOperator = null;
      previousNumber = runningTotal.toString();
      buffer = runningTotal.toString();
      break;

    case "±":
      // Đổi dấu cho previousNumber
      if (previousNumber === "0") return;

      // Lưu lại độ dài số CŨ (trước khi đổi dấu) để cắt buffer cho đúng
      const oldLength = previousNumber.length;

      if (previousNumber.startsWith("-")) {
        // Đang âm -> chuyển thành dương
        previousNumber = previousNumber.substring(1);
      } else {
        // Đang dương -> chuyển thành âm
        previousNumber = "-" + previousNumber;
      }

      // Cập nhật lại buffer hiển thị
      if (previousOperator === null) {
        buffer = previousNumber;
      } else {
        // Cắt bỏ đúng phần số cũ ở cuối buffer (dùng oldLength, không dùng độ dài số mới)
        buffer =
          buffer.substring(0, buffer.length - oldLength) + previousNumber;
      }
      break;
    case ".":
      // Không cho thêm dấu "." nếu số đang gõ đã có "." rồi
      if (previousNumber.includes(".")) return;

      previousNumber += ".";

      if (buffer === "0") {
        buffer = "0.";
      } else {
        buffer += ".";
      }
      break;
    case "%":
    case "×":
    case "−":
    case "+":
    case "÷":
      handleMath(symbol);
  }
};

const handleMath = (symbol) => {
  if (buffer === "0") return;
  let intBuffer = parseFloat(previousNumber);
  if (runningTotal === 0) runningTotal = intBuffer;
  else flushOperation(intBuffer);
  previousOperator = symbol;
  previousNumber = "0";
  buffer += symbol;
};

const flushOperation = (intBuffer) => {
  if (previousOperator === "×") runningTotal *= intBuffer;
  else if (previousOperator === "+") runningTotal += intBuffer;
  else if (previousOperator === "−") runningTotal -= intBuffer;
  else if (previousOperator === "÷") runningTotal /= intBuffer;
  else if (previousOperator === "%") runningTotal %= intBuffer;
};

const handleNumber = (numberString) => {
  const lastChar = buffer[buffer.length - 1];
  if ((isNaN(lastChar) && lastChar !== ".") || previousNumber === "0") {
    previousNumber = numberString;
  } else {
    previousNumber += numberString;
  }

  if (buffer === "0") buffer = numberString;
  else buffer += numberString;
};

clk.addEventListener("click", (event) => {
  handleClick(event.target.innerText);
});
