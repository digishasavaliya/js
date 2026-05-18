const fruit=["apple","banana","grapes","mango","orange"];
const flowers=["rose","lily","jasmine","sunflower"];

//fruit.push (flowers);
//console.log(fruit);

//console.log(fruit[4]);

//  nfruit= fruit.concat(flowers);// new array return kare
// console.log(nfruit);



// const nfruit= [...fruit,...flowers];// new array return kare
// console.log(nfruit);


const arr=[1,2,3,[4,5,6,],7,8];

const newarr=arr.flat ();//array ne single dimension ma convert kare
console.log(newarr);//[1,2,3,4,5,6,7,8]


console.log(Array.isArray("digisha"));//true
console.log(Array.from("digisha"));//['d','i','g','i','s','h','a']
console.log(Array.from({name:"digisha"}));//important


let s1=100;
let s2=200;
let s3=300;

console.log(Array.of(s1,s2,s3));//[100,200,300]