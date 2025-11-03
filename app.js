// Question#1


let multiArray = [[], [], []];


console.log(multiArray);


document.writeln("<h3>Empty Multidimensional Array:</h3>");
document.writeln(JSON.stringify(multiArray));



// question#2



let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];


console.log(matrix);


document.writeln("<h2>Answer#2</h2><h3>Matrix:</h3>");
for (let i = 0; i < matrix.length; i++) {
    document.write(matrix[i] + "<br>");
}



// question#3




for (let i = 1; i <= 10; i++) {
    document.writeln(i + "<br>");
}




// question#4


let number = +prompt("Enter a number to show its multiplication table:");


let length = +prompt("Enter the length of the multiplication table:");

document.writeln("<h2>Answer#4</h2><h3>Multiplication Table of " + number + "</h3>");


for (let i = 1; i <= length; i++) {
    document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
}





// question#5





document.writeln("<h3>Question 5</h3>");

var fruitsName = ["apple", "banana", "mango", "orange", "strawberry"];


for (var i = 0; i < fruitsName.length; i++) {
    document.writeln(fruitsName[i] + "<br>");
}


for (var i = 0; i < fruitsName.length; i++) {
    document.writeln("Element at index " + i + " is " + fruitsName[i] + "<br>");
}






// question#6








document.writeln("<h3>Question 6</h3>");


document.writeln("<b>Counting:</b> ");
for (var i = 1; i <= 15; i++) {
    document.writeln(i + ", ");
}


document.writeln("<br><b>Reverse counting:</b> ");
for (var i = 10; i >= 1; i--) {
    document.writeln(i + ", ");
}

document.writeln("<br><b>Even:</b> ");
for (var i = 0; i <= 20; i += 2) {
    document.writeln(i + ", ");
}


document.writeln("<br><b>Odd:</b> ");
for (var i = 1; i <= 19; i += 2) {
    document.writeln(i + ", ");
}


document.writeln("<br><b>Series:</b> ");
for (var i = 2; i <= 20; i += 2) {
    document.writeln(i + "k, ");
}




// question#7


var A = ["cake", "apple pie", "cookie", "chips", "patties"];

var userItem = prompt("Welcome to Zaid Bakery. What do you want to order sir/maam?");

var found = false;
var index;

for (var i = 0; i < A.length; i++) {
    if (A[i].toLowerCase() === userItem.toLowerCase()) {
        found = true;
        index = i;
        break;
    }
}

if (found) {
    alert(userItem + " is available at index " + index + " in our bakery.");
} else {
    alert("We are sorry. " + userItem + " is not available in our bakery.");
}




// question#8




var A = [24, 53, 78, 91, 12];
var largest = A[0];

for (var i = 1; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i];
    }
}

document.writeln(" <h2>Answer#8</h2>Array items: " + A + "<br>");
document.writeln("The largest number is " + largest);



// question#9



var A = [24, 53, 78, 91, 12];
var smallest = A[0];

for (var i = 1; i < A.length; i++) {
    if (A[i] < smallest) {
        smallest = A[i];
    }
}

document.writeln("Array items: " + A + "<br>");
document.writeln("The smallest number is " + smallest);





// question#10





document.writeln("<h3>Multiples of 5 (1 to 100):</h3>");

for (var i = 1; i <= 100; i++) {
    if (i % 5 === 0) {
        document.writeln(i + ", ");
    }
}
