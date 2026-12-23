
function register() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let course = document.getElementById("course").value;

    if (name === "" || email === "" ||
        phone === "" || course === "") {

        document.getElementById("message").innerHTML =
        "Please fill all details";

    } else {

        document.getElementById("message").innerHTML =
        "Registration Successful! Welcome " + name;
    }
}
