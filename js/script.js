const $ = (id) => document.getElementById(id);

// GET ADD EMPLOYEE FORM AND EMPLOYEE TABLE FROM THE DOM
let employees = $("employees");
let form = $("addForm");

// SET A COUNT VARIABLE TO DISPLAY NEXT TO EMPLOYEES HEADER
let count = 0;
$("empCount").innerHTML = "(0)";

// ADD EMPLOYEE
form.addEventListener('submit', (e) => {
    "use strict";
    // PREVENT FORM SUBMISSION
    e.preventDefault();

    // GET THE VALUES FROM THE TEXT BOXES
    let id = $("id").value;
    let name = $("name").value;
    let extension = $("extension").value;
    let email = $("email").value;
    let department = $("department").value;

    // INSERT A NEW ROW AT THE END OF THE EMPLOYEES TABLE
    let newRow = employees.insertRow();
    
    // INSERT A CELL FOR EACH ITEM WITHIN THE NEW ROW
    let cellID = newRow.insertCell();
    let cellName = newRow.insertCell();
    let cellExt = newRow.insertCell();
    let cellEmail = newRow.insertCell();
    let cellDept = newRow.insertCell();
    let cellDelete = newRow.insertCell();

    // APPEND THE TEXT VALUES AS TEXT NODES WITHIN THE CELLS
    cellID.appendChild(document.createTextNode(id));
    cellName.appendChild(document.createTextNode(name));
    cellExt.appendChild(document.createTextNode(extension));
    cellEmail.appendChild(document.createTextNode(email));
    cellDept.appendChild(document.createTextNode(department));

    // CREATE THE DELETE BUTTON
    let deleteButton = document.createElement("button");
    cellDelete.appendChild(deleteButton);
    deleteButton.className = "btn btn-danger";
    deleteButton.appendChild(document.createTextNode("X"));
    deleteButton.addEventListener("click", deleteEmployee);

    // RESET THE FORM
    $("id").value = "";
    $("name").value = "";
    $("extension").value = "";
    $("email").value = "";
    $("department").value = "";

    // SET FOCUS BACK TO THE ID TEXT BOX
    $("id").focus();

    // INCREMENENT THE NUMBER OF EMPLOYEES IN THE TABLE
    count++;
    $("empCount").innerHTML = "(" + count + ")";
});

// DELETE EMPLOYEE
var deleteEmployee = function(e) 
{
    "use strict";
    let currentRow = e.target.parentNode.parentNode;
    if (confirm("Delete user #" + currentRow.firstChild.innerHTML + "?"))
    {
        employees.deleteRow(currentRow.rowIndex);
        count--;
        $("empCount").innerHTML = "(" + count + ")";
    }
}
