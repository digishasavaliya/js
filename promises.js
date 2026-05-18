//promises nu documention read karvnu baki chhe

//promise a object chhe
//promise
//je task apde api te atyre ne atyre complete na thy 

// promise na 3 state hoi
//most of promise apde consume j kari less promise banvi 



//promise ni library : Q and blue bird
// bov time pela blue bird a fetch(),then() ,etc use kari shakay 
// but atyre badhu in built api de

//create promise
const promiseOne = new Promise(function(resolve,reject)
{
    //do an async task
    //DB class ,cryptography,network
    setTimeout(function()
{
    console.log('async task is complete')
    resolve()
},1000)
})

//then and reslove ne connect kari to j  promise consumed print thy

promiseOne.then(function()
{
    console.log("promise consumed")
})//then() nu relation direct reslove jode chhe






new Promise(function(reslove,reject)
{
    setTimeout(function()
{
    console.log("async task 2");
    reslove()
},1000)
}).then(function()
{
    console.log("async 2 resloved")
})


const promiseTree =new Promise(function(reslove,reject)
{
    setTimeout(function()
{
    reslove({usename:"chai",email:"chai@example.com"})

},1000)
})

promiseTree.then(function(user)
{
     console.log(user)
}
)


const promiseFour=new Promise(function(reslove,reject)
{
    setTimeout(function()
        {
            const error=false
            if(!error)
            {
                resolve({usename:"digisha",password:"123"})
            }
            else
            {
                reject("ERROR:something went wrong")
            }

        }
    ,1000)
})

promiseFour.then((user)=>{
    console.log(user)
    return user.username
}).then((username)=>{
    console.log(username)
}).catch(function(error)
{
    console.log(error)
}).finally()

//async thodi var wait kare
