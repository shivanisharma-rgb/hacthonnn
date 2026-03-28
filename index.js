function markAttendance() {
    let name = document.getElementById("nameInput").value;

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    let now = new Date();
    let dateTime = now.toLocaleString();

    let attendanceData = {
        name: name,
        time: dateTime
    };

    let data = JSON.parse(localStorage.getItem("attendance")) || [];
    data.push(attendanceData);

    localStorage.setItem("attendance", JSON.stringify(data));

    displayAttendance();
    document.getElementById("nameInput").value = "";
}

function displayAttendance() {
    let list = document.getElementById("attendanceList");
    list.innerHTML = "";

    let data = JSON.parse(localStorage.getItem("attendance")) || [];

    data.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - " + item.time;
        list.appendChild(li);
    });
}

// page load hote hi data show ho
displayAttendance();