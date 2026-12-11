---
title: Literalist
summary: An online library built in C# following the MVC pattern.
tags: [C#, ASP.NET Core, MVC, SQL Server, Unit testing]
year: 2025
order: 3
---

Literalist is an online library I built for my individual project in my second semester at Fontys. It's an ASP.NET Core MVC web app with Razor views, on top of a C# solution split into layers: domain models, DTOs, business logic (BLL) and data access (DAL) on SQL Server.

## Features

- Accounts: register, log in and edit your profile.
- A catalogue of books that you can search by title or author and filter by genre.
- A personal library: add the books you've read and remove them again.
- Recommendations based on the genres of the books in your library.

## Testing

The business logic is covered by unit tests that run against mock versions of the data access layer, so they don't need a database.
