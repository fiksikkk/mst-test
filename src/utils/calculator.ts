const operators = new Set(["+", "-", "x", "/"]);

const precedence: Record<string, number> = {
  "+": 1,
  "-": 1,
  x: 2,
  "/": 2,
};

const applyOperator = (values: number[], operator: string) => {
  const right = values.pop();
  const left = values.pop();

  if (left === undefined || right === undefined) {
    throw new Error("Malformed expression");
  }

  switch (operator) {
    case "+":
      values.push(left + right);
      break;
    case "-":
      values.push(left - right);
      break;
    case "x":
      values.push(left * right);
      break;
    case "/":
      if (right === 0) {
        throw new Error("Division by zero");
      }
      values.push(left / right);
      break;
    default:
      throw new Error("Unknown operator");
  }
};

const tokenize = (expression: string) => {
  const tokens: string[] = [];
  let currentNumber = "";

  for (const char of expression) {
    if (operators.has(char)) {
      if (!currentNumber) {
        throw new Error("Malformed expression");
      }
      tokens.push(currentNumber, char);
      currentNumber = "";
      continue;
    }

    currentNumber += char;
  }

  if (currentNumber) {
    tokens.push(currentNumber);
  }

  return tokens;
};

export const evaluateExpression = (expression: string) => {
  const trimmedExpression = expression.trim();

  if (!trimmedExpression) {
    return "0";
  }

  const tokens = tokenize(trimmedExpression);
  const values: number[] = [];
  const ops: string[] = [];

  for (const token of tokens) {
    if (operators.has(token)) {
      while (
        ops.length > 0 &&
        precedence[ops[ops.length - 1]] >= precedence[token]
      ) {
        applyOperator(values, ops.pop() as string);
      }
      ops.push(token);
      continue;
    }

    const parsedValue = Number(token);
    if (Number.isNaN(parsedValue)) {
      throw new Error("Invalid number");
    }

    values.push(parsedValue);
  }

  while (ops.length > 0) {
    applyOperator(values, ops.pop() as string);
  }

  const result = values[0];

  if (!Number.isFinite(result)) {
    throw new Error("Calculation error");
  }

  const rounded = Math.round(result * 1_000_000) / 1_000_000;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

export const buildNextExpression = (current: string, value: string) => {
  if (value === "C") {
    return "0";
  }

  if (value === "=") {
    const lastChar = current[current.length - 1];
    if (operators.has(lastChar)) {
      return current;
    }
    return evaluateExpression(current);
  }

  if (operators.has(value)) {
    if (current === "0") {
      return current;
    }

    const lastChar = current[current.length - 1];
    if (operators.has(lastChar)) {
      return `${current.slice(0, -1)}${value}`;
    }

    return `${current}${value}`;
  }

  if (value === ".") {
    const parts = current.split(/[+\-x/]/);
    const lastPart = parts[parts.length - 1];
    if (lastPart.includes(".")) {
      return current;
    }

    const lastChar = current[current.length - 1];
    if (operators.has(lastChar)) {
      return `${current}0.`;
    }

    return current === "0" ? "0." : `${current}${value}`;
  }

  if (current === "0") {
    return value;
  }

  return `${current}${value}`;
};
