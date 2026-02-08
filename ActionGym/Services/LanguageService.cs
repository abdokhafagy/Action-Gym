using Microsoft.JSInterop;
using System.Globalization;

namespace ActionGym.Services;

public class LanguageService
{
    private readonly IJSRuntime _jsRuntime;
    private string _currentLanguage = CultureInfo.CurrentUICulture.TwoLetterISOLanguageName;
    private string _currentDirection = CultureInfo.CurrentUICulture.TextInfo.IsRightToLeft ? "rtl" : "ltr";

    public event Action? LanguageChanged;

    public LanguageService(IJSRuntime jsRuntime)
    {
        _jsRuntime = jsRuntime;
    }

    public string CurrentLanguage => _currentLanguage;
    public string CurrentDirection => _currentDirection;

    public async Task InitializeAsync()
    {
        try
        {
            var result = await _jsRuntime.InvokeAsync<LanguageInfo>("languageManager.get");
            _currentLanguage = result.Lang ?? "en";
            _currentDirection = result.Dir ?? "ltr";
        }
        catch (Exception)
        {
            _currentLanguage = "en";
            _currentDirection = "ltr";
        }
    }

    public async Task<LanguageInfo> GetLanguageAsync()
    {
        try
        {
            var result = await _jsRuntime.InvokeAsync<LanguageInfo>("languageManager.get");
            _currentLanguage = result.Lang ?? "en";
            _currentDirection = result.Dir ?? "ltr";
            return result;
        }
        catch (Exception)
        {
            return new LanguageInfo { Lang = "en", Dir = "ltr" };
        }
    }

    public async Task SetLanguageAsync(string language, string direction)
    {
        try
        {
            await _jsRuntime.InvokeVoidAsync("languageManager.set", language, direction);
            _currentLanguage = language;
            _currentDirection = direction;
            
            // Set culture for .NET
            var culture = new CultureInfo(language);
            CultureInfo.DefaultThreadCurrentCulture = culture;
            CultureInfo.DefaultThreadCurrentUICulture = culture;
            
            LanguageChanged?.Invoke();
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error setting language: {ex.Message}");
        }
    }

    public async Task ToggleLanguageAsync()
    {
        var newLang = _currentLanguage == "en" ? "ar" : "en";
        var newDir = newLang == "ar" ? "rtl" : "ltr";
        await SetLanguageAsync(newLang, newDir);
    }

    public bool IsArabic() => _currentLanguage == "ar";
    public bool IsEnglish() => _currentLanguage == "en";
    public bool IsRTL() => _currentDirection == "rtl";
    public bool IsLTR() => _currentDirection == "ltr";

    public string GetLanguageDisplayName()
    {
        return _currentLanguage switch
        {
            "ar" => "العربية",
            "en" => "English",
            _ => "English"
        };
    }

    public string GetOtherLanguageDisplayName()
    {
        return _currentLanguage switch
        {
            "ar" => "English",
            "en" => "العربية",
            _ => "العربية"
        };
    }
}

public class LanguageInfo
{
    public string Lang { get; set; } = "en";
    public string Dir { get; set; } = "ltr";
}
