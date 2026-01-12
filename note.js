const createBtn = document.querySelector(".btn");
const noteContainer = document.querySelector(".noteContainer");
const note = document.querySelectorAll(".text");

const showNotes = () => {
    noteContainer.innerHTML = localStorage.getItem("notes");
}
showNotes();

const updateOnStorage = () => {
    localStorage.setItem("notes",noteContainer.innerHTML);
    
}

createBtn.addEventListener("click",() => {
    const pTag = document.createElement("p");
    pTag.classList.add("text");
    pTag.setAttribute("contenteditable","true");
    const img = document.createElement("img");
    img.src = "img/delete.png";
    pTag.append(img);
    noteContainer.append(pTag);
});

noteContainer.addEventListener("click",(event) => {
    
    if(event.target.tagName === "IMG"){
        event.target.parentElement.remove();
        updateOnStorage();
    }else if(event.target.tagName === "P"){
        notes = document.querySelectorAll(".text");
        notes.forEach(element => {
            element.onkeyup = () => {
                updateOnStorage();
            }
        });
    }
})

document.addEventListener("keydown", (event) => {
    if(event.key === "Enter"){
        document.execCommand("insertLineBreak");
        event.preventDefault();
    }
})

console.log("Testing");
console.log("second");
console.log("second");
console.log("second");
console.log("second");