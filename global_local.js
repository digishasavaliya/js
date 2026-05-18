//let and const block scope ma work kare che
//var akha code  ma work kare che

var c=200;

if(true){
let a=10
const b=20
var c=30       
}
// console.log(a);// 
// console.log(b);//error
console.log(c);//30



function one()
{
    const username="digisha";

    function two()
    {
        const password="savaliya";
        console.log(username);//digisha
    }
    //console.log(password);//error
    two();
}
one();


//==========================================================

//console.log(addone(5))=====no erroe
function addone(num)//function
{
    return num+1;
}

addone(5);//6

//console.log(addtwo(5))=====error
const addtwo=function(num)//function expression
{
    return num+2;
}
addtwo(5);//7