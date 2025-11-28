
let students = [
    { name: "Sai Krishna", subject: "Math", marks: 85 },
    { name: "Akhil", subject: "FEDF", marks: 92 },
    { name: "Vikas", subject: "DAV", marks: 76 },
    { name: "Dilip", subject: "OS", marks: 64 },
    { name: "Argus", subject: "Science", marks: 88 }
];


function loadTable(data = students) {
    let body = document.getElementById("tableBody");
    body.innerHTML = "";

    data.forEach(s => {
        body.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.subject}</td>
                <td>${s.marks}</td>
            </tr>`;
    });
}
loadTable();


let sortDirection = true;

function sortTable(column) {
    students.sort((a, b) => {
        let values = [a.name, a.subject, a.marks];
        let values2 = [b.name, b.subject, b.marks];

        if (values[column] > values2[column]) return sortDirection ? 1 : -1;
        if (values[column] < values2[column]) return sortDirection ? -1 : 1;
        return 0;
    });

    sortDirection = !sortDirection;
    loadTable();
}


function filterTable() {
    let subject = document.getElementById("subjectFilter").value;
    let min = document.getElementById("minScore").value;
    let max = document.getElementById("maxScore").value;

    let filtered = students.filter(s => {
        return (
            (subject === "" || s.subject === subject) &&
            (min === "" || s.marks >= min) &&
            (max === "" || s.marks <= max)
        );
    });

    loadTable(filtered);
}
