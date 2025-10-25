let button = document.getElementById("btn")
button .addEventListener("click", ()=>{
    alert("click hear")
    document.querySelector(".box") .innerHTML ="<b>we are click</b> enjoy your click"
})
    button .addEventListener("dblclick", ()=>{
    document.querySelector(".box") .innerHTML ="<b>we are click</b> enjoy your click"
    })
    button .addEventListener("contextmenu", ()=>{
      alert("hack us by right clike please")
})
    document.addEventListener("keydown", (e)=>{
        console.log(e.key, e.keyCode)

    })