// console.log(Math.PI)
// Math.PI=5
// console.log(Math.PI)
const des= Object.getOwnPropertyDescriptor(Math,"PI")//getOwnPropertyDescriptor()== method thi badhi details ape propety ni
//console.log(des)

const chai =
{
    name:"chai",
    price:250,
    isAvailable:true,
}


//property ne chnage karava mate

Object.defineProperty(chai,'name',{
    writable:false,
    enumerable: true, 
    //configurable: true
})

console.log(Object.getOwnPropertyDescriptor(chai,"name"))



//bey function vadhu jova