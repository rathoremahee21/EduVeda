const parseLinearEquation = (questionText) => {
    if (!questionText || typeof questionText !== "string") {
        throw new Error("A valid question is required.");
    }

    const equation = questionText.trim().replace(/\s+/g, "");

    const sides = equation.split("=");

    if (sides.length !== 2) {
        throw new Error("Invalid equation.");
    }

    const leftSide = sides[0];
    const rightSide = sides[1];

    const pattern = /^([+-]?(?:\d+(?:\.\d+)?|\(\d+\/\d+\))?)x(?:([+-])(\d+(?:\.\d+)?))?$/i;

    const match = leftSide.match(pattern);

    if (!match) {
        throw new Error("Unsupported linear equation format.");
    }

    let coefficientText = match[1];

    let coefficient;

    if (
        coefficientText === "" ||
        coefficientText === "+"
    ) {
        coefficient = 1;
    } else if (coefficientText === "-") {
        coefficient = -1;
    } else if (coefficientText.startsWith("(")) {
        const fraction = coefficientText.slice(1, -1).split("/");

        coefficient = Number(fraction[0]) / Number(fraction[1]);
    } else {
        coefficient = Number(coefficientText);
    }

    let constant = 0;

    if (match[2] && match[3]) {
        constant = Number(match[3]);

        if (match[2] === "-") {
            constant = -constant;
        }
    }

    const rightValue = Number(rightSide);

    if (
        !Number.isFinite(coefficient) ||
        !Number.isFinite(constant) ||
        !Number.isFinite(rightValue) ||
        coefficient === 0
    ) {
        throw new Error("Invalid numerical values in equation.");
    }

    return {
        originalQuestion: equation,
        coefficient,
        constant,
        rightValue
    };
};
const solveLinearEquation = (questionText) => {
    const parsed = parseLinearEquation(questionText);

    const {
        originalQuestion,
        coefficient,
        constant,
        rightValue
    } = parsed;

    const newRightValue = rightValue - constant;

    const answer = newRightValue / coefficient;

    const steps = [];

    steps.push(`Given equation: ${originalQuestion}`);

    if (constant !== 0) {
        const operation = constant > 0 ? "-" : "+";

        steps.push(
            `Move the constant to the right side: ${coefficient}x = ${rightValue} ${operation} ${Math.abs(constant)}`
        );
    }

    steps.push(
        `Simplify: ${coefficient}x = ${newRightValue}`
    );

    steps.push(
        `Divide both sides by ${coefficient}.`
    );

    steps.push(
        `Therefore, x = ${answer}`
    );

    return {
        question: originalQuestion,
        steps,
        answer
    };
};

module.exports = solveLinearEquation;