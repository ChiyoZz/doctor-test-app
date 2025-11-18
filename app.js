let data = [];

function loadTable() {
    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";

    data.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${item.doctor}</td>
                <td>${item.test}</td>
                <td>${item.price}</td>
                <td>
                    <button onclick="editRecord(${index})">Edit</button>
                    <button onclick="deleteRecord(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function addRecord() {
    const doctor = document.getElementById("doctorName").value;
    const test = document.getElementById("testName").value;
    const price = document.getElementById("price").value;

    if (!doctor || !test || !price) {
        alert("Please fill all fields");
        return;
    }

    data.push({ doctor, test, price });
    saveData();
    loadTable();

    document.getElementById("doctorName").value = "";
    document.getElementById("testName").value = "";
    document.getElementById("price").value = "";
}

function editRecord(index) {
    let newDoctor = prompt("Edit doctor name:", data[index].doctor);
    let newTest = prompt("Edit test name:", data[index].test);
    let newPrice = prompt("Edit price:", data[index].price);

    if (newDoctor && newTest && newPrice) {
        data[index] = { doctor: newDoctor, test: newTest, price: newPrice };
        saveData();
        loadTable();
    }
}

function deleteRecord(index) {
    if (confirm("Delete this record?")) {
        data.splice(index, 1);
        saveData();
        loadTable();
    }
}

function searchTable() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let rows = document.querySelectorAll("#dataTable tbody tr");

    rows.forEach(row => {
        row.style.display =
            row.innerText.toLowerCase().includes(input) ? "" : "none";
    });
}

function saveData() {
    localStorage.setItem("doctorTestData", JSON.stringify(data));
}

function loadData() {
    let stored = localStorage.getItem("doctorTestData");
    if (stored) data = JSON.parse(stored);
    loadTable();
}

window.onload = loadData;
