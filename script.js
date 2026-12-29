const PRICE_PER_TICKET = 200;
const MAX_SEATS = 10;
const SHOWTIMES = Object.fromEntries(getMovies().map(m => [m.title, m.times]));

const $ = id => document.getElementById(id);
let selectedSeats = [];

// One list of booked seats for each movie + date + time
function showKey() {
    return "booked|" + $("movie").value + "|" + $("date").value + "|" + $("time").value;
}

function getBooked() {
    const demo = ["A3", "B2", "C5", "D1"];
    try {
        return JSON.parse(localStorage.getItem(showKey())) || demo;
    } catch (e) {
        return demo;
    }
}

function fillTimes() {
    $("time").innerHTML = "";
    for (const t of SHOWTIMES[$("movie").value]) {
        $("time").add(new Option(t, t));
    }
}

function drawSeats() {
    const booked = getBooked();
    selectedSeats = [];
    $("seatContainer").innerHTML = "";

    for (const row of ["A", "B", "C", "D"]) {
        for (let i = 1; i <= 6; i++) {
            const name = row + i;
            const seat = document.createElement("button");
            seat.type = "button";
            seat.className = "seat";
            seat.innerText = name;

            if (booked.includes(name)) {
                seat.classList.add("booked");
                seat.disabled = true;
            } else {
                seat.addEventListener("click", () => toggleSeat(seat, name));
            }
            $("seatContainer").appendChild(seat);
        }
    }
    updateBooking();
}

function toggleSeat(seat, name) {
    if (selectedSeats.includes(name)) {
        selectedSeats = selectedSeats.filter(s => s !== name);
    } else if (selectedSeats.length < MAX_SEATS) {
        selectedSeats.push(name);
    } else {
        alert("You can book up to " + MAX_SEATS + " seats.");
        return;
    }
    seat.classList.toggle("selected");
    updateBooking();
}

// Also hides the old ticket when anything changes
function updateBooking() {
    $("tickets").value = selectedSeats.length;
    $("selectedSeats").innerText = "Selected Seats: " + (selectedSeats.join(", ") || "None");
    $("total").innerText = "Total: ₹" + selectedSeats.length * PRICE_PER_TICKET;
    $("message").innerText = "";
    $("ticketDetails").style.display = "none";
}

function confirmBooking() {
    const name = $("customerName").value.trim();
    const phone = $("customerPhone").value.trim();
    const date = $("date").value;

    if (!name) return alert("Please enter your name!");
    if (!/^[6-9][0-9]{9}$/.test(phone)) return alert("Please enter a valid 10-digit mobile number!");
    if (!date || date < $("date").min) return alert("Please select today or a future date!");
    const [, h, m, half] = $("time").value.match(/(\d+):(\d+) (AM|PM)/);
    const start = new Date(date + "T00:00");
    start.setHours((h % 12) + (half === "PM" ? 12 : 0), Number(m));
    if (start <= new Date()) return alert("This show has already started. Please choose a later show.");
    if (selectedSeats.length === 0) return alert("Please select your seats!");

    const seats = selectedSeats.join(", ");
    const total = selectedSeats.length * PRICE_PER_TICKET;

    try {
        localStorage.setItem(showKey(), JSON.stringify(getBooked().concat(selectedSeats)));
    } catch (e) {
        console.warn("Booking could not be saved", e);
    }

    try {
        const record = { name, movie: $("movie").value, date, time: $("time").value, seats };
        localStorage.setItem("bookings", JSON.stringify([...load("bookings", []), record]));
    } catch (e) {
        console.warn("Booking record could not be saved", e);
    }

    drawSeats(); // the new seats now show as booked

    const details = {
        ticketBookingId: "Booking ID: MC-" + Date.now(),
        ticketCustomer: "Customer: " + name,
        ticketPhone: "Mobile: " + phone,
        ticketMovie: "Movie: " + $("movie").value,
        ticketDate: "Date: " + date,
        ticketTime: "Showtime: " + $("time").value,
        ticketSeats: "Seats: " + seats,
        ticketPrice: "Total: ₹" + total
    };
    for (const id in details) $(id).innerText = details[id];

    $("message").innerText = "🎉 Booking Confirmed!";
    $("ticketDetails").style.display = "block";
}

function printTicket() {
    if ($("ticketDetails").style.display === "none") {
        return alert("Please confirm your booking first!");
    }
    window.print();
}

// Page setup
$("movie").innerHTML = "";
for (const title in SHOWTIMES) $("movie").add(new Option(title, title));
const params = new URLSearchParams(location.search);
if (SHOWTIMES[params.get("movie")]) $("movie").value = params.get("movie");
fillTimes();
if (SHOWTIMES[$("movie").value].includes(params.get("time"))) $("time").value = params.get("time");

const now = new Date();
const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$("date").min = today;
$("date").value = today;

$("movie").addEventListener("change", () => { fillTimes(); drawSeats(); });
$("date").addEventListener("change", drawSeats);
$("time").addEventListener("change", drawSeats);
drawSeats();
