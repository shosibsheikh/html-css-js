console.log("xyz"); 

let boxes = document.getElementsByClassName("box")
console.log(boxes)

boxes[2].Style.backgroundcolor = "red"

document.getElementById("redbox").style.background = "red"
 document.querySelector(".box").Style.backgroundcolor = "green";

console.log(document.querySelectorAll(".box"))
document.querySelectorAll(".box").forEach(e =>{
    e.Style.BackgroundColor = "red";
})