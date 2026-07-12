
let form = document.querySelector('form');
let tableBody = document.querySelector('.table-body');
let updateBtn = document.querySelector('.update-btn');
let submitBtn = document.querySelector('.submit-btn');
let array = [];
let editId = null;

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let formData = new FormData(form)
    let elementObject = Object.fromEntries(formData.entries())

    if (editId !== null) {
        let studentToUpdate = array.find((std) => std.id == editId)
        if (studentToUpdate) {
            Object.assign(studentToUpdate, elementObject)
        }

        editId = null;
        submitBtn.innerText = "Submit";
    }
    else {
        elementObject.id = Date.now();
        array.push(elementObject)
    }
    console.log(elementObject);
    renderUser();
    form.reset();
})

function renderUser() {
    let student = array.map((std) => {
        return ` <tr class="table-row">
                    <td>${std.fullname}</td>
                    <td>${std.email}</td>
                    <td>${std.course}</td>
                    <td>${std.semester}</td>
                    <td><button class="update-btn" data-id=${std.id}>UPDATE</button></td>
                </tr> `
    }).join("");
    tableBody.innerHTML = student;
}

tableBody.addEventListener('click', (e) => {
    if (e.target.classList.contains('update-btn')) {
        let id = Number(e.target.dataset.id);
        let student = array.find((std) => std.id == id)
        console.log(student);
        if (student) {
            Object.keys(student).forEach((key) => {
                if (form.elements[key]) {
                    form.elements[key].value = student[key]
                }

            });
            editId = id;
            submitBtn.innerText = "Update";

        }
    }
})

