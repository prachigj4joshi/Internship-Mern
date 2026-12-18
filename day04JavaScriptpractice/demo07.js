function add(n1,n2){
    return n1+n2
}

function sub(n1,n2){
    return n1 -n2
}
function mul(n1,n2){
    return n1 *n2
}
function div(n1,n2)
{
    return n1/n2
}

function arithmeticexecuter(fn,n1,n2){
    const res =fn(n1,n2)//high order function
    console.log(`result - ${res}`)
}
arithmeticexecuter(add,20,10)
arithmeticexecuter(sub,20,10)
arithmeticexecuter(mul,20,10)
arithmeticexecuter(div,20,10)