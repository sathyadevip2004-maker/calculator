var inp=document.getElementById("inp")
var btnc=document.getElementById("btnc")
var btnm=document.getElementById("btnm")
var btnde=document.getElementById("btnde")
var btnd=document.getElementById("btnd")
var btn7=document.getElementById("btn7")
var btn8=document.getElementById("btn8")
var btn9=document.getElementById("btn9")
var btnx=document.getElementById("btnx")
var btn4=document.getElementById("btn4")
var btn5=document.getElementById("btn5")
var btn6=document.getElementById("btn6")
var btns=document.getElementById("btns")
var btn1=document.getElementById("btn1")
var btn2=document.getElementById("btn2")
var btn3=document.getElementById("btn3")
var btna=document.getElementById("btna")
var btn0=document.getElementById("btn0")
var btn01=document.getElementById("btn01")
var btnp=document.getElementById("btnp")
var btneq=document.getElementById("btneq")

btn7.addEventListener("click", ()=>{
    inp.value+=7
})
btn8.addEventListener("click", ()=>{
    inp.value+=8
})
btn9.addEventListener("click", ()=>{
    inp.value+=9
})
btnx.addEventListener("click", ()=>{
    inp.value+="*"
})
btn4.addEventListener("click", ()=>{
    inp.value+=4
})
btn5.addEventListener("click", ()=>{
    inp.value+=5
})
btn6.addEventListener("click", ()=>{
    inp.value+=6
})
btns.addEventListener("click", ()=>{
    inp.value+="-"
})
btn1.addEventListener("click", ()=>{
    inp.value+=1
})
btn2.addEventListener("click", ()=>{
    inp.value+=2
})
btn3.addEventListener("click", ()=>{
    inp.value+=3
})
btna.addEventListener("click", ()=>{
    inp.value+="+"
})
btn0.addEventListener("click", ()=>{
    inp.value+="00"
})
btn01.addEventListener("click", ()=>{
    inp.value+=0
})
btnp.addEventListener("click", ()=>{
    inp.value+="."
})
btneq.addEventListener("click", ()=>{
    inp.value=eval(inp.value)
})
btnc.addEventListener("click", ()=>{
    inp.value=""
})
btnm.addEventListener("click", ()=>{
    inp.value+="%"
})
btnde.addEventListener("click", ()=>{
    inp.value=inp.value.slice(0,-1)
})
btnd.addEventListener("click", ()=>{
    inp.value+="/"
})




