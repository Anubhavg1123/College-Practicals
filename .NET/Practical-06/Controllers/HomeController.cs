using Microsoft.AspNetCore.Mvc;
using ProductCatalogMVC.Models;
using System.Diagnostics;

namespace ProductCatalogMVC.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }

    public IActionResult Error()
    {
        return View(new ErrorViewModel
        {
            RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier
        });
    }
}