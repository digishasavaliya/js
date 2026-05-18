// //closure nu documention vachavu

// // inner function ne outer function no scope male at the create time








// // lexixal scoping




 function outer()
 {
    let username="abc"
    function inner()
    {
         console.log(username)
    }
     function inne2r()
    {
         console.log(username)
    }
    inner()
    inner2()
    //innner and inner2 a ek bija na variable k method access na kari shake inner and inner2 na nu kai pn outer access na kari shake
 }
 //console.log(username) error
outer()




//closure

// if EC ne hataavi devi to te memmroy na refernce no role avi jay

//function retrun kari tyre scope or lexicol scope return thy

