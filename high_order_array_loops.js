//for of
const numbers = [10, 20, 30, 40, 50];

for (const num of numbers) {
    console.log(num);
}

//maps == iteriable nathi

const map = new Map();
map.set('a', 1);
map.set('b', 2);
map.set('c', 3);
// console.log(map);

for (const [key, value] of map) {
    console.log(`${key} = ${value}`);
}  

//for in loop ma key ave 
//for of loop ma value ave