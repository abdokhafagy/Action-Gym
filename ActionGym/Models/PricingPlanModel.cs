namespace ActionGym.Models;

public class PricingPlanModel
{
    public string Name { get; set; } = string.Empty;
    public string NameAr { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public string Period { get; set; } = "month";
    public string PeriodAr { get; set; } = "شهر";
    public List<string> Features { get; set; } = new();
    public List<string> FeaturesAr { get; set; } = new();
    public bool IsPopular { get; set; }
    public string CtaText { get; set; } = string.Empty;
    public string CtaTextAr { get; set; } = string.Empty;
}
