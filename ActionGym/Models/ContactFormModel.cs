using System.ComponentModel.DataAnnotations;

namespace ActionGym.Models;

public class ContactFormModel
{
    [Required(ErrorMessage = "Name is required")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Email is required")]
    [EmailAddress(ErrorMessage = "Invalid email address")]
    public string Email { get; set; } = string.Empty;

    [Phone(ErrorMessage = "Invalid phone number")]
    public string? Phone { get; set; }

    [Required(ErrorMessage = "Please select a fitness goal")]
    public string FitnessGoal { get; set; } = string.Empty;
}
