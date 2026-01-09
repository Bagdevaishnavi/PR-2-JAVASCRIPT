let Username = document.getElementById('Username');
let password = document.getElementById('password');
let formwraper = document.getElementById('formwrapaer');
let user ={
    Username : "vaishnavi@123gmail.com" ,
     password : "1234"
}
function login() {
   
    if (Username.value == user.Username) {
       if(password.value === user.password){
        alert("login succesfully!");
        formwraper.innerHTML = 
            `<h3> welcome to home page ${Username.value}!</h3> `        
       }
       else{
        alert("check password!");
       }
    }
    else{
        alert("invalid data.");
    }
 }
