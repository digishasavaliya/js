//this=current obj ape

const obj={
    name:"digisha",
    age:22, 
    city:"surat",
    greeting:function()
    {   
        console.log(`hello ${this.name}`);//this=current object ne point kare che
       // console.log(this);
    }
};

obj.greeting();//hello digisha
obj.name="savaliya";
obj.greeting();//hello savaliya

console.log(this);//global object ne point kare che             




function abc()
{
    let a=10;
    console.log(this.a);//undefined
    //console.log(this);//global object ne point kare che
}
abc();



const arrow=()=>{
    console.log(this);//arrow function ma this upper level no context ne point kare che
}

arrow();

//explicit return
// const addtwo=(n1,n2)=>{
//     return n1+n2;
// }

//implict return
// const addtwo=(n1,n2)=>  n1+n2;
const addtwo=(n1,n2)=>  (n1+n2)//jo {} hoi to return lakhvu pade jo () a lakhi to retrun nai lakhvanu

console.log(addtwo(3,5));//8    