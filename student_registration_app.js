let NameList=[];
document.getElementById("form").addEventListener("submit",function (event){event.preventDefault();
    let name=document.getElementById("studentName").value;
    NameList.push(name);
    let list= document.getElementById("list");
    list.innerHTML="";
    for( let i=0; i<NameList.length; i++){
        const li= document.createElement("li");
        li.textContent=NameList[i];
        list.appendChild(li);
           
    }

    
    document.getElementById("studentName").value='';
})


