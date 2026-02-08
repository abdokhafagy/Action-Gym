using Microsoft.AspNetCore.Components.Web;
using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using Microsoft.JSInterop;
using System.Globalization;
using ActionGym;
using ActionGym.Services;

var builder = WebAssemblyHostBuilder.CreateDefault(args);
builder.RootComponents.Add<App>("#app");
builder.RootComponents.Add<HeadOutlet>("head::after");

// Add services
builder.Services.AddScoped(sp => new HttpClient { BaseAddress = new Uri(builder.HostEnvironment.BaseAddress) });

// Add localization
builder.Services.AddLocalization();

// Register custom services
builder.Services.AddScoped<ThemeService>();
builder.Services.AddScoped<LanguageService>();

var host = builder.Build();

// Set culture from stored language preference before app renders
try
{
    var jsRuntime = host.Services.GetRequiredService<IJSRuntime>();
    var storedLang = await jsRuntime.InvokeAsync<string>("languageManager.getLang");
    if (!string.IsNullOrEmpty(storedLang))
    {
        var culture = new CultureInfo(storedLang);
        CultureInfo.DefaultThreadCurrentCulture = culture;
        CultureInfo.DefaultThreadCurrentUICulture = culture;
    }
}
catch (Exception ex)
{
    Console.WriteLine($"Error setting initial culture: {ex.Message}");
}

await host.RunAsync();
