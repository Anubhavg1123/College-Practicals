using Microsoft.AspNetCore.Mvc;
using ProductCatalogMVC.Models;

namespace ProductCatalogMVC.Controllers;

public class ProductController : Controller
{
    private static readonly List<Product> Products =
    [
        new Product { Id = 1, Name = "Laptop", Description = "A reliable laptop for study and everyday work.", Price = 64999, Category = "Computers", ImageUrl = "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80" },
        new Product { Id = 2, Name = "Smartphone", Description = "A modern smartphone with a bright display and capable camera.", Price = 24999, Category = "Mobiles", ImageUrl = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80" },
        new Product { Id = 3, Name = "Headphones", Description = "Comfortable over-ear headphones for music and calls.", Price = 3999, Category = "Audio", ImageUrl = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80" },
        new Product { Id = 4, Name = "Keyboard", Description = "A compact wired keyboard for a tidy desk setup.", Price = 1499, Category = "Accessories" },
        new Product { Id = 5, Name = "Mouse", Description = "An ergonomic wireless mouse for everyday use.", Price = 899, Category = "Accessories" },
        new Product { Id = 6, Name = "Smart Watch", Description = "A lightweight watch that tracks activity and notifications.", Price = 5499, Category = "Wearables" }
    ];

    public IActionResult Index()
    {
        return View(Products);
    }

    public IActionResult Details(int id)
    {
        var product = Products.FirstOrDefault(item => item.Id == id);
        return product is null ? NotFound() : View(product);
    }

    [HttpGet]
    public IActionResult Create()
    {
        return View();
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Create(Product product)
    {
        if (!ModelState.IsValid)
        {
            return View(product);
        }

        product.Id = Products.Count == 0 ? 1 : Products.Max(item => item.Id) + 1;
        Products.Add(product);
        return RedirectToAction(nameof(Index));
    }

    [HttpGet]
    public IActionResult Edit(int id)
    {
        var product = Products.FirstOrDefault(item => item.Id == id);
        return product is null ? NotFound() : View(product);
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Edit(int id, Product product)
    {
        var existingProduct = Products.FirstOrDefault(item => item.Id == id);
        if (existingProduct is null)
        {
            return NotFound();
        }

        if (!ModelState.IsValid)
        {
            product.Id = id;
            return View(product);
        }

        existingProduct.Name = product.Name;
        existingProduct.Description = product.Description;
        existingProduct.Price = product.Price;
        existingProduct.Category = product.Category;
        existingProduct.ImageUrl = product.ImageUrl;

        return RedirectToAction(nameof(Index));
    }

    [HttpGet]
    public IActionResult Delete(int id)
    {
        var product = Products.FirstOrDefault(item => item.Id == id);
        return product is null ? NotFound() : View(product);
    }

    [HttpPost, ActionName("Delete")]
    [ValidateAntiForgeryToken]
    public IActionResult DeleteConfirmed(int id)
    {
        var product = Products.FirstOrDefault(item => item.Id == id);
        if (product is null)
        {
            return NotFound();
        }

        Products.Remove(product);
        return RedirectToAction(nameof(Index));
    }
}