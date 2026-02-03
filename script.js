let p = 0;
let totaltickets = localStorage.getItem("totalTickets");
if (totaltickets === null || totaltickets == 0) {
  totaltickets = prompt("Enter total available tickets:");
  localStorage.setItem("totalTickets", totaltickets);
} else {
  totaltickets = totaltickets;
}

totaltickets = localStorage.getItem("totalTickets");
document.getElementById("total").innerText =
  "Total Ticket Available : " + totaltickets;

function ticketAvailable() {
  document.getElementById("total").innerText =
    "Total Ticket Available : " + totaltickets;
  localStorage.setItem("totalTickets", totaltickets);
  ticketLeft();
  document.getElementById("total").innerText =
    "Total Ticket Available : " + left;
}

function increase() {
  if (p < totaltickets) {
    p = p + 1;
  } else if (p >= totaltickets) {
    alert("No more tickets available");
  }
  document.getElementById("count").innerText = p;
  // ticketAvailable();
}
function decrease() {
  if (p > 0) {
    p = p - 1;
  } else if (p > totaltickets) {
    alert("No more tickets available");
  } else {
    alert("Ticket count cannot be negative");
  }
  document.getElementById("count").innerText = p;
  // ticketAvailable();
}
function reset() {
  p = 0;
  totaltickets = 0;
  totalSoldTickets = 0;
  document.getElementById("count").innerText = p;
  localStorage.setItem("totalTickets", totaltickets);
  localStorage.setItem("totalSoldTickets", totalSoldTickets);
  document.getElementById("total").innerText = "Total Ticket Available : " + totaltickets;
  document.getElementById("sold").innerText = "Total Tickets Sold : ";
  document.getElementById("prevp").innerText = "History : ";
}

let totalSoldTickets
totalSoldTickets = localStorage.getItem("totalSoldTickets");


function load() {
  let prevCount = p;
  prevCount = prevCount + "+";
  document.getElementById("prevp").innerText += prevCount;
  if (p >= 0) {
    totaltickets = totaltickets - p;
    p = 0;
    document.getElementById("count").innerText = p;
    localStorage.setItem("totalTickets", totaltickets);
    document.getElementById("total").innerText =
      "Total Ticket Available : " + totaltickets;
    document.getElementById("count").innerText = 0;
  }
  totalSoldTickets = parseInt(totalSoldTickets) + parseInt(prevCount);
  localStorage.setItem("totalSoldTickets", totalSoldTickets);
}

function ticketLeft() {
  let left = totaltickets - p;
  document.getElementById("total").innerText =
    "Total Ticket Available : " + left;
}

function totalSold(){
    document.getElementById("sold").innerText =
    "Total Tickets Sold : " + totalSoldTickets;
}