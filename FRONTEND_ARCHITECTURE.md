# FRONTEND_ARCHITECTURE.md

# 🚀 Frontend Architecture Guide

> **Project:** React + Vite + TypeScript + Tailwind CSS
> **Architecture:** Feature-Based Modular Architecture
> **Version:** 1.0

---

# Table of Contents

1. Introduction
2. Tech Stack
3. Architecture Overview
4. Folder Structure
5. Folder Responsibilities
6. Application Flow
7. Data Flow
8. Naming Conventions
9. Best Practices

---

# 1. Introduction

This project follows a **Feature-Based Modular Architecture**.

Instead of organizing files by type (components, pages, hooks, etc.), the application is organized by **business features**.

Example:

```
Auth
Users
Dashboard
Products
Orders
Settings
```

Every feature contains everything it needs.

Benefits:

* Easier to maintain
* Easier to scale
* Better team collaboration
* Less folder jumping
* Easy to migrate to micro-frontends in the future

---

# 2. Tech Stack

| Technology      | Purpose              |
| --------------- | -------------------- |
| React           | UI Library           |
| Vite            | Build Tool           |
| TypeScript      | Static Type Checking |
| Tailwind CSS    | Styling              |
| React Router    | Routing              |
| Axios           | HTTP Client          |
| React Query     | Server State         |
| Zustand         | Client State         |
| React Hook Form | Forms                |
| Zod             | Validation           |
| Lucide React    | Icons                |
| Sonner          | Toast Notifications  |

---

# 3. Architecture Overview

```
Browser
   │
   ▼
main.tsx
   │
   ▼
App.tsx
   │
   ▼
Providers
   │
   ▼
React Router
   │
   ▼
Feature Page
   │
   ▼
Hook
   │
   ▼
API
   │
   ▼
Axios
   │
   ▼
Backend API
   │
   ▼
Database
```

Everything flows in one direction.

UI should never directly communicate with the database.

---

# 4. Folder Structure

```
src/
│
├── app/
├── assets/
├── components/
├── features/
├── hooks/
├── lib/
├── services/
├── store/
├── styles/
├── types/
├── utils/
└── constants/
```

Every folder has **one responsibility only**.

---

# 5. Folder Responsibilities

---

## 📁 app/

### Purpose

Responsible for starting the application.

Contains:

```
app/
│
├── App.tsx
├── routes.tsx
├── providers.tsx
└── layouts/
```

Responsibilities:

* Application initialization
* Route configuration
* Global Providers
* Application Layout

Should NOT contain:

* API Calls
* Business Logic
* Database Logic

Think of this folder as the application's **brain**.

---

## 📁 assets/

Contains static resources.

Example:

```
assets/
│
├── images/
├── icons/
├── fonts/
└── videos/
```

Examples:

```
logo.png

background.jpg

user-avatar.png

Roboto.ttf
```

Rules:

✅ Images

✅ Fonts

✅ Icons

❌ React Components

❌ API Calls

---

## 📁 components/

Contains reusable UI components.

```
components/
│
├── ui/
├── layout/
└── common/
```

These components are shared by multiple features.

Example:

```
Button

Input

Modal

Card

Badge

Avatar
```

Golden Rule:

> Components should focus on **displaying UI**, not fetching data.

---

### components/ui/

Pure UI.

Example:

```
Button

Input

Select

Checkbox

Textarea

Dialog

Badge

Card
```

These components should:

* Accept Props
* Render UI
* Be reusable

Never:

* Fetch API
* Manage authentication
* Call databases

Example:

```
<Button>

Save

</Button>
```

---

### components/layout/

Layout Components.

Example:

```
Navbar

Sidebar

Header

Footer

Breadcrumb
```

Used to build page layouts.

---

### components/common/

Shared application components.

Examples:

```
Loader

ErrorMessage

EmptyState

NotFound

PageTitle

ConfirmDialog
```

These are used throughout the application.

---

## 📁 features/

⭐ The most important folder.

Everything related to a feature lives here.

Example:

```
features/

auth/

users/

dashboard/

products/

settings/
```

Instead of searching multiple folders for one feature, everything stays together.

---

Example:

```
features/

users/

api/

components/

hooks/

pages/

types.ts

index.ts
```

Benefits:

* Easier maintenance
* Better code organization
* Faster onboarding
* Better scalability

---

## 📁 hooks/

Contains reusable React Hooks.

Examples:

```
useTheme()

useLocalStorage()

useDebounce()

useWindowSize()

useDarkMode()
```

Hooks contain reusable logic.

Rules:

✅ Reusable

✅ Independent

❌ UI Rendering

---

## 📁 lib/

Contains configurations for third-party libraries.

Examples:

```
axios.ts

query-client.ts

firebase.ts

supabase.ts
```

Purpose:

Configure external libraries once and reuse them.

Example:

```
axios

React Query

Firebase

Socket.io
```

---

## 📁 services/

Contains shared services.

Unlike Feature APIs, these services are generic.

Examples:

```
Notification Service

Storage Service

Email Service

Payment Service
```

Used across multiple features.

---

## 📁 store/

Contains global state.

Usually managed with Zustand.

Examples:

```
auth.store.ts

theme.store.ts

cart.store.ts

user.store.ts
```

Store global data only.

Do NOT store everything globally.

---

## 📁 styles/

Contains global styling.

Example:

```
globals.css

animations.css

variables.css
```

Purpose:

Global styles.

Theme variables.

Animations.

---

## 📁 types/

Contains shared TypeScript interfaces.

Example:

```
User

Product

ApiResponse

Pagination

Role
```

Avoid duplicating interfaces.

---

## 📁 utils/

Contains helper functions.

Examples:

```
formatDate()

capitalize()

truncate()

generateSlug()

formatCurrency()
```

Utility functions should be pure.

No API calls.

No React code.

---

## 📁 constants/

Contains values that never change.

Examples:

```
Roles

Routes

Permissions

API Endpoints

Regex

Colors
```

Instead of writing:

```
"/dashboard"
```

Write:

```
APP_ROUTES.DASHBOARD
```

Centralized constants reduce mistakes.

---

# 6. Application Flow

```
Browser

↓

main.tsx

↓

App.tsx

↓

Providers

↓

Routes

↓

Layout

↓

Feature Page

↓

Components

↓

Hooks

↓

API

↓

Axios

↓

Backend

↓

Database
```

Every request should follow this flow.

Never skip layers.

Example:

❌ Component → Database

❌ Component → Axios

✅ Component → Hook → API → Axios → Backend

---

# 7. Naming Conventions

Components

```
UserCard.tsx

LoginForm.tsx

ProductTable.tsx
```

Pages

```
UsersPage.tsx

DashboardPage.tsx
```

Hooks

```
useUsers.ts

useAuth.ts
```

API

```
user.api.ts

auth.api.ts
```

Store

```
auth.store.ts

theme.store.ts
```

Types

```
types.ts

user.types.ts
```

---

# 8. Best Practices

✅ One Responsibility Per File

Each file should do only one thing.

---

✅ Keep Components Small

Bad:

One component with 700 lines.

Good:

Split into reusable components.

---

✅ Feature-Based Development

Keep everything related to one feature together.

---

✅ Reuse Components

Don't create multiple buttons.

Create one reusable Button.

---

✅ Keep Business Logic Outside Components

Business Logic belongs in:

Hooks

Services

API Layer

NOT inside UI components.

---

✅ Keep API Calls Separate

Never:

```
axios.get(...)
```

inside a Button.

Always:

```
Button

↓

Hook

↓

API

↓

Axios
```

---
# 9. Feature-Based Architecture

## What is a Feature?

A feature is a complete business module.

Examples:

```text
Authentication
Users
Dashboard
Products
Orders
Settings
Profile
```

Each feature contains everything required for itself.

Example:

```text
features/
│
├── auth/
├── users/
├── dashboard/
└── products/
```

---

## Example: Users Feature

```text
users/
│
├── api/
│   └── user.api.ts
│
├── components/
│   ├── UserCard.tsx
│   ├── UserTable.tsx
│   └── UserForm.tsx
│
├── hooks/
│   ├── useUsers.ts
│   └── useCreateUser.ts
│
├── pages/
│   ├── UsersPage.tsx
│   └── UserDetailsPage.tsx
│
├── types.ts
├── constants.ts
├── utils.ts
└── index.ts
```

Everything related to Users stays inside the Users feature.

---

## Why?

Without Feature Architecture:

```text
components/
pages/
hooks/
api/
```

Finding User code becomes difficult.

With Feature Architecture:

```text
features/
    users/
```

Everything is inside one folder.

---

# 10. Data Flow

Modern React applications should always follow one direction.

```text
UI

↓

Hook

↓

API

↓

Axios

↓

Backend

↓

Database

↓

Response

↓

Hook

↓

UI
```

Never do this:

```text
Button

↓

Axios
```

or

```text
Button

↓

Database
```

UI should never know where data comes from.

---

# 11. Component Architecture

Every component should have one responsibility.

Good Example:

```text
UserPage

↓

UserTable

↓

UserRow

↓

Button
```

Instead of:

```text
UserPage

↓

1000 lines

↓

Everything
```

---

## UI Components

Responsible for display only.

Example:

```tsx
<Button>

<Card>

<Input>

<Modal>
```

These should never call APIs.

---

## Feature Components

Example:

```text
UserTable

ProductCard

OrderSummary
```

These know about one feature only.

---

## Layout Components

Example:

```text
Navbar

Sidebar

Footer

Header
```

Used by multiple pages.

---

# 12. React Hooks

Hooks contain reusable logic.

Example:

```tsx
const users = useUsers();
```

Inside:

```text
Fetch API

Loading

Error

State

Return Users
```

The page does not care how users are fetched.

---

## Why Hooks?

Without Hook:

```tsx
UsersPage

↓

axios

↓

loading

↓

error

↓

state
```

Every page repeats this.

With Hook:

```tsx
UsersPage

↓

useUsers()
```

Cleaner.

Reusable.

---

# 13. API Layer

The API folder talks to the backend.

Example:

```text
auth.api.ts

user.api.ts

product.api.ts
```

Example:

```ts
getUsers()

createUser()

updateUser()

deleteUser()
```

Only HTTP requests belong here.

No UI.

No Components.

No JSX.

---

# 14. Axios

Instead of writing

```ts
axios.get(...)
```

everywhere,

create one Axios instance.

```text
lib/

axios.ts
```

Purpose:

* Base URL
* Authentication
* Headers
* Interceptors

Example:

```ts
api.get("/users")
```

instead of

```ts
axios.get("http://localhost:5000/api/users")
```

---

# 15. React Query

Purpose:

Manage Server State.

Without React Query:

```text
useState

useEffect

loading

error

refetch

cache
```

Every page repeats.

With React Query:

```tsx
const { data } = useQuery(...)
```

Benefits:

* Auto Caching
* Auto Refetch
* Background Sync
* Loading State
* Error State
* Retry Failed Requests

---

# 16. Zustand

Purpose:

Manage Client State.

Examples:

```text
Logged-in User

Theme

Cart

Language

Sidebar State
```

Don't use Zustand for server data.

Use React Query.

Simple Rule:

```text
Backend Data

↓

React Query

----------------

Frontend UI State

↓

Zustand
```

---

# 17. Routing

Routing belongs inside

```text
app/routes.tsx
```

Example:

```tsx
/

↓

Home

/users

↓

UsersPage

/products

↓

ProductsPage
```

Never place routes inside random components.

---

# 18. Layout System

Instead of repeating Navbar and Sidebar everywhere,

use layouts.

Example:

```text
Dashboard

↓

Navbar

↓

Sidebar

↓

Content
```

Login Page

```text
Logo

↓

Login Form
```

Admin Page

```text
Navbar

↓

Sidebar

↓

Content

↓

Footer
```

Layouts improve consistency.

---

# 19. Authentication Flow

```text
Login Page

↓

Login Form

↓

Auth API

↓

Backend

↓

JWT Token

↓

Store User

↓

Protected Route

↓

Dashboard
```

Never directly navigate after login without validating the response.

---

# 20. Protected Routes

Example:

```text
User Logged In?

↓

Yes

↓

Dashboard

------------

No

↓

Login
```

Only authenticated users can access protected pages.

---

# 21. Styling Strategy

Project uses:

Tailwind CSS.

Rules:

✔ Utility First

✔ Reusable Components

✔ Responsive Design

✔ Mobile First

Avoid:

Huge CSS files.

Inline styles.

Duplicate Tailwind classes.

---

# 22. File Naming Convention

Components

```text
UserCard.tsx

LoginForm.tsx

Navbar.tsx
```

Pages

```text
DashboardPage.tsx

UsersPage.tsx
```

Hooks

```text
useUsers.ts

useAuth.ts
```

Store

```text
auth.store.ts
```

API

```text
user.api.ts
```

Constants

```text
user.constants.ts
```

Types

```text
user.types.ts
```

---

# 23. Folder Naming Convention

Always use lowercase.

Good:

```text
components

features

hooks

utils
```

Bad:

```text
Components

Hooks

FEATURES
```

---

# 24. Import Order

Always follow this order:

1. React
2. Third-party Libraries
3. Internal Libraries
4. Components
5. Hooks
6. Types
7. CSS

Example:

```ts
React

↓

React Router

↓

Axios

↓

Components

↓

Hooks

↓

Types

↓

CSS
```

This keeps files consistent.

---

# 25. Creating a New Feature

Example:

Need a Blog Module.

Create:

```text
features/

blog/

api/

components/

hooks/

pages/

types.ts

index.ts
```

Everything stays together.

No files outside the feature unless shared.

---
# 26. Enterprise Folder Rules

Every folder has **one responsibility only**.

| Folder     | Responsibility                            | Should NOT Contain        |
| ---------- | ----------------------------------------- | ------------------------- |
| app        | Application bootstrap, routing, providers | Business logic, API calls |
| assets     | Images, fonts, icons, videos              | React components          |
| components | Reusable UI                               | API calls                 |
| features   | Business modules                          | Global configuration      |
| hooks      | Reusable logic                            | JSX pages                 |
| lib        | Third-party library configuration         | Business logic            |
| services   | Shared services                           | UI                        |
| store      | Global client state                       | Server state              |
| styles     | Global CSS                                | Business logic            |
| types      | Shared interfaces & types                 | Functions                 |
| utils      | Pure helper functions                     | React hooks               |
| constants  | Fixed values                              | Business logic            |

---

# 27. Single Responsibility Principle (SRP)

Every file should have **only one job**.

✅ Good

```text
UserCard.tsx
```

Displays a user.

---

```text
user.api.ts
```

Calls the backend.

---

```text
useUsers.ts
```

Contains business logic.

---

❌ Bad

```text
UsersPage.tsx
```

* Fetch API
* Store State
* Render UI
* Validate Form
* Upload Images
* Handle Authentication

One file should not do everything.

---

# 28. Separation of Concerns

Every layer should know only about the next layer.

```text
UI
↓

Hook
↓

API
↓

Axios
↓

Backend
↓

Database
```

Example:

```text
UserCard
```

Should **never** call Axios directly.

Instead:

```text
UserCard
↓

onClick()

↓

useUsers()

↓

user.api.ts

↓

axios.ts
```

---

# 29. Component Design Rules

Every component should satisfy these rules:

✅ Reusable

✅ Small

✅ Easy to test

✅ Accept Props

✅ No duplicate logic

---

Bad Example

```tsx
function Button(){

axios.get(...)

database...

fetch...

100 lines...

}
```

---

Good Example

```tsx
<Button
    variant="primary"
    loading={loading}
    onClick={save}
/>
```

Button only displays UI.

---

# 30. API Design Rules

Every feature should have its own API file.

Example:

```text
auth.api.ts

user.api.ts

product.api.ts

order.api.ts
```

Each file contains only API requests.

Example

```ts
login()

logout()

register()
```

Never put Axios inside pages.

---

# 31. State Management Rules

## React Query

Store **server state**.

Examples

```text
Users

Products

Orders

Dashboard Statistics
```

---

## Zustand

Store **client state**.

Examples

```text
Theme

Logged User

Sidebar

Shopping Cart

Language
```

Never store API responses permanently in Zustand.

---

# 32. Error Handling

Every API request should handle:

```text
Loading

Success

Error

Empty State
```

Example Flow

```text
Loading...

↓

Data Found

↓

Render UI

----------------

Loading...

↓

Error

↓

Show Error Component
```

---

# 33. Authentication Flow

```text
User

↓

Login Form

↓

Validation

↓

Auth API

↓

Backend

↓

JWT

↓

Store User

↓

Navigate Dashboard
```

Authentication should never happen inside UI components.

---

# 34. Form Handling

Recommended Stack

```text
React Hook Form

+

Zod
```

Flow

```text
Input

↓

Validation

↓

Submit

↓

API

↓

Backend
```

---

# 35. Folder Growth Strategy

Today

```text
features/

users/
```

Tomorrow

```text
features/

users/

products/

dashboard/

orders/

notifications/

settings/
```

Each feature stays isolated.

No giant folders.

---

# 36. Performance Guidelines

Always:

✅ Lazy load pages

```tsx
const Dashboard = lazy(...)
```

---

✅ Memoize expensive calculations

```tsx
useMemo()
```

---

✅ Memoize callbacks

```tsx
useCallback()
```

---

✅ Split components

Avoid

```text
1500 line component
```

---

# 37. Security Guidelines

Never:

❌ Store JWT in localStorage (if using secure cookies).

❌ Hardcode API keys.

❌ Trust client validation only.

Always:

✅ Validate on backend.

✅ Use HTTPS.

✅ Sanitize user input.

---

# 38. Project Workflow

```text
Requirement

↓

Create Feature

↓

Create API

↓

Create Hook

↓

Create Components

↓

Create Page

↓

Add Route

↓

Test

↓

Deploy
```

Every new feature follows the same process.

---

# 39. Example: Creating a New Feature

Need: Blog Module

Create

```text
features/

blog/

api/
    blog.api.ts

components/
    BlogCard.tsx

hooks/
    useBlogs.ts

pages/
    BlogsPage.tsx

types.ts

index.ts
```

Nothing else.

No scattered files.

---

# 40. Common Mistakes

❌ API inside components

❌ 1000-line pages

❌ Duplicate interfaces

❌ Multiple Axios instances

❌ Global state for everything

❌ Repeating Tailwind classes everywhere

❌ Business logic inside Button

❌ Hardcoded URLs

---

# 41. Best Practices

✅ One responsibility per file

✅ One Axios instance

✅ Feature-first architecture

✅ Reusable UI components

✅ Shared hooks

✅ Shared types

✅ Shared constants

✅ Consistent naming

✅ Small focused components

✅ Separate server and client state

---

# 42. Complete Application Flow

```text
Browser
   │
   ▼
main.tsx
   │
   ▼
App.tsx
   │
   ▼
Providers
   │
   ▼
Routes
   │
   ▼
Layout
   │
   ▼
Feature Page
   │
   ▼
Feature Hook
   │
   ▼
Feature API
   │
   ▼
Axios Instance
   │
   ▼
Express Backend
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Database
   │
   ▼
Response
   │
   ▼
Axios
   │
   ▼
Hook
   │
   ▼
Component
   │
   ▼
Browser
```

This flow should remain consistent throughout the application.

---

# 43. Architecture Philosophy

This project follows these principles:

* Feature-Based Development
* Single Responsibility Principle (SRP)
* Separation of Concerns (SoC)
* Reusable Components
* Modular Design
* Scalable Folder Structure
* Clean Code Practices
* Type Safety with TypeScript

The goal is to keep the codebase easy to understand, easy to maintain, and easy to scale as the application grows from a small project to an enterprise-level product.

---

# Conclusion

When adding new functionality, ask yourself:

1. **Is this UI?** → `components/`
2. **Is this business logic?** → `hooks/`
3. **Is this an API request?** → `api/`
4. **Is this a complete business module?** → `features/`
5. **Is this global state?** → `store/`
6. **Is this a helper function?** → `utils/`
7. **Is this a shared type?** → `types/`
8. **Is this a fixed value?** → `constants/`

If every developer follows these rules, the project remains clean, predictable, and maintainable regardless of team size.
