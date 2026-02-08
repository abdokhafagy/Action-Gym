using Microsoft.JSInterop;

namespace ActionGym.Services;

public class ThemeService
{
    private readonly IJSRuntime _jsRuntime;
    private string _currentTheme = "light";

    public event Action? ThemeChanged;

    public ThemeService(IJSRuntime jsRuntime)
    {
        _jsRuntime = jsRuntime;
    }

    public string CurrentTheme => _currentTheme;

    public async Task InitializeAsync()
    {
        try
        {
            _currentTheme = await _jsRuntime.InvokeAsync<string>("themeManager.get");
        }
        catch (Exception)
        {
            // Fallback to light theme if JS interop fails
            _currentTheme = "light";
        }
    }

    public async Task<string> GetThemeAsync()
    {
        try
        {
            _currentTheme = await _jsRuntime.InvokeAsync<string>("themeManager.get");
            return _currentTheme;
        }
        catch (Exception)
        {
            return _currentTheme;
        }
    }

    public async Task<string> SetThemeAsync(string theme)
    {
        try
        {
            _currentTheme = await _jsRuntime.InvokeAsync<string>("themeManager.set", theme);
            ThemeChanged?.Invoke();
            return _currentTheme;
        }
        catch (Exception)
        {
            return _currentTheme;
        }
    }

    public async Task<string> ToggleThemeAsync()
    {
        try
        {
            _currentTheme = await _jsRuntime.InvokeAsync<string>("themeManager.toggle");
            ThemeChanged?.Invoke();
            return _currentTheme;
        }
        catch (Exception)
        {
            // Fallback: toggle manually
            _currentTheme = _currentTheme == "dark" ? "light" : "dark";
            await SetThemeAsync(_currentTheme);
            return _currentTheme;
        }
    }

    public async Task<string> GetStoredThemeAsync()
    {
        try
        {
            var stored = await _jsRuntime.InvokeAsync<string>("themeManager.getStored");
            return stored ?? "light";
        }
        catch (Exception)
        {
            return "light";
        }
    }

    public async Task<string> GetPreferredThemeAsync()
    {
        try
        {
            return await _jsRuntime.InvokeAsync<string>("themeManager.getPreferred");
        }
        catch (Exception)
        {
            return "light";
        }
    }

    public bool IsDarkTheme() => _currentTheme == "dark";
    public bool IsLightTheme() => _currentTheme == "light";
}
