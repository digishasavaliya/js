// let myname="digisha"

// console.log(myname.length)

let myHeros=["thor" , "spiderman"]
   

let heropower ={
    thor:"hammer",
    spiderman:"sling",

    getSpidermanpower:function(){
        console.log(`spidy power is${this.spiderman}`)
    }
}
Object.prototype.digisha =function(){
    console.log(`digisha is present in all object`)
}


Array.prototype.abc=function(){
    console.log("hello")
}
// digisha a object thi create karel che bcz apde array and function bey ma use kari shakay
// heropower.digisha()
// myHeros.digisha()



//abc a array thi banvel chhe to apde ane lhali array ma use karri shaki 
//heropower.abc()
// myHeros.abc()


//inheritance
  
//use __proto__ no use kari ne 