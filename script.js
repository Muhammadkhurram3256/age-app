document.getElementById("btn").addEventListener("click", function () {

    var dob = document.getElementById("dob").value;

    if (dob === "") {
        alert("Please select your date of birth");
        return;
    }

    var birthDate = new Date(dob);
    var now = new Date();

    var difference = now - birthDate;

    var totalSeconds = Math.floor(difference / 1000);
    var totalHours = Math.floor(totalSeconds / 3600);
    var totalDays = Math.floor(totalHours / 24);

    var years = Math.floor(totalDays / 365);
    var months = Math.floor((totalDays % 365) / 30);
    var days = (totalDays % 365) % 30;

    document.getElementById("output").innerHTML =
        "Years : " + years + "<br>" +
        "Months : " + months + "<br>" +
        "Days : " + days + "<br>" +
        "Hours : " + totalHours + "<br>" +
        "Seconds : " + totalSeconds;
});
