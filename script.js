const b=document.querySelector("#menu"),n=document.querySelector("#links");
b.addEventListener("click",()=>n.classList.toggle("open"));
document.querySelectorAll("#links a").forEach(a=>a.addEventListener("click",()=>n.classList.remove("open")));
