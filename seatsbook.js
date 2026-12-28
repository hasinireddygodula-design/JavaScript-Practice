let age = 23;
let totalSeats = 100;
let bookedSeats = 60;
if (age > 18) {
    console.log("Age eligible");
    if (bookedSeats < totalSeats) {
        console.log("Seat available");
        console.log("Ticket booked successfully!");
    }
    else {
        console.log("No seats available");
    }
}
else {
    console.log("Not eligible to book ticket");
}