# ⚙️ Tech Rules & Code Guidelines: Amaranta Florals

## 1. Technology Stack
- **Frontend Framework:** React (using Create React App or Vite)
- **Core Concepts Used:** Components, Props, `useState`, Conditional Rendering, Event Handling, Forms.
- **Routing:** React Router (`react-router-dom`)
- **State Management:** React state & Context API.
- **Styling:** team discretion (e.g., Vanilla CSS, CSS Modules, or Tailwind).

---

## 2. Team Collaboration Workflow

### Version Control & GitHub
- **One Shared Repository:** All members must collaborate through a single shared GitHub repository. No local-only work.
- **Branching System:** Do NOT push directly to `main`. Each member should create their own feature branch.
  - *Example branches:* `ui-dev`, `user-module`, `admin-module`
- **Workflow:** **Work → Commit → Push → Merge**

### Commit Protocols
- Avoid pushing everything at the end of the day/project.
- Make **small, frequent commits**.
- Use **meaningful commit messages**.
  - *Good Examples:* "Added Product Card UI", "Created Add Product Form", "Implemented Routing".

### Conflict Prevention & Integration
- **Before starting work:** Always pull the latest code (`git pull origin main`) to prevent merge conflicts.
- **Test Before Pushing:** Never push broken code. Run the project locally, check for errors, and ensure the UI works before pushing.
- **Test Integration After Merging:** Check routing, UI, and functionality together to ensure the merged codebase is stable.

---

## 3. Code Quality & Structure

### Component Guidelines
- Keep code organized and separate components into distinct files.
- Build reusable UI elements.
- Avoid duplicate code at all costs.

### Required Folder Structure
Maintain a clean, organized folder hierarchy:
```text
src/
├── components/   # Reusable UI parts (e.g., Navbar, ProductCard, AdminTable)
├── pages/
│   ├── admin/    # Admin Dashboard, Manage Products, Manage Users
│   └── user/     # Home, Product List, Product Details, Cart, Checkout
└── assets/       # Global CSS, Images, etc.
```

### Final Checks Before Merge/Submission
- [ ] All pages are working.
- [ ] No console errors exist.
- [ ] Proper UI aesthetics are maintained.
- [ ] Code is clean and readable.
