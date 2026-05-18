const c = 400;
console.log(c);

const n=new Number(500);//object ma convert thay che                                                                
console.log(n);
console.log(typeof n);//object

console.log(n.toString());//500
console.log(typeof n.toString());//string
console.log(n.toFixed(2));


let num=123.4567;
console.log(num.toPrecision(4));




const d= 100000000;
console.log(d.toLocaleString('en-IN'));//1,00,00,000




//======================================================================================

// maths


console.log(Math);//math object

console.log(Math.PI);//3.141592653589793

console.log(Math.E);//2.718281828459045
console.log(Math.abs(-4));//4
console.log(Math.sqrt(16));//4

console.log(Math.pow(2,3));//8

console.log(Math.random());//0 thi 1 vachche random number aapse             


const min=10;
const max=20;

const randomNum=Math.floor(Math.random()*(max-min+1))+min;
console.log(randomNum);//10 thi 20 vachche random number aapse