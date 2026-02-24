let age = 111;

if(age < 0){
    console.log("Please enter correct age, age can't be negative");
}
else if (age >= 0 && age <= 12){
    console.log("Child!")

}
else if(age >= 13 && age <= 18){
    console.log("Teen")

}

else if (age >= 19 && age <= 110 ){
    console.log("Adult")

}
else{
    console.log("Kind enter correct number in between 0 to 110")
}
