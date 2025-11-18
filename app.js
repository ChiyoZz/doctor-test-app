let data = [];

function loadTable() {
    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";

    data.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td data-label="Clinic / Doctor">${item.clinic}</td>
                <td data-label="HBV PCR">${item.hbv}</td>
                <td data-label="Price">${item.price1}</td>
                <td data-label="HCV PCR">${item.hcv}</td>
                <td data-label="Price">${item.price2}</td>
                <td data-label="Action">
                    <button class="action-btn edit-btn" onclick="editRecord(${index})">Edit</button>
                    <button class="action-btn delete-btn" onclick="deleteRecord(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function addRecord() {
    const clinic = document.getElementById("clinicName").value;
    const hbv = document.getElementById("hbv").value;
    const price1 = document.getElementById("price1").value;
    const hcv = document.getElementById("hcv").value;
    const price2 = document.getElementById("price2").value;

    if (!clinic || !hbv || !price1 || !hcv || !price2) {
        alert("Please fill all fields");
        return;
    }

    data.push({ clinic, hbv, price1, hcv, price2 });
    saveData();
    loadTable();

    document.getElementById("clinicName").value = "";
    document.getElementById("hbv").value = "";
    document.getElementById("price1").value = "";
    document.getElementById("hcv").value = "";
    document.getElementById("price2").value = "";
}

function editRecord(index) {
    let newClinic = prompt("Edit Clinic / Doctor:", data[index].clinic);
    let newHbv = prompt("Edit HBV PCR:", data[index].hbv);
    let newPrice1 = prompt("Edit Price 1:", data[index].price1);
    let newHcv = prompt("Edit HCV PCR:", data[index].hcv);
    let newPrice2 = prompt("Edit Price 2:", data[index].price2);

    if (newClinic && newHbv && newPrice1 && newHcv && newPrice2) {
        data[index] = {
            clinic: newClinic,
            hbv: newHbv,
            price1: newPrice1,
            hcv: newHcv,
            price2: newPrice2
        };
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
    localStorage.setItem("clinicTestData", JSON.stringify(data));
}

function loadData() {
    let stored = localStorage.getItem("clinicTestData");
    if (stored) data = JSON.parse(stored);
    loadTable();
}

window.onload = loadData;
