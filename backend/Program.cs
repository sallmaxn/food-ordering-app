// Kovai Kitchen API — ASP.NET Core minimal API sample (portfolio demo)
// In production this would use EF Core + SQL Server (see ../database/schema.sql),
// authentication/authorization for admin endpoints, and server-side price calculation.
using System.Collections.Concurrent;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(o => o.AddDefaultPolicy(p => p.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader()));
var app = builder.Build();
app.UseCors();

var menu = new ConcurrentDictionary<int, MenuItem>(new[]
{
    new MenuItem(1, "Masala Dosa", 90, "Breakfast", true, true),
    new MenuItem(2, "Chicken Dum Biryani", 249, "Biryani", false, true),
    new MenuItem(3, "Paneer Butter Masala", 219, "Main Course", true, true),
    new MenuItem(4, "Filter Coffee", 40, "Beverages", true, true),
}.ToDictionary(m => m.Id));

var orders = new ConcurrentDictionary<string, Order>();
var nextOrder = 1001;

app.MapGet("/api/menu", (string? category, bool? vegOnly) =>
    Results.Ok(menu.Values
        .Where(m => m.Available)
        .Where(m => category is null || m.Category == category)
        .Where(m => vegOnly != true || m.IsVeg)
        .OrderBy(m => m.Category).ThenBy(m => m.Name)));

app.MapPost("/api/menu", (MenuItemInput input) =>
{
    var item = new MenuItem(menu.Keys.DefaultIfEmpty(0).Max() + 1,
        input.Name, input.Price, input.Category, input.IsVeg, true);
    menu[item.Id] = item;
    return Results.Created($"/api/menu/{item.Id}", item);
});

app.MapPost("/api/orders", (OrderInput input) =>
{
    if (input.Items.Count == 0) return Results.BadRequest("Cart is empty.");
    var lines = new List<OrderLine>();
    foreach (var line in input.Items)
    {
        if (!menu.TryGetValue(line.MenuItemId, out var item) || !item.Available)
            return Results.BadRequest($"Item {line.MenuItemId} is unavailable.");
        lines.Add(new OrderLine(item.Id, item.Name, item.Price, line.Quantity));
    }
    // Server-side totals: never trust client-sent prices.
    var subtotal = lines.Sum(l => l.UnitPrice * l.Quantity);
    var gst = Math.Round(subtotal * 0.05m);
    var delivery = subtotal >= 499 ? 0 : 40;
    var order = new Order($"DEMO-{nextOrder++}", input.CustomerName, lines,
        subtotal, gst, delivery, subtotal + gst + delivery, "Placed", DateTime.UtcNow);
    orders[order.Id] = order;
    return Results.Created($"/api/orders/{order.Id}", order);
});

app.MapGet("/api/orders/{id}", (string id) =>
    orders.TryGetValue(id, out var order) ? Results.Ok(order) : Results.NotFound());

app.MapPatch("/api/orders/{id}/status", (string id, StatusInput input) =>
{
    string[] stages = ["Placed", "Preparing", "Out for delivery", "Delivered"];
    if (!stages.Contains(input.Status)) return Results.BadRequest("Invalid status.");
    if (!orders.TryGetValue(id, out var order)) return Results.NotFound();
    var updated = order with { Status = input.Status };
    orders[id] = updated;
    return Results.Ok(updated);
});

app.Run();

record MenuItem(int Id, string Name, decimal Price, string Category, bool IsVeg, bool Available);
record MenuItemInput(string Name, decimal Price, string Category, bool IsVeg);
record OrderItemInput(int MenuItemId, int Quantity);
record OrderInput(string CustomerName, string Phone, string Address, List<OrderItemInput> Items);
record OrderLine(int MenuItemId, string Name, decimal UnitPrice, int Quantity);
record Order(string Id, string CustomerName, List<OrderLine> Items, decimal Subtotal,
    decimal Gst, decimal DeliveryFee, decimal Total, string Status, DateTime CreatedAtUtc);
record StatusInput(string Status);
