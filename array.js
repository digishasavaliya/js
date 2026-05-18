//array
// mix data type 
// resize kari shakay

//shallow copy  and deep copy
//shallow copy  =  reference copy  =  call by reference
//deep copy  =  actual copy  =  call by value


const arr=[10,20,30,40,50]; 

const arr2 = ["a", "b", "c", 100];
 
const ar3= new Array(1,2,3,4,5);

//array method

arr.push(60);//add element at last
console.log(arr);
arr.pop();//remove element from last
console.log(arr);

arr.unshift(5);//add element at first
console.log(arr);   

arr.shift();//remove element from first
console.log(arr);

console.log(arr.includes(30));//true
console.log(arr.indexOf(30));//2


const newarr=arr.join();
console.log(newarr);//10,20,30,40,50


console.log(typeof arr);//object
console.log(typeof newarr);//string

//slice and splice method

console.log("A",arr);

const slicedarr=arr.slice(1,3);//slice method array ma use thay che// te array ne manuplate kare

const splicedarr=arr.splice(1,3);//splice method array ma use thay che

console.log("sliced array",slicedarr);//20,30,40
console.log("spliced array",splicedarr);//20,30,40,50



