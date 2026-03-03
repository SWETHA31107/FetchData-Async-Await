const refreshBtn=document.getElementById("refresh")


btn.addEventListener("click",async()=>{
    const load=document.getElementById("load")
    const error=document.getElementById("error")
    const output=document.getElementById("output")

    error.innerText=""
    output.innerText=""
    load.classList.remove("hidden")
    load.className="text-cyan-950 font-bold"

    try{
        const response=await fetch("https://baconipsum.com/api/?type=all")
        if(!response.ok){
            throw new Error("It is an error!")
        }
        const data=await response.json();
        load.classList.add("hidden")
        data.forEach(para => {
                const p=document.createElement("p")
                p.textContent=para;
                p.classList.add("p-5","bg-slate-300","text-justify")
                output.classList.add("p-2","bg-black","rounded-lg")
                output.appendChild(p)           
        });
    }
    catch(err){
        load.classList.add("hidden")
        error.innerText="Error!"
    }

   
})

refreshBtn.addEventListener("click", () => {
    output.classList.remove("p-2","bg-black","rounded-lg")
     output.innerText="" 
});