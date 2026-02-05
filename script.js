let headind=document.getElementById("headind")
headind.innerText="DOM Element Selected by ID"

let pera=document.getElementsByTagName("p")

pera[0].innerText="First paragraph updated"

let btn=document.getElementsByClassName("btn")

btn[0].innerText="Click Me"

let h2=document.querySelector("h2")
h2.style.color="blue"

let li=document.querySelectorAll("li")

li[0].style.color="green"
li[1].style.color="green"
li[2].style.color="green"
li[3].style.color="green"
li[4].style.color="green"

let paraghrap=document.getElementsByClassName("paraghrap")[0]

paraghrap.style.fontSize="20px"
paraghrap.style.color="yellowgreen"
paraghrap.style.backgroundColor="rgba(178, 177, 177, 0.25)"


