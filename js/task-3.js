let form = document.getElementById("name-input");
let spanElement = document.getElementById("name-output");

let spanInitialValue = spanElement.textContent;

let spanChanger = (Event) => {
    if(Event.currentTarget.value.trim() === ""){
        spanElement.textContent = spanInitialValue;
    } else {
        spanElement.textContent = Event.currentTarget.value.trim();
    }
}

form.addEventListener("input", spanChanger);

/*      


form.addEventListener("blur", (event) => {
    spanElement.textContent = spanInitialValue;
});
*/