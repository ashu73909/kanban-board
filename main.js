//exception :- never use event delegation with (dragging , blur , focus) events =>causes performance issue , b/c of constant calling
//drag and drop


const cards=document.querySelectorAll(".card");
let draggedTask=null;


document.addEventListener("click",(e)=>{
    if(e.target.classList.contains("btn")){
        const text=prompt("Enter Task !");
        if(!text) return;//instead text.value we use text for prompt
        const task =document.createElement("div");
        task.classList.add("task");
        task.textContent=text;//no need of .value
        //draggble , element have attribute draggble=> which value are true or false 
        task.setAttribute("draggable",true);

        //our main task is , to find card and container in which target button is present and then add task in their.
        // event delegation provide various method to navigate to ancestors and previous elements of current target element.
        //if button previous element was to be task-cont ,then
        //e.target.previousElementSibling.append(task); this follows struc. and adds task to first previous element=> used if just previous element was div .task-cont


        //e.closest(""):- a highly efficient technique used to find the nearest ancestor element that matches a specific CSS selector, starting from the exact element that triggered an event /in this case button 
        const card=e.target.closest(".card");//this goes particular target:button card and append task over their
        const taskCont=card.querySelector(".task-cont");//we get task container
        taskCont.append(task); 
    }
});

//drag beahviour on tasks
//just after drag starts  on task(div)
document.addEventListener("dragstart",(e)=>{
    if(e.target.classList.contains("task")){
        draggedTask=e.target;
        e.target.classList.add("dragging");//opacity and red color...
    }
})
//if drag ends on some other card 
document.addEventListener("dragend",(e)=>{
    if(e.target.classList.contains("task")){
        e.target.classList.remove("dragging");
        draggedTask=null;
    }
})

//drag beahviour on cards
//card default behaviour for drag is false i.e. it doesn't allow drag ,so we used preventDefault() to makes it dragging attribute value true... 
cards.forEach((card)=>{
    //if something drag overs the cards
    card.addEventListener("dragover",(e)=>{
        e.preventDefault();
        card.classList.add("dragOver");
    })
    card.addEventListener("dragleave",(e)=>{
        card.classList.remove("dragOver");
    })
    card.addEventListener("drop",(e)=>{
        card.classList.remove("dragOver");
        if(draggedTask){//if dragged task is not null
            card.querySelector(".task-cont").appendChild(draggedTask);
        }
    })
})