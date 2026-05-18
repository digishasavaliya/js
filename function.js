function abc()
{
    console.log("hello from abc function")
}

// abc();


function sum(num1,num2)//num1,num2 parameters
{
    return num1+num2;
}

sum1=sum(3,4);//3 4 arguments
                
 console.log(sum1);



 function loginuser(username)
 {
    return `${username}`
 }
 console.log(loginuser("digisha"));//digisha


function calculatecartprice(...num1)// here ... is rest or sprede opretor
//v1,v2,...v3 ==>v1,v2 are parameters and v3 is array of parameters
{
    return num1;
}
console.log(calculatecartprice(1000,2,3));//1000
  


function obj(obje)
{
    return obje;
}
console.log(obj({name:"digisha",age:22}));//{ name: 'digisha', age: 22 }