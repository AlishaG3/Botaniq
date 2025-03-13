document.querySelector(".reserve-button").addEventListener("click", function(event) {
    event.preventDefault();
    document.getElementById("reservation-popup").style.display = "flex";
});

function closePopup() {
    document.getElementById("reservation-popup").style.display = "none";
}