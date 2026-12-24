//values are written directly inside the object
function demo01(){
    const p1={
        id:1,
        title:"Mac Book Pro",
        price:150000
    }
    console.log("p1:",p1)

}
demo01()

//values are first stored in variables and then assigned to object properties
function demo02(){
    const p2_id=2
    const p2_name ="iphone 18"
    const p2_price=22000
    const p2={
        id:p2_id,
        title:p2_name,
        price:p2_price
    }
    console.log("p2:",p2)
}
demo02()
//object property shorthand
function demo03(){
    const id =3
    const title="ipad pro"
    const price =125000
//shorter method to write
    const p3={id,title,price}
    //const p3={id:id,title:title,price:price}
    console.log("p3:",p3)
}
demo03()

function demo04(){
    //array destructuring 
    const arr=[10,20,30]
    const[n1,n2,n3] =arr
    //console.log(arr)
    console.log(n1,n2,n3)
}
demo04()

//const  p1={
//    id:1,
 //   title:"mac book pro",
  //  price:150000
//}
function demo05(){
//object destructuring
const {id,title,price}=p1
console.log("id:",id, ",name:",title, ",price:",price)

}
demo05()