import config from "../conf/index.js";

//Implementation of fetch call to fetch all reservations
async function fetchReservations() {
  try {
    const res = await fetch(`${config.backendEndpoint}/reservations/`);
    const data = await res.json();
    return data;
  } catch (err) {
    return null;
  }
}

//Function to add reservations to the table. Also; in case of no reservations, display the no-reservation-banner, else hide it.
function addReservationToTable(reservations) {
  const banner = document.getElementById("no-reservation-banner");
  const tableParent = document.getElementById("reservation-table-parent");
  const table = document.getElementById("reservation-table");

  if (reservations && reservations.length > 0) {
    banner.style.display = "none";
    tableParent.style.display = "block";
  } else {
    banner.style.display = "block";
    tableParent.style.display = "none";
    return;
  }

  table.innerHTML = "";

  reservations.forEach((reservation) => {
    // D/MM/YYYY, e.g. 4/11/2020
    const bookingDate = new Date(reservation.date).toLocaleDateString("en-IN");

    // e.g. 4 November 2020, 9:32:31 pm
    const bookingTime = new Date(reservation.time)
      .toLocaleString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
      })
      .replace(" at ", ", ");

    const row = document.createElement("tr");
    row.innerHTML = `
      <td><b>${reservation.id}</b></td>
      <td>${reservation.name}</td>
      <td>${reservation.adventureName}</td>
      <td>${reservation.person}</td>
      <td>${bookingDate}</td>
      <td>${reservation.price}</td>
      <td>${bookingTime}</td>
      <td>
        <div class="reservation-visit-button" id="${reservation.id}">
          <a href="../detail/?adventure=${reservation.adventure}">Visit Adventure</a>
        </div>
      </td>
    `;
    table.appendChild(row);
  });
}

export { fetchReservations, addReservationToTable };