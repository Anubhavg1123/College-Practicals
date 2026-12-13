# College Practicals

Centralized repository containing academic lab practicals and coursework consolidated by subject. Standalone mini-projects and production applications remain in their own dedicated repositories.

## Table of Contents

- [Repository Structure](#repository-structure)
- [Subjects & Practicals](#subjects--practicals)
  - [.NET Technologies (`.NET`)](#net-technologies-net)
  - [Advanced Web Technology (`AWT`)](#advanced-web-technology-awt)
  - [Web Development with PHP (`PHP`)](#web-development-with-php-php)
  - [Web Technology (`WT`)](#web-technology-wt)
- [How to Access & Run](#how-to-access--run)
- [Related Standalone Projects](#related-standalone-projects)

---

## Repository Structure

```text
College-Practicals/
├── .NET/                  # 01CE1523 - .NET Technologies (9 practicals)
│   ├── Practical-01/      # C# Console App (OOP: Student Admission Management)
│   ├── Practical-04/      # ASP.NET Web Forms (Event Registration & Validation)
│   ├── Practical-05/      # ASP.NET Web Forms (Academic Calendar & Leave Management)
│   ├── Practical-06/      # ASP.NET Core 8 MVC (Product Catalog Application)
│   ├── Practical-07/      # ASP.NET Core MVC (Feedback Management - Lab PDF)
│   ├── Practical-08/      # ASP.NET Core MVC + ADO.NET (Inventory CRUD - Lab PDF)
│   ├── Practical-09/      # ASP.NET Web Forms + Crystal Reports (Placement Dashboard - Lab PDF)
│   ├── Practical-10/      # ASP.NET Core Web API + Middleware (Student REST API - Lab PDF)
│   └── Practical-11/      # ASP.NET Core MVC + ADO.NET + REST API (Smart Campus Portal - Lab PDF)
├── AWT/                   # Advanced Web Technology (1 practical)
│   └── Practical-01/      # React + React Router SPA (Online Course Portal)
├── PHP/                   # 01CE0528 - Web Development with PHP (1 practical)
│   └── Practical-06/      # MySQL + PHP Online Laptop Shop Home & Auth (Lab PDF)
└── WT/                    # Web Technology (1 practical)
    └── Practical-12/      # Static HTML5 & CSS3 Department Page (Pra4)
```

---

## Subjects & Practicals

### .NET Technologies (`.NET`)

Course: **01CE1523 — .NET Technologies** | Subject guide: [.NET/README.md](.NET/README.md)

| Practical | Title / Topic | Stack / Format | Location |
| :--- | :--- | :--- | :--- |
| Practical 01 | Student Admission Management (OOP Concepts) | C# / .NET 10 Console App | [`.NET/Practical-01`](.NET/Practical-01) |
| Practical 04 | Online Event Registration Portal (Controls & Validation) | ASP.NET Web Forms (.NET Framework 4.7.2) | [`.NET/Practical-04`](.NET/Practical-04) |
| Practical 05 | Academic Calendar & Leave Management (Session & Cookies) | ASP.NET Web Forms (.NET Framework 4.8) | [`.NET/Practical-05`](.NET/Practical-05) |
| Practical 06 | Product Catalog Application | ASP.NET Core 8 MVC | [`.NET/Practical-06`](.NET/Practical-06) |
| Practical 07 | Feedback Management Module (Layout, Partial Views, Validation) | Lab PDF (Code & Screenshots) | [`.NET/Practical-07`](.NET/Practical-07/92400120380_DotNet_Practical_7_Feedback_Management.pdf) |
| Practical 08 | Inventory Management Module (ADO.NET CRUD) | Lab PDF (SQL, Code & Screenshots) | [`.NET/Practical-08`](.NET/Practical-08/92400120380_DotNet_Practical_8_Inventory_ADONET_CRUD.pdf) |
| Practical 09 | Placement Dashboard (Data Controls & Crystal Reports) | Lab PDF (SQL, Code & Screenshots) | [`.NET/Practical-09`](.NET/Practical-09/92400120380_DotNet_Practical_9_Placement_Dashboard_Crystal_Reports.pdf) |
| Practical 10 | Student Management REST API (Middleware & Swagger) | Lab PDF (Code & Screenshots) | [`.NET/Practical-10`](.NET/Practical-10/92400120380_DotNet_Practical_10_Student_REST_API.pdf) |
| Practical 11 | Smart Campus Service Portal (MVC + ADO.NET + REST API) | Lab PDF (SQL, Code & Screenshots) | [`.NET/Practical-11`](.NET/Practical-11/92400120380_DotNet_Practical_11_Smart_Campus_Service_Portal.pdf) |

> **Note:** Separate legacy repositories `Practical2` and `Practical3` contained only Visual Studio `.gitignore` and `.gitattributes` template files with no committed source code, so placeholder code folders were omitted.

---

### Advanced Web Technology (`AWT`)

Subject guide: [AWT/README.md](AWT/README.md)

| Practical | Title / Topic | Stack / Format | Location |
| :--- | :--- | :--- | :--- |
| Practical 01 | Online Course Portal (Filtering, Sorting, Routing, Context API) | React 19 + React Router 7 | [`AWT/Practical-01`](AWT/Practical-01) |

---

### Web Development with PHP (`PHP`)

Course: **01CE0528 — Web Development with PHP** | Subject guide: [PHP/README.md](PHP/README.md)

| Practical | Title / Topic | Stack / Format | Location |
| :--- | :--- | :--- | :--- |
| Practical 06 | Online Laptop Shopping Web Application (MySQL + PHP Lab 6) | Lab PDF (Code & Screenshots) | [`PHP/Practical-06`](PHP/Practical-06/92400120380_Anubhav_PHP_6.pdf) |

---

### Web Technology (`WT`)

Subject guide: [WT/README.md](WT/README.md)

| Practical | Title / Topic | Stack / Format | Location |
| :--- | :--- | :--- | :--- |
| Practical 12 | Marwadi University CSE Department Information Page (`Pra4`) | HTML5 + CSS3 | [`WT/Practical-12`](WT/Practical-12/Pra4) |

---

## How to Access & Run

### 1. Clone the Repository
```bash
git clone https://github.com/Anubhavg1123/College-Practicals.git
cd College-Practicals
```

### 2. Running .NET Practicals
- **Console App (`Practical-01`):**
  ```bash
  cd .NET/Practical-01/Practical1
  dotnet run
  ```
  *(Requires .NET 10 SDK as specified in `Practical1.csproj`, or adjust `<TargetFramework>` locally if running on .NET 8.)*
- **ASP.NET Core MVC (`Practical-06`):**
  ```bash
  cd .NET/Practical-06
  dotnet restore
  dotnet build
  dotnet run
  ```
  *(Requires .NET 8 SDK.)*
- **ASP.NET Web Forms (`Practical-04`, `Practical-05`):**
  - Open `.NET/Practical-04/WebApplication1/WebApplication1.slnx` (or `WebApplication1.csproj`) in Visual Studio on Windows with .NET Framework 4.7.2/4.8 Web Development workload and IIS Express.
  - For `Practical-05`, open `.NET/Practical-05` as an ASP.NET Web Site in Visual Studio (`.NET Framework 4.8`) or open `.NET/Practical-05/preview.html` directly in a browser for an offline UI preview.
- **Lab PDFs (`Practical-07` – `Practical-11`):**
  - Open the `.pdf` documents directly inside each folder for complete SQL schemas, source listings, and output screenshots.

### 3. Running Web Practicals
- **WT (`WT/Practical-12/Pra4`):** Open `index.html` directly in any browser.
- **AWT (`AWT/Practical-01`):** Refer to [AWT/README.md](AWT/README.md) for package dependencies and original Create React App layout notes.
- **PHP (`PHP/Practical-06`):** Open the lab PDF directly for source code and XAMPP output screenshots.

---

## Related Standalone Projects

Full academic mini-projects and real-world applications are maintained in their own separate repositories:

- **[Apex-Attendance-DotNet](https://github.com/Anubhavg1123/Apex-Attendance-DotNet)** — ASP.NET Core .NET 8 Biometric Employee Attendance Management System
- **[BusinessConeect](https://github.com/Anubhavg1123/BusinessConeect)** — Laravel 12 Full-Stack Business Directory & Networking Platform
- **[school-management-system](https://github.com/Anubhavg1123/school-management-system)** — Full-Stack School Academy Management System
- **[ESHOP](https://github.com/Anubhavg1123/ESHOP)** — ShopHub Full-Stack E-Commerce & Service Management System
- **[AWT-Project](https://github.com/Anubhavg1123/AWT-Project)** — Node.js + Express + SQLite Business Management System
