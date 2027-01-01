// ----------------------------------------
// Addition example (commented for reference)
// ----------------------------------------
// const numOne = 7;
// const numTwo = 17;
// const res = numOne + numTwo;
// document.write(numOne, " + ", numTwo, " = ", res, "<br>");

// const numThree = 8;
// const numFour = 16;
// const result = numThree + numFour;
// document.write(numThree, " + ", numFour, " = ", result, "<br>");


// ----------------------------------------
// Function without parameters
// ----------------------------------------
function greet() {
    // Function logical block
    document.write("WELCOME TO OUR WEBSITE");
}

greet();


// ----------------------------------------
// Function with parameters
// ----------------------------------------
function SUM(a, b) {
    return a + b;
}

document.write("<br>");

const res = SUM(7, 17);
document.write("Addition:", res, "<br>");

const result = SUM(8, 16);
document.write("Addition:", result, "<br>");


// Subtraction function
function SUB(c, d) {
    return c - d;
}

document.write("Subtraction:", SUB(17, 3), "<br>");


// Multiplication function
function MUL(x, y) {
    return x * y;
}

document.write("Multiplication:", MUL(5, 3), "<br>");


// Division function
function DIV(i, o) {
    return i / o;
}

document.write("DIVISION:", DIV(8, 2), "<br>");
document.write("DIVISION:", DIV(8, 3).toFixed(2), "<br>");


// ----------------------------------------
// Arrays
// ----------------------------------------
const students = ["Saad", "Taha", "Bilawal", "Hussain", "Umair"];

// Display one value using its index
document.write(students[3], "<br>");

// Display the complete array
document.write(students);