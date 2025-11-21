if (!localStorage.getItem("logged")) {
    window.location = "login.html";
}

function loadBookings() {
    let bookings = getBookings();
    let emps = getEmployees();

    let nameFilter = document.getElementById("filterName").value.toLowerCase();
    let dateFilter = document.getElementById("filterDate").value;

    let tb = document.getElementById("bookingTable");
    tb.innerHTML = "";

    bookings
        .filter(b => {
            let emp = emps.find(e => e.id === b.emp);
            if (nameFilter && !emp.name.toLowerCase().includes(nameFilter)) return false;
            if (dateFilter && b.date !== dateFilter) return false;
            return true;
        })
        .forEach(b => {
            let emp = emps.find(e => e.id === b.emp);
            let row = `
                <tr>
                    <td>${emp.name}</td>
                    <td>${b.date}</td>
                    <td>${b.time}</td>
                    <td>${b.msg}</td>
                </tr>
            `;
            tb.innerHTML += row;
        });
}

loadBookings();
