//ES6 pachi badhu use thy

class use{
    constructor(username,email,password)
    {
        this.username=username
        this.email=-email
        this.password=password
    }
    encryptpassword()
    {
        return `${this.password}abc`
    } 
    ch()
    {
        return `${this.username.toUpperCase()}`
    }
}
const chai=new use("chai","chai@12.email","123")

console.log(chai.encryptpassword())
console.log(chai.ch())


//behind the scene
//use function 

function user(username,email,password)
    {
        this.username=username
        this.email=-email
        this.password=password
    }

user.prototype.encryptpassword=function()
{
    return `${this.password}abc`
}

user.prototype.ch=function()
    {
        return `${this.username.toUpperCase()}`
    }

    const tea=new use("chai","chai@12.email","167")
console.log(tea.encryptpassword())
console.log(tea.ch())