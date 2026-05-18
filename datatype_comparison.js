//relation opration same datatype
console.log(5 > 3);  // true
console.log(5 < 3);  // false
console.log(5 >= 5); // true
console.log(5 <= 3);  // false
console.log(5 == 5); // true
console.log(5 != 3); // true

// comparison always same datatype ma karvu joiye
// relation opration different datatype

console.log(5 == "5"); // true
console.log(5 === "5"); // false


//   ===    check both value and datatype

console.log(null == undefined); // true
console.log(null === undefined); // false

console.log(NaN == NaN); // false
console.log(NaN === NaN); // false      


console.log(null >= 0);// true
console.log(null < 0);// false  
console.log(null <= 0);// true

console.log(undefined > 0);// false
console.log(undefined < 0);// false
console.log(undefined >= 0);// false
console.log(undefined <= 0);// false    
console.log(undefined == 0);// false
console.log(undefined === 0);// false