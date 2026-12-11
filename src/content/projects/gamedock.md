---
title: GameDock
summary: A full-stack hosting platform for self-made games, with user accounts, forum posts and a multiplayer shooter.
tags: [C#, .NET, Nuxt, PostgreSQL, Layered architecture, Unit testing, CI/CD]
year: 2026
featured: true
order: 1
link: https://gamedoc.tech
repos:
  - label: Frontend
    url: https://github.com/JipMorien/GameDock-Frontend
  - label: Backend
    url: https://github.com/JipMorien/GameDock-Backend1
---

GameDock is a platform where developers can host and share their own games. Players create an account, play games straight from the platform in the browser and talk about them in the forum.

## Backend

The backend is an ASP.NET Core API on .NET 9, split into separate layers: API, business logic (BLL), data access (DAL), DTOs and domain models. Data is stored in PostgreSQL through Entity Framework Core. Accounts use JWT authentication, and the forum updates live through SignalR. The solution has its own xUnit test project and GitHub Actions workflows that build and test every change.

## Frontend

The frontend is built with Nuxt 4 (Vue) and Nuxt UI, with end-to-end tests in Playwright.

## The multiplayer shooter

One of the games on GameDock is a multiplayer shooter I built in Unity for my research into hosting architectures for multiplayer games. It started with a listen server, moved to a dedicated server, and now runs over WebSockets so it can be played straight from the browser.

## Hosting

GameDock runs on my own homelab. The frontend, the API and the game builds run in Docker containers on a Linux VM, and Cloudflare Tunnel makes them reachable at gamedoc.tech without opening any ports.
