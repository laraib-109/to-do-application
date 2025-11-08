let input = document.querySelector("#task");
let btn = document.querySelector("#addTask");
let ul = document.querySelector("#parent")

btn.addEventListener("click", () => {
  let task = input.value;

  if (task == "") {
   input.style.border = "3px solid red"
  }
   else {
    input.style.border = ""; 
  
    // create li
    let li = document.createElement("li");

//  create checkbox
let checkbox = document.createElement("input")
checkbox.type = 'checkbox'

//  create span
let span = document.createElement("span")
span.textContent = task

//  create dlt btn
let dltbtn = document.createElement("i")
dltbtn.className = "fa-solid fa-eraser"

//  create edit btn
let edit = document.createElement("i")
edit.className = "fa-solid fa-pen-to-square"

// append all
li.append(checkbox , span , dltbtn , edit)
ul.appendChild(li)

    // input clear
    input.value = "";

//  create logic
checkbox.addEventListener("change" , () => {
if(checkbox.checked){
    span.className = "box"   
}
else{
span.className = "box2"    
}
})

// delete logic
dltbtn.addEventListener("click" , () =>{
 li.remove()   
})

// edit logic
edit.addEventListener("click" , () =>{
 let newText = document.createElement("input")   
 newText.type = 'text'
newText.value = span.textContent
newText.className = 'editbox'


li.replaceChild(newText , span)
newText.focus()

newText.addEventListener("keypress",(e) =>{
  if(e.key === "Enter") {
span.textContent = newText.value
li.replaceChild(span , newText)
  }
})
})

}
});