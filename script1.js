function convert() {

    let km = document.getElementById("km").value;

    if (km === "" || Number(km) < 0) {
        document.getElementById("result").innerHTML =
            "Please enter a valid value";
        return;
    }

    let miles = Number(km) * 0.621371;

    document.getElementById("result").innerHTML =
        miles.toFixed(2) + " Miles";

    document.getElementById("page").style.backgroundColor =
        "lightpink";
}