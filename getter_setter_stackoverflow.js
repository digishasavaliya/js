//jo getter kari to setter karvu j pade
///get = return function
//set= construtor menas value ne assign kare 

// class user{
//     constructor(username,password)
//     {
//         this.username=username
//         this.password=password
//     }
//     get password()
//     {
//         return this.password.toUpperCase()
//     }
//     set password(value)
//     {
//         this.password=value.toUpperCase()
//     }
// }
// const abc= new user("abc","123")
//     console.log(abc.password)

 //in this above code construor passwird or set and get password are so error is occure 
 // to clean this error get and set method use _ so run set and get property not constror




class user{
    constructor(username,password)
    {
        this.username=username
        this.password=password
    }
    get password()
    {
        return this._password.toUpperCase()
    }
    set password(value)
    {
        this._password=value.toUpperCase()
    }
}
const abc= new user("abc","abc")
    console.log(abc.password)
