namespace ActionGym.Models;

public class TestimonialModel
{
    public string ClientName { get; set; } = string.Empty;
    public string ClientNameAr { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
    public string Feedback { get; set; } = string.Empty;
    public string FeedbackAr { get; set; } = string.Empty;
    public int Rating { get; set; } = 5; // 1-5
    public int SubscriptionMonths { get; set; }
}
