let a = 6

function factroail(number){
    let arr = Array.from(Array(number=1).keys())

    let c = arr.slice(1,).reduce((a,b)=>{
        return a*b
    })
    return (c)
}
factroail(a)