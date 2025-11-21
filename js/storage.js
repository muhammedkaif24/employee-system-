// Just simple utility functions so code looks human

function getEmployees() {
    if (!localStorage.getItem("emps")) {
        let sample = [
            { id: 1, name: "Rahul Sharma", dept: "IT" },
            { id: 2, name: "Aisha Khan", dept: "HR" },
            { id: 3, name: "Manoj Verma", dept: "Finance" }
        ];
        localStorage.setItem("emps", JSON.stringify(sample));
    }
    return JSON.parse(localStorage.getItem("emps"));
}

function getBookings() {
    return JSON.parse(localStorage.getItem("bookings") || "[]");
}

function saveBookings(list) {
    localStorage.setItem("bookings", JSON.stringify(list));
}
