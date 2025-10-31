// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
var connection = new signalR.HubConnectionBuilder().withUrl("/salesHub").build();

connection.on("ReceiveSaleUpdate", function (message) {
    let noticationPoint = document.createElement("li");
    noticationPoint.textContent = message;
    document.getElementById("notifications").appendChild(noticationPoint);
});

connection
    .start()
    .then(function () {
        console.log("SignalR connection started.");
    })
    .catch(function (err) {
        return console.error("SignalR connection error: " + err);
    });

document.getElementById("sendSales").addEventListener("click", (event) => {
    let message = document.getElementById("salesAmount")?.value;
    connection.invoke("PostNewSale", parseInt(message)).catch(function (err) {
        return console.error(err.toString());
    });
    event.preventDefault();
});
