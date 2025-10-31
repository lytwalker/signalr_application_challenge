# SignalR Application Challenge Solution

This project is a solution to the "Create a SignalR application" challenge in Module 6 of the LinkedIn Learning course: [Learning ASP.NET Core: MVC, Razor Pages, Web APIs & Other Foundations](https://www.linkedin.com/learning/learning-asp-dot-net-core-mvc-razor-pages-web-apis-other-foundations/challenge-create-a-signalr-application?autoplay=true&resume=false).

## Project Overview

This application demonstrates a simple real-time notification system using ASP.NET Core and SignalR. The project consists of a "Sales" page where a user can input a sales amount. If the amount is greater than $1000, a notification is broadcast to all connected clients in real-time.

## How It Works

### Server-Side (Backend)

*   **`Program.cs`**: This is the application's entry point. It configures the web application, adds Razor Pages services, and crucially, registers the SignalR service and maps the SignalR hub.
    *   `builder.Services.AddSignalR();` registers the necessary SignalR services.
    *   `app.MapHub<SalesHub>("/salesHub");` maps the `SalesHub` class to the `/salesHub` endpoint, which clients will connect to.

*   **`SalesHub.cs`**: This is the SignalR hub that manages client connections and communication.
    *   It contains a single method, `PostNewSale(int amount)`.
    *   When a client calls this method, it checks if the `amount` is greater than 1000.
    *   If it is, it uses `Clients.All.SendAsync("ReceiveSaleUpdate", message)` to send a notification message to every connected client.

### Client-Side (Frontend)

*   **`Pages/Sales.cshtml`**: This Razor Page contains the UI for the sales entry. It has an input field for the sales amount, a button to send the data, and an unordered list (`<ul>`) with the ID `notifications` where the real-time messages will be displayed.

*   **`wwwroot/js/site.js`**: This JavaScript file handles the client-side SignalR logic.
    *   It creates and builds a connection to the `/salesHub` endpoint: `new signalR.HubConnectionBuilder().withUrl("/salesHub").build()`.
    *   It defines a handler for the `ReceiveSaleUpdate` message from the server. When a message is received, it creates a new list item (`<li>`) and appends it to the `notifications` list.
    *   It starts the SignalR connection.
    *   It adds a click event listener to the "Send Amount" button. When clicked, it reads the value from the `salesAmount` input and invokes the `PostNewSale` method on the server-side hub.

## Launch Configuration (`launchSettings.json`)

To allow access to the application from other devices on my local network (like my on-prem local laptop server), the `applicationUrl` in `Properties/launchSettings.json` was modified.

Instead of the default `localhost`, it is set to `0.0.0.0`.

```json
"http": {
  "commandName": "Project",
  "dotnetRunMessages": true,
  "launchBrowser": true,
  "applicationUrl": "http://0.0.0.0:5154",
  "environmentVariables": {
    "ASPNETCORE_ENVIRONMENT": "Development"
  }
}
```

Using `0.0.0.0` binds the application to all available network interfaces on the host machine. This makes it accessible via the machine's local IP address (e.g., `http://192.168.1.100:5154`) or its custom network device name, not just from `localhost`.

## How to Run This Project

If you come back to this project in 10 years, here is how to get it up and running again:

### Prerequisites

1.  Ensure you have the [.NET SDK](https://dotnet.microsoft.com/download) installed (this project uses .NET 8).
2.  A web browser.

### Running the Application

1.  Open a terminal or command prompt in the root directory of the project.
2.  Run the following command:
    ```bash
    dotnet watch
    ```
    The `dotnet watch` command will build and run the application. It also enables hot reload, so any changes you make to the code will be automatically reflected in the running application without needing to restart it.
3.  Your default web browser should open automatically to the application's URL (e.g., `http://0.0.0.0:5154`).
4.  Navigate to the `/Sales` page to test the SignalR functionality.
