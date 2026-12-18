//high order function
function highorderFunction(fn){
    fn()
}

function f1(){
    console.log("Inside f1")
}
function f2(){
    console.log("inside f2")
}
function f3(){
    console.log("inside f3")
}

highorderFunction(f1)
highorderFunction(f2)
highorderFunction(f3)