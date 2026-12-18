
//constructor function
function Person(name = "",age=0){
this.name=name
this.age=age
}
const p1 =new person()
console.log(p1)

const p2=new Person("anil",23)
console.log(p2)

const p3=new Person("mukesh",34)
console.log(p3)

const p4=new Person("Ramesh",36)
p4.city ="pune"
console.log(p4)
