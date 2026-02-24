const correctUserName = "Happy";
const correctPassword= "India";

const userName= "Happy";
const password= "indiaaa";

function loginValidation(userName, password){

    if( correctUserName === userName && password === correctPassword){
        console.log("Login successful");
    }else{
        console.log("Invalid login");
    }

}

loginValidation(userName,password);