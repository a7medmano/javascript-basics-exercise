// q-1
// var num =Number(window.prompt("Enter number : "));
// console.log(num);

/////////////////////////////////
// q-2
// var num =Number(window.prompt("Enter number : "));
// if(num%3==0&& num%4==0){
//   console.log("Yes");
// }else{
//   console.log("No");
// }

/////////////////////////////////
// q-3
// var num1=Number(window.prompt("Number 1 : "));
// var num2=Number(window.prompt("Number 2 : "));
// if(num1>num2){
//   console.log(num1);
// }else if(num1<num2){
//   console.log(num2);
// }else{
//   console.log("Number 1 = Number 2");
// }

/////////////////////////////////
// q-4
// var num = Number(window.prompt("Enter the number : "));
// if (num > 0) {
//   console.log("positive");
// } else if (num < 0) {
//   console.log("negative");
// }else{
//   console.log("Zero");
// }

/////////////////////////////////
// q-5
// var num1 = Number(window.prompt("Number 1 : "));
// var num2 = Number(window.prompt("Number 2 : "));
// var num3 = Number(window.prompt("Number 3 : "));
// if (num1 > num2 && num1 > num3 && num2 > num3) {
//   console.log("max element = ", num1);
//   console.log("min element = ", num3);
// } else if (num1 > num2 && num1 > num3 && num3 > num2) {
//   console.log("max element = ", num1);
//   console.log("min element = ", num2);
// } else if (num2 > num1 && num2 > num3 && num1 > num3) {
//   console.log("max element = ", num2);
//   console.log("min element = ", num3);
// } else if (num2 > num1 && num2 > num3 && num3 > num1) {
//   console.log("max element = ", num2);
//   console.log("min element = ", num1);
// } else if (num3 > num1 && num3 > num2 && num1 > num2) {
//   console.log("max element = ", num3);
//   console.log("min element = ", num2);
// } else if (num3 > num1 && num3 > num2 && num2 > num1) {
//   console.log("max element = ", num3);
//   console.log("min element = ", num1);
// }

/////////////////////////////////
// q-6
// var num = Number(window.prompt("Entsr the number : "));
// if (num % 2 == 0) {
//   console.log("even");
// } else if (num % 2 == 1 || num % 2 == -1) {
//   console.log("odd");
// }

/////////////////////////////////
// q-7
// var char = window.prompt("Entsr the character : ");
// if (char == "a" || char == "e" || char == "i" || char == "o" || char == "u") {
//   console.log("vowel");
// } else {
//   console.log("consonant");
// }

/////////////////////////////////
// q-8
// var num = Number(window.prompt("Entsr the number : "));
// for (var i = 1; i <= num; i++) {
//   console.log(i);
// }

/////////////////////////////////
// q-9
// var num = Number(window.prompt("Entsr the number : "));
// for (var i = 1; i <= 12; i++) {
//   console.log(i * num);
// }

/////////////////////////////////
// q-10
// var num = Number(window.prompt("Entsr the number : "));
// for (var i = 1; i <= num; i++) {
//   if (i % 2 == 0) {
//     console.log(i);
//   }
// }

/////////////////////////////////
// q-11
// var num = Number(window.prompt("Entsr the number : "));
// var pow = Number(window.prompt("Entsr the power : "));
// console.log(num ** pow);
// q-11 (another answer)
// var num = Number(window.prompt("Entsr the number : "));
// var pow = Number(window.prompt("Entsr the power : "));
// var copyNumber = num;
// for (var i = 1; i < pow; i++) {
//   num = num * copyNumber;
// }
// console.log(num);

/////////////////////////////////
// q-12
// var subj1 = Number(window.prompt("Entsr the subjects 1 : "));
// var subj2 = Number(window.prompt("Entsr the subjects 2 : "));
// var subj3 = Number(window.prompt("Entsr the subjects 3 : "));
// var subj4 = Number(window.prompt("Entsr the subjects 4 : "));
// var subj5 = Number(window.prompt("Entsr the subjects 5 : "));
// var sum = subj1 + subj2 + subj3 + subj4 + subj5;
// console.log("Total marks = ", sum);
// console.log("Average Marks = ", sum / 5);
// console.log("Percentage = ", (sum * 100) / 500);

/////////////////////////////////
// q-13
// var month = Number(window.prompt("Month Number : "));
// if (
//   month == 1 ||
//   month == 3 ||
//   month == 5 ||
//   month == 8 ||
//   month == 7 ||
//   month == 10 ||
//   month == 12
// ) {
//   console.log("Days in Month : 31");
// } else if (month == 2) {
//   console.log("Days in Month : 28 or 29");
// } else if (month == 4 || month == 6 || month == 9 || month == 11) {
//   console.log("Days in Month : 30");
// }

/////////////////////////////////
// q-14
// var subj1 = Number(window.prompt("Entsr the Physics : "));
// var subj2 = Number(window.prompt("Entsr the Chemistry : "));
// var subj3 = Number(window.prompt("Entsr the Biology : "));
// var subj4 = Number(window.prompt("Entsr the Mathematics : "));
// var subj5 = Number(window.prompt("Entsr the Computer : "));
// var sum = subj1 + subj2 + subj3 + subj4 + subj5;

// if ((sum * 100) / 500 >= 90) {
//   console.log("Percentage : ", (sum * 100) / 500, "%", "Grad : A");
// } else if ((sum * 100) / 500 >= 80 && (sum * 100) / 500 < 90) {
//   console.log("Percentage : ", (sum * 100) / 500, "%", "Grad : B");
// } else if ((sum * 100) / 500 >= 70 && (sum * 100) / 500 < 80) {
//   console.log("Percentage : ", (sum * 100) / 500, "%", "Grad : C");
// } else if ((sum * 100) / 500 >= 60 && (sum * 100) / 500 < 70) {
//   console.log("Percentage : ", (sum * 100) / 500, "%", "Grad : D");
// } else if ((sum * 100) / 500 >= 50 && (sum * 100) / 500 < 60) {
//   console.log("Percentage : ", (sum * 100) / 500, "%", "Grad : E");
// } else {
//   console.log("Percentage : ", (sum * 100) / 500, "%", "Grad : F");
// }

/////////////////////////////////
// q-15
// var month = Number(window.prompt("Entsr the month : "));
// switch (month) {
//   case 1:
//   case 3:
//   case 5:
//   case 7:
//   case 8:
//   case 10:
//   case 12:
//     console.log("Days in Month : 31");
//     break;
//   case 4:
//   case 6:
//   case 9:
//   case 11:
//     console.log("Days in Month : 30");
//     break;
//   case 2:
//     console.log("Days in Month : 28 or 29");
//     break;
// }

/////////////////////////////////
// q-16
// var char = window.prompt("Entsr the Character : ");
// switch (char) {
//   case "a":
//     console.log("vowel");
//     break;
//   case "e":
//     console.log("vowel");
//     break;
//   case "i":
//     console.log("vowel");
//     break;
//   case "o":
//     console.log("vowel");
//     break;
//   case "u":
//     console.log("vowel");
//     break;
//   default:
//     console.log("consonant");
// }

/////////////////////////////////
// q-17
// var num1 = Number(window.prompt("Enter the number 1"));
// var num2 = Number(window.prompt("Enter the number 2"));
// switch (true) {
//   case num1 > num2:
//     console.log(num1);
//     break;
//   case num2 > num1:
//     console.log(num2);
//     break;
//   default:
//     console.log("numer 1 = number 2");
// }

/////////////////////////////////
// q-18
// var num = Number(window.prompt("Enter the number : "));
// switch (true) {
//   case num % 2 == 0:
//     console.log("Even");
//     break;
//   case num % 2 == 1 || num % 2 == -1:
//     console.log("Odd");
//     break;
//   default:
//     console.log("zero");
// }

/////////////////////////////////
// q-19
// var num = Number(window.prompt("Enter the number : "));
// switch (true) {
//   case num > 0:
//     console.log("positive");
//     break;
//   case num < 0:
//     console.log("negative");
//     break;
//   default:
//     console.log("zero");
// }

/////////////////////////////////
// q-20
// var num1 = Number(window.prompt("Entsr the Number 1 : "));
// var char = window.prompt("Entsr the operation : ");
// var num2 = Number(window.prompt("Entsr the Number 2 : "));

// switch (char) {
//   case "+":
//     console.log(num1 + num2);
//     break;
//   case "-":
//     console.log(num1 - num2);
//     break;
//   case "*":
//     console.log(num1 * num2);
//     break;
//   case "/":
//     console.log(num1 / num2);
//     break;
// }
