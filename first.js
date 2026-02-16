let input = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {
    if(input.value === ""){
        alert("please fill this")

    }else{
    alert ("task added")
    }
    let items = document.createElement("li");
    items.innerText = input.value;
    ul.append(items)

    let deletebtn = document.createElement("button");
    deletebtn.innerText = "Delete";
    items.append(deletebtn);
    deletebtn.classList.add("del");
    deletebtn.addEventListener("click", function () {
        items.remove()

    })
    input.value = "";

   

})