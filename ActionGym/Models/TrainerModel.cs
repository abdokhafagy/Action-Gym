namespace ActionGym.Models;

public class TrainerModel
{
    public string Name { get; set; } = string.Empty;
    public string NameAr { get; set; } = string.Empty;
    public string Specialty { get; set; } = string.Empty;
    public string SpecialtyAr { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
    public int YearsExperience { get; set; }
    public Dictionary<string, string> SocialLinks { get; set; } = new();
}
