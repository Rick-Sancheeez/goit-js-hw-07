let form = document.querySelector(".login-form");

let userInfo = {};

form.addEventListener("submit", event => {
    event.preventDefault();
    const formEmail = event.target.elements.email.value.trim();
    const formPassword = event.target.elements.password.value.trim();

    if (formEmail === "" || formPassword === "") {
        return console.log("All form fields must be filled in");
    }
    userInfo.email = formEmail;
    userInfo.password = formPassword;
    console.log(userInfo);
    event.target.reset();
    
});
