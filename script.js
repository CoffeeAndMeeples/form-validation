//grab the form object and change submit behavior
const myForm = document.getElementById("validation-form");
myForm.addEventListener("submit", (event) => {
    
    event.preventDefault();
    //if any inputs have an error acive alert user and do nothing else
    let validityChecked = "True";
    const inputCheck = getInputs();
    //check that all fields have a value
    inputCheck.forEach(item => {
        if (item.value === "") {
            validityChecked = "False";
        }
    })
    
    inputCheck.forEach(item => {
        //should probably put a "check validity" function in here instead of an if statement
        //then you can put in a return that will exit the arrow function
        
        if (!item.willValidate) {
            console.log(item);
            console.log(item.validity);
            validityChecked = "False";
        }
    })
    //if all fields are valid
    if (validityChecked === "False") {
        alert("All Fields Are Required");
    }
    else {
    alert("High Five");
    }
})


//validation listeners for each input to put validation text below the input
// var.error.classList doesn't appear to be a thing. I have no idea where i came up with it
const email = document.getElementById("email");

const emailError = document.querySelector("#email + div.alert-text");
email.addEventListener("input", (event) => {
    if (email.validity.typeMismatch) {
        emailError.textContent = "Must be a valid email address.";
        emailError.className = "error active";
        email.setCustomValidity("Must be a valid email address.");

        
    }
    else {
        emailError.textContent = "";
        emailError.classList.add("alert-text");
        emailError.classList.remove("error", "active");
    
    }

});

const country = document.getElementById("country");

const countryError = document.querySelector("#country + div.alert-text");
country.addEventListener("input", (event) => {
    if (country.value === "") {
        countryError.textContent = "This field may not be left empty";
        countryError.className = "error active";
        country.setCustomValidity("The country field may not be left empty.");
        
    }
    else {
        countryError.textContent = "";
        countryError.classList.add("alert-text");
        countryError.classList.remove("error", "active");

        event.preventDefault();
    
    }

});

//us postal code regex  ^[0-9]{5}(?:-[0-9]{4})?$
const postalcodetest = /^[0-9]{5}(?:-[0-9]{4})?$/;
const postalcode = document.getElementById("postalcode");

const postalError = document.querySelector("#postalcode + div.alert-text");
postalcode.addEventListener("input", (event) => {

    if (postalcodetest.test(postalcode.value)) {
        postalError.textContent = "";
        postalError.classList.add("alert-text");
        postalError.classList.remove("error", "active");
        
    }
    else {
        postalError.textContent = "Must be a valid postal code.";
        postalError.className = "error active";
        postalcode.setCustomValidity("Must be a valid postal code.");

        event.preventDefault();
    
    }

});

const password = document.getElementById("password");

const passwordError = document.querySelector("#password + div.alert-text");
password.addEventListener("input", (event) => {
    if (password.value) {
        passwordError.textContent = "";
        passwordError.classList.add("alert-text");
        passwordError.classList.remove("error", "active");
     
    }
    else {
        passwordError.textContent = "Password Field May Not Be Left Blank.";
        passwordError.className = "error active";
        password.setCustomValidity("Password Field May Not Be Left Blank.");

        event.preventDefault();
    
    }

});

const confirmpass = document.getElementById("confirm");

const confirmError = document.querySelector("#confirm + div.alert-text");
console.log(confirmError);
confirmpass.addEventListener("input", (event) => {
    
    if (confirmpass.value === password.value) {
        confirmError.textContent = "";
        confirmError.classList.add("alert-text");
        confirmError.classList.remove("error", "active");
        
    }
    else {
        confirmError.textContent = "Password and Confirm Password must match."
        confirmError.classList.add("error", "active");
        confirmpass.setCustomValidity("Password and Confirm Password must match.");

        event.preventDefault();
    
    }

});

function getInputs() {
    const inputs = [];
    const emailCheck = document.getElementById("email");
    inputs.push(emailCheck);
    const countryCheck = document.getElementById("country");
    inputs.push(countryCheck);
    const postalcodeCheck = document.getElementById("postalcode");
    inputs.push(postalcodeCheck);
    const passwordCheck = document.getElementById("password");
    inputs.push(passwordCheck);
    const confirmpassCheck = document.getElementById("confirm");
    inputs.push(confirmpassCheck);

    return inputs;
    
}