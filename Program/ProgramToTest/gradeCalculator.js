let score = 101;

if(score< 0 ){
    console.log("Please enter correct number");
}
else if(score < 0 ){
    console.log(`Please enter the correct value, as the score should not be less than 0`);
}else if(score <= 59 ){
    console.log(`Grade F`);
}else if(score <= 69 ){
    console.log(`Grade D`);
}else if(score <= 79 ){
    console.log(`Grade C`);
}
else if(score <= 89 ){
    console.log(`Grade B`);
}else if(score <= 100 ){
    console.log(`Grade A`);
}else{
    console.log(`Please enter value in between 0 to 100`)
}