// function Check()
// {
//     alert("Hello World");
//     document.ln("console");
// }

function Check() {
    let name = document.getElementById("username").value;

    if (document.getElementById("alertBox").checked) {
        alert("Hello " + name);
    }

    if (document.getElementById("consoleBox").checked) {
        console.log("Hello " + name);
    }

    if (document.getElementById("documentBox").checked) {
        document.getElementById("output").innerHTML = "Hello " + name;
    }
}
