         
// function(){
//     callme(){}
// }

// a case ma this global EC  ne refer kare


//global EC   
//window=window ne refer kare
// node =empty ne refer kare 



function setusername(username)
{
    this.username=username
}
function createuser(username,email,password)
{
    // setusername(username)//call no thy reference male
    setusername.call(this,username)//aya this pass karvthi setuser function call stack mathi remove thy to pan ana variable bija function ne male
    this.email=email;
    this.password=password
}


const chai=new createuser("chai","chai@abv0","123")
console.log(chai)  