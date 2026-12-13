using System.ComponentModel.DataAnnotations;

namespace ProductCatalogMVC.Models;

public class Product
{
    public int Id { get; set; }

    [Required]
    [StringLength(80)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [StringLength(500)]
    public string Description { get; set; } = string.Empty;

    [Range(typeof(decimal), "0.01", "1000000", ErrorMessage = "Price must be greater than 0.")]
    public decimal Price { get; set; }

    [Required]
    [StringLength(50)]
    public string Category { get; set; } = string.Empty;

    [Url]
    [StringLength(300)]
    public string? ImageUrl { get; set; }
}