
// ==========================================
// 1. IF-ELSE CONDITION (String Comparison)
// ==========================================

var name = "Saad";

// Check whether the name is equal to "Taha"
if (name == "Taha") {
    console.log("WELCOME Taha");
} else {
    console.log("WELCOME Guest");
}


// ==========================================
// 2. SWITCH STATEMENT (Day Checking)
// ==========================================

var day = "sunday";

// Check the value of day using switch
switch (day) {

    case "Sunday":
        document.write("Weekend");
        break;

    case "Monday":
        document.write("Weekday");
        break;

    case "Tuesday":
        document.write("Weekday");
        break;

    case "Wednesday":
        document.write("Weekday");
        break;

    case "Thursday":
        document.write("Weekday");
        break;

    case "Friday":
        document.write("Weekday");
        break;

    case "Saturday":
        document.write("Weekday");
        break;

    // Runs when no case matches
    default:
        document.write("Invalid value");
        break;
}

document.write("<br>");


// ==========================================
// 3. IF-ELSE CONDITION (Number Comparison)
// ==========================================

var num = 5;

// Check whether the number is less than or equal to 5
if (num <= 5) {
    document.write("Value is less than or equal to 5");
} else {
    document.write("Value is greater than 5 or invalid value");
}

document.write("<br>");


// ==========================================
// 4. LEAP YEAR CHECKING
// ==========================================

var birthYear = 2028;

// Check whether the year is divisible by 4
if (birthYear % 4 == 0) {
    document.write(birthYear, " is a leap year");
} else {
    document.write(birthYear, " isn't a leap year");
}

document.write("<br>");


// ==========================================
// 5. EVEN OR ODD NUMBER CHECKING
// ==========================================

// Check whether the number is divisible by 2
if (num % 2 == 0) {
    document.write(num, " is an even number");
} else {
    document.write(num, " isn't an even number");
}
