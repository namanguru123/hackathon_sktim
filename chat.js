let input = document.querySelector("input");
let send = document.querySelector("#send");
let content1 = document.querySelector(".content1");
let content2 = document.querySelector(".content2");
let name = document.querySelector(".name");

send.addEventListener("click", ()=>{
    let msg= document.createElement("div");
    msg.classList.add("msg");
    let img = document.createElement("img");
    img.setAttribute('src', 'f.jpg');
    let msgmain = document.createElement("div");
    msgmain.classList.add("msg-main");
    msgmain.innerText = input.value;
    msg.appendChild(img);
    msg.appendChild(msgmain);
    content2.appendChild(msg);
    input.value = "";
    rep();

   


    
    





})


function rep() {

    setTimeout(async ()=>{
        let reply= document.createElement("div");
        reply.classList.add("reply");
        let img2 = document.createElement("img");
        img2.setAttribute('src', 'psy2.jpg');
        let rplmain = document.createElement("div");
        rplmain.classList.add("reply-main");
        rplmain.innerHTML = `<a href = "psy.html"> Link</a>`;
        reply.appendChild(img2);
        
        
        reply.appendChild(rplmain);
        content1.appendChild(reply);
    
    }, 2000)
   
}

setTimeout(async ()=>{
    let reply= document.createElement("div");
    reply.classList.add("reply");
    let img2 = document.createElement("img");
    img2.setAttribute('src', 'psy2.jpg');
    let rplmain = document.createElement("div");
    rplmain.classList.add("reply-main");
    rplmain.innerText = "Do you need any help?(yes or no)";
    reply.appendChild(img2);
    
    
    reply.appendChild(rplmain);
    content1.appendChild(reply);

}, 2000)



input.addEventListener('select', ()=>{
    input.style.borderColor = "black";
})


