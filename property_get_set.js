// Object.defineProperty()= aa property getter nad setter ni property chhe
function use(emial,password)
{
    this._email=emial
    this.password=password

    Object.defineProperty(this,'email',{
        get:function(){
            return this._email.toUpperCase()
        },
        set:function(value){
            this._email=value
        }
    })
}
const chai=new use("abc","chai")
console.log(chai.email)