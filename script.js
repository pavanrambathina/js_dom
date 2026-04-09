var text1 = document.querySelector("#text1");
var btn1 = document.querySelector("#btn1");
var text2 = document.querySelector("#text2");
var btn2 = document.querySelector("#btn2");

btn1.addEventListener("click",()=>
{
    text1.innerHTML = "Intelligence";
    text1.style.background = "white";
    text1.style.color = "black";
});
btn2.addEventListener("click",()=>
{
    text2.textContent = "Learning";
    text2.style.background = "white";
    text2.style.color = "black";
});