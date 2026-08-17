function calculateGrade() {

    let name = document.getElementById("name").value;
    let mark1 = Number(document.getElementById("mark1").value);
    let mark2 = Number(document.getElementById("mark2").value);
    let mark3 = Number(document.getElementById("mark3").value);

    if (name === "" || mark1 === 0 || mark2 === 0 || mark3 === 0) {
        document.getElementById("result").innerHTML =
            "Please enter all marks!";
        return;
    }

    let total = mark1 + mark2 + mark3;
    let average = total / 3;
    let grade;

    if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    let status = average >= 50 ? "PASS" : "FAIL";

    document.getElementById("result").innerHTML =
        "Student: " + name +
        "<br>Total: " + total +
        "<br>Average: " + average.toFixed(2) +
        "<br>Grade: " + grade +
        "<br>Status: " + status;
}
