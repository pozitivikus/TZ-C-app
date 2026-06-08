using System.ComponentModel.DataAnnotations;

namespace DeliveryApi.Dtos;

public class CreateOrderDto
{
    [Required, MinLength(1)]
    public string SenderCity { get; set; } = string.Empty;

    [Required, MinLength(1)]
    public string SenderAddress { get; set; } = string.Empty;

    [Required, MinLength(1)]
    public string RecipientCity { get; set; } = string.Empty;

    [Required, MinLength(1)]
    public string RecipientAddress { get; set; } = string.Empty;

    [Range(0.01, double.MaxValue)]
    public decimal Weight { get; set; }

    public DateOnly PickupDate { get; set; }
}
