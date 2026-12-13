# Product Catalog Application

## Objective
This practical demonstrates a product catalog built with the ASP.NET Core MVC architecture.

## Technologies Used
- ASP.NET Core MVC
- C#
- Razor Views
- HTML and CSS
- Bootstrap is not required; the project uses a small local stylesheet.

## MVC Components
- **Model:** `Product.cs` stores and validates product information.
- **Controller:** `ProductController` handles product requests and maintains the sample list in memory.
- **View:** Razor views display products and provide forms for catalog actions.
- **Routing:** The conventional MVC route maps URLs to controller actions.

## Features
- View the sample product list and product details
- Add, edit, and delete products
- Validate submitted product information
- Handle unknown product IDs with a not-found response
- Navigate between Home and Products

## How to Run
Install the .NET 8 SDK, then run these commands from the project folder:

```text
dotnet restore
dotnet build
dotnet run
```

Open the localhost URL printed by ASP.NET Core. Products are stored in memory and reset when the application restarts.