function arithmeticexecuter(fn,n1,n2){
    const res =fn(n1,n2)
    console.log(`Result- ${res}`)
}

arithmeticexecuter((n1,n2) => n1+n2,20,10)
arithmeticexecuter((n1,n2)=>n1-n2,20,10)
arithmeticexecuter((n1,n2) => n1*n2,20,10)
arithmeticexecuter((n1,n2) => n1/n2,20,10)