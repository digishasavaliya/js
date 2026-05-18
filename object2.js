//constructor function

// const ob=new Object();


const a={1:"digisha",2:"savaliya"};

const b={3:"abc",4:"xyz"};


// const c=Object.assign({},a,b);//object ma 2 object ne merge kari sakay che
// console.log(c);//{ '1': 'digisha', '2': 'savaliya', '3': 'abc', '4': 'xyz' }

const c={...a,...b};//spread operator thi pan object ma 2 object ne merge kari sakay che
// console.log(c);//{ '1': 'digisha', '2': 'savaliya', '3': 'abc', '4': 'xyz' }

//object.key()==>object ni key ne array ma return kare che
//object.value()==>object ni value ne array ma return kare che
//object.entries()==>object ni key ane value ne array of array ma return kare che    

//hasOwnProperty()==>object ma key che ke nai te check kare che and boolean ma return kare che