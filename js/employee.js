if (!localStorage.getItem("logged")) {
    window.location = "login.html";
}

let selectedEmp = null;

function loadEmployees() {
    let emps = getEmployees();
    let box = document.getElementById("empList");
    box.innerHTML = "";

    emps.forEach(emp => {
        let card = document.createElement("div");
        card.className = "emp-card";
        card.innerHTML = `
            <h3>${emp.name}</h3>
            <p>${emp.dept}</p>
            <button onclick="openPopup(${emp.id})">Book</button>
        `;
        box.appendChild(card);
    });
}

loadEmployees();

function openPopup(id) {
    selectedEmp = id;
    let emp = getEmployees().find(e => e.id === id);
    document.getElementById("empName").innerText = emp.name;
    document.getElementById("popup").style.display = "block";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

function saveBooking() {
    let date = document.getElementById("bDate").value;
    let time = document.getElementById("bTime").value;
    let msg = document.getElementById("bMsg").value;

    let all = getBookings();

    // conflict check
    let clash = all.find(b => b.emp == selectedEmp && b.date == date && b.time == time);
    if (clash) {
        alert("Employee already booked for that time");
        return;
    }

    all.push({
        emp: selectedEmp,
        date,
        time,
        msg
    });

    saveBookings(all);
    closePopup();
    alert("Booking saved");
}
