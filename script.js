function checkBooking() {
  let name = document.getElementById("name").value;
  let guests = Number(document.getElementById("guests").value);

  if (name == "") {
    document.getElementById("result").innerHTML = "Please enter your name.";
  } else if (guests < 1) {
    document.getElementById("result").innerHTML = "Please enter the number of guests.";
  } else if (guests > 8) {
    document.getElementById("result").innerHTML = "For more than 8 guests, please call us.";
  } else {
    document.getElementById("result").innerHTML = "Thanks, " + name + "! Table for " + guests + " is okay.";
  }