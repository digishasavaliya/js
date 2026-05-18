// 2 type  declare object 
//1.literal way
//2.constructor way = singleton object

//object literal way

const obj={
    name:"digisha",
    age:22,
    city:"surat"
};
console.log(obj.name);
console.log(obj["name"]);


obj.name="savaliya";//object ma value change kari sakay che
console.log(obj.name); 
//Object.freeze(obj);//object ne freeze kari devay to teni value change nai kari sakay
obj.name="patel";
console.log(obj.name);//savaliya 



obj.greeting=function()
{
    console.log('hello ${this.name}');
}
console.log(obj.greeting());