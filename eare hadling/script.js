let a = prompt("enter first number")
let b = prompt("enter sceond number")

if(isNaN(a) || isNaN(b)){
    throw SyntaxError("sorry this is not allowed")
}

// let sum = parseInt(a) + parseInt(b)
// 
// try{
// console.log("This sum is", sum*x)
// }catch (error){
    // console.log("error is")
// }
let sum = parseInt(a) + parseInt(b)

function main(){
    let x = 1;
try{
console.log("This sum is", sum*x)
return true
}catch (error){
    console.log("error is")
    return false
}
finally{
    console.log("files aer being closed and db connection is being closed")

}
}
let c = main()