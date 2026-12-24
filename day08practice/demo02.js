function add(a,b){
    //string template/interpolation
    console.log(`a+b =${a+b}`)
}
//function alias
const op1 = add 
op1(22,7)

//anoynomous function
const op2 =function(a,b){
    console.log(`a - b =${a - b}`)
}
op1(22,7)

//lamda expression  --multiline
const op3 =(a,b) => {
    const res =a *b
    console.log(`a * b = ${res}`)
}
op3(22,7)

//lambda expression ---onelin
const op4=(a,b) => console.log(`a/b = $ { a / b }` )
op4(22,7)

//higher order function
function doOperation(a,b,op){
    op(a,b)
}
doOperation(22,7,(x,y) => console.log(`a% b =${x%y}`))
console.log("------------------")

//callback fn 
countries = ["India", "USA", "Egypt", "Bhutan", "Lanka"]
countries.forEach((name) => console.log(name))
console.log("................................")

capCountries = countries.map((name) => name.toUpperCase())
capCountries.forEach((name) => console.log(name))
console.log("................................")