using Microsoft.AspNetCore.SignalR;

public class SalesHub : Hub
{
    // You can add methods here to handle client-server communication
    public async Task PostNewSale(int amount)
    {
        if (amount > 1000)
        {
            var message = $"New high-value sale recorded: ${amount}";
            await Clients.All.SendAsync("ReceiveSaleUpdate", message);
        }
        else
        {
            Console.WriteLine($"Sale of ${amount} recorded, no notification sent.");
        }
    }
}