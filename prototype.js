//js default behivariour = prototype behivour===jya sudhi tene je jotu hoi tya sudhi no male to te agl parent grand parent pase find kara kare
// class this etc badhu ama thi j ave
//prototype inheritance = ek prototype ni andr bijo prototype ani andr bijo prototyp
// js ma badhi vastu a ek andr object atle array to a object j chhe'(srting pan)
// array------object-----null
//string------object-----null   
//function-----object--null                    
//object na parent na hoi
//je propety object pase hoiy te array ane string pase hoi



//function a ek object chhe
// function ad(num)
// {
//     return num*5
// }
// ad.power=2
// console.log(ad.power)//2


function createUser(username,score)
{
    this.username=username
    this.score=score
}

createUser.prototype.increment=function()
{
    this.score++
}
createUser.prototype.printMe=function()
{
    console.log(`score is ${this.score}`);
}
const chai= new createUser("chai",25)
const tea= new createUser("tea",250)

chai.printMe()
chai.printMe()

/* new keyword ne read karvu */
//js new keyword thi constructor ape