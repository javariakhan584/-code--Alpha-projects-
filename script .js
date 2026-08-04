let data = [];

function addData() {
    const input = document.getElementById("dataInput");
    const value = input.value.trim();

    if (value === "") {
        alert("Please enter data!");
        return;
    }

    if (data.includes(value)) {
        alert("Duplicate data found!");
        return;
    }

    data.push(value);
    input.value = "";
    displayData();
}

function displayData() {
    const list = document.getElementById("dataList");
    list.innerHTML = "";

    data.forEach((item, index) => {
        list.innerHTML += `
        <li>
            ${item}
            <button onclick="removeData(${index})">Remove</button>
        </li>`;
    });
}

function removeData(index) {
    data.splice(index, 1);
    displayData();
}
