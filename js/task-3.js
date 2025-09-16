let form = document.getElementById("name-input");
let spanElement = document.getElementById("name-output");

let spanInitialValue = spanElement.textContent;

let spanChanger = (event) => {
    if(event.currentTarget.value.trim() === ""){
        spanElement.textContent = spanInitialValue;
    } else {
        spanElement.textContent = event.currentTarget.value.trim();
    }
}

form.addEventListener("input", spanChanger);
