function calculateArea(length, width) {
    return length * width;
}

    console.log("Area: " + calculateArea(5, 5)); // 25
    console.log("Area: " + calculateArea(5, 10)); // 50
    console.log("Area: " + calculateArea(10, 10)); // 100


function checkTemperature(temperature) {
    if (temperature > 30) {
        return "Hot";
    } else {
        return "Cold";
    }
}

console.log(checkTemperature(35)); // Hot
console.log(checkTemperature(25)); // Cold