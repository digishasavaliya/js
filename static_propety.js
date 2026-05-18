class user{
    constructor(username)
    {
        this.username=username
    }
    logme()
    {
        console.log(`username is ${this.username}`)
    }
      creaateid()
     {
        return `123`
     }
}
const abc=new user("abc")
console.log(abc.creaateid())

//static baki