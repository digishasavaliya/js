const num=[1,2,3,4,5,6,78,8,987]

//filter
const n=num.filter(   (m)=>m>4)
console.log(n);//[4]




const n1=num.map((nums)=>nums+10)
console.log(n1);//[11,12,13,14,15,16,18,18,997]



const n2=num.reduce((acc,cur)=>acc+cur,0)
console.log(n2);//1111