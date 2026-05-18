//interview imp video

//js single threaded che

//java script execute context

//1.global execution context  hoi j tema value hoi k na hoi  

//2.function execution context  jare function call thay tyaare navi execution context bane  ane jare function ni andar thi biju function call thay tyaare tena mate pan navi execution context bane

//3.eval execution context  eval function ni andar je code lakhay te execute karva mate navi execution context bane



//execution context ni andar 2 phase ma code execute thay che

//1.memory creation phase === variable  and maths function ni memory create karva mate te excute na thy
//2.code execution phase


let a=10;
let b=20;

function sum(a1,b1){
    let sum=a1+b1;
    return sum;
}
let c=sum(a,b);
let d=sum(30,40);


//1.global execution context //this
//2.memory creation phase 
// a=undefined
// b=undefined
// sum=definition
// c=undefined
// d=undefined
//3.code execution phase
// a=10
// b=20
// sum(10,20)=30// alg execution context bane//new enviornment +excution thread

// c=30
// sum(30,40)=70
// d=70



//baki https://www.youtube.com/watch?v=ByhtOgF6uYM&list=PLu71SKxNbfoBuX3f4EOACle2y-tRC5Q37&index=25