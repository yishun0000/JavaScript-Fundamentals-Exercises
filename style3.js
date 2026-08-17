function getLetterGrade(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else { 
        return "F";
    }
}

function calculateTax(income, status) {
    if (status === "single") {
        if (income <=30000) {
            return income * 0.15;
        } else {
            return income * 0.20;
        }
    } else if (status ==="married") {
        if (income <=50000) {
            return income * 0.10;
        } else {
            return income * 0.15;
        }
    }
    return 0;
}

console.log("Score 95: " + getLetterGrade(95)); // A
console.log("Score 85: " + getLetterGrade(85)); // B
console.log("Score 75: " + getLetterGrade(75)); // C
console.log("Score 65: " + getLetterGrade(65)); // D
console.log("Score 55: " + getLetterGrade(55)); // F


console.log("Tax for single person earning 25000: " + calculateTax(25000, "single")); // 3750
console.log("Tax for single person earning 50000: " + calculateTax(50000, "single")); // 10000
console.log("Tax for married person earning 40000: " + calculateTax(40000, "married")); // 4000
console.log("Tax for married person earning 60000: " + calculateTax(60000, "married")); // 9000