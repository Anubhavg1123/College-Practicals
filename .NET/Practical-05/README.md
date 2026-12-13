# Practical 5: Academic Calendar & Leave Management System

A simple, beginner-friendly **ASP.NET Web Forms** practical application built with **C#** demonstrating the usage of **Rich Controls**, **Session**, and **Cookies**.

---

## 📌 Features

1. **Authentication (Login.aspx):**
   - Hardcoded credentials (`admin` / `1234`).
   - Stores authenticated user state in `Session["username"]`.
   - Remembers username across browser visits using `HttpCookie` ("Remember Me").

2. **Academic Calendar (Default.aspx):**
   - Demonstrates ASP.NET `<asp:Calendar>` Rich Control.
   - Interactive date selection using `OnSelectionChanged`.
   - Dynamic scheduling of academic events stored in an in-memory `DataTable` within `Session`.
   - Event display using `<asp:GridView>`.

3. **Leave Management (Leave.aspx):**
   - Student Leave Application Form.
   - Dropdown selection for Leave Types (Sick Leave, Casual Leave, Emergency Leave).
   - Dual `<asp:Calendar>` Rich Controls for selecting **From Date** and **To Date**.
   - Input validation using `<asp:RequiredFieldValidator>`.
   - Stores submitted leave details in `Session` and presents a confirmation summary card.

4. **Session Termination (Logout):**
   - Clears and abandons active session (`Session.Clear()` & `Session.Abandon()`).

---

## 📂 Project Structure

```text
├── Web.config           # App configuration and validation settings
├── Login.aspx           # Login UI with validation and Remember Me
├── Login.aspx.cs        # Login logic (Session & Cookie management)
├── Default.aspx         # Academic Calendar UI (Calendar Rich Control & GridView)
├── Default.aspx.cs      # Calendar logic (Date selection & Event management)
├── Leave.aspx           # Leave application UI (Dual Calendars & DropDownList)
├── Leave.aspx.cs        # Leave application logic (Session storage & validation)
└── preview.html         # Standalone offline browser preview
```

---

## 🔑 Login Credentials
- **Username:** `admin`
- **Password:** `1234`

---

## 🛠️ How to Run in Visual Studio

1. Open **Visual Studio**.
2. Go to **File** → **Open** → **Web Site...** (or **New Project** → **ASP.NET Web Forms Application**).
3. Select this project folder.
4. Right-click `Login.aspx` in Solution Explorer and select **Set as Start Page**.
5. Press **F5** or click the **Play** button to run via IIS Express.
