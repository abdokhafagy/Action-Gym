namespace ActionGym.Models;

public enum TransformationCategory
{
    WeightLoss,
    MuscleGain,
    Strength
}

public class TransformationModel
{
    public string BeforeImageUrl { get; set; } = string.Empty;
    public string AfterImageUrl { get; set; } = string.Empty;
    public string ClientName { get; set; } = string.Empty;
    public TransformationCategory Category { get; set; }
}
