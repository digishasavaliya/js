class user{
    constructor(username)
    {
        this.username=username
    }
    logme()
    {
        console.log(`username is ${this.username}`)
    }
}
class teacher extends user
{
    constructor(username,email,password)
    {
        super(username)
        this.email=email
        this.password=password
    }
     addcouse()
{
    console.log(`a new couse was added by ${this.username}`)
}
}

const chai= new teacher("chai","chai@123","123")
chai.addcouse()