# MOTRIX — Team Assignments

**Document Version:** 1.1  
**Project:** MOTRIX — Garage Management & Vehicle Service Booking System  
**Project Scope:** Frontend-only academic project  
**Team Size:** 5 members

---

## 1. Project Team Overview

| Team Member | Primary Responsibility |
|---|---|
| **Abdulhamid** | Frontend Team Lead, Architecture, Admin Dashboard & Public Website |
| **Abdisa** | Authentication & Role-Based Navigation |
| **Moltolign** | Mechanic Dashboard |
| **Afomiya** | Customer Dashboard |
| **Yeabsira** | Shared UI Components & Frontend Integration Support |

The assignments below define the proposed ownership of the frontend work. Team members should coordinate when their modules depend on shared components or interfaces.

---

## 2. Abdulhamid — Frontend Team Lead, Architecture, Admin Dashboard & Public Website

### 2.1 Team Leadership & Frontend Architecture

- [ ] Define and maintain the frontend project architecture.
- [ ] Establish project structure, naming conventions, and coding standards.
- [ ] Coordinate module integration across the team.
- [ ] Review contributions and help resolve frontend integration issues.
- [ ] Monitor implementation progress and maintain consistency across the application.

### 2.2 Admin Dashboard

**Admin overview**
- [ ] Build the admin dashboard overview.
- [ ] Display summary cards, recent activity, and key operational information using mock data.

**Customer management**
- [ ] Build the customer list and customer details views.
- [ ] Create customer add, edit, view, and delete interfaces.
- [ ] Add search, filtering, and pagination UI.

**Vehicle management**
- [ ] Build the vehicle list and vehicle details views.
- [ ] Create vehicle add, edit, view, and delete interfaces.
- [ ] Display vehicle ownership and service-history information using mock data.

**Appointment management**
- [ ] Build the appointment list and appointment details views.
- [ ] Create appointment scheduling and editing interfaces.
- [ ] Provide appointment status controls and filtering UI.

**Repair management**
- [ ] Build repair-job lists and repair details views.
- [ ] Display the repair workflow and job status.
- [ ] Create interfaces for inspection, diagnosis, approval, repair progress, quality check, and completion.
- [ ] Display assigned mechanic and parts-used information using mock data.

**Supporting admin modules**
- [ ] Mechanic management interface.
- [ ] Service catalog management interface.
- [ ] Inventory management interface.
- [ ] Invoice and payment interfaces.
- [ ] Reports and analytics interface.
- [ ] Admin notifications interface.
- [ ] Admin settings interface.

### 2.3 Public Website & Service Catalog

- [ ] Build the public Home page.
- [ ] Build the About page.
- [ ] Build the Services page and service details views.
- [ ] Build the Mechanics listing page.
- [ ] Build the Contact page.
- [ ] Implement public navigation and footer.
- [ ] Ensure the public website is responsive across supported screen sizes.
- [ ] Use consistent MOTRIX branding and reusable UI patterns.

---

## 3. Abdisa — Authentication & Role-Based Navigation

- [ ] Build the Login page UI.
- [ ] Build the Registration page UI.
- [ ] Implement client-side form validation and user-friendly error states.
- [ ] Build role selection UI during registration, if required by the agreed project flow.
- [ ] Implement simulated frontend authentication state.
- [ ] Implement role-based dashboard redirection.
- [ ] Configure frontend route guards for Admin, Mechanic, and Customer views.
- [ ] Implement the logout interface and client-side session reset.
- [ ] Coordinate route requirements with the dashboard owners.

**Scope boundary:** Authentication is simulated on the frontend. This assignment does not include real server authentication, backend authorization, or database integration.

---

## 4. Moltolign — Mechanic Dashboard

- [ ] Build the mechanic dashboard overview.
- [ ] Display assigned repair jobs.
- [ ] Build repair-job details views.
- [ ] Create repair status update interfaces.
- [ ] Build the parts-used interface.
- [ ] Display repair history.
- [ ] Build mechanic notifications.
- [ ] Build the mechanic profile interface.
- [ ] Ensure the dashboard is responsive and consistent with the shared design system.

---

## 5. Afomiya — Customer Dashboard

- [ ] Build the customer dashboard overview.
- [ ] Build the customer's vehicle list and vehicle details views.
- [ ] Create the service booking interface.
- [ ] Build appointment list and appointment details views.
- [ ] Create appointment tracking interfaces.
- [ ] Build repair tracking views.
- [ ] Display service history.
- [ ] Build invoice viewing interfaces.
- [ ] Build customer notifications.
- [ ] Build the customer profile interface.
- [ ] Ensure the dashboard is responsive and consistent with the shared design system.

---

## 6. Yeabsira — Shared UI Components & Frontend Integration Support

- [ ] Build reusable buttons and form controls.
- [ ] Build reusable cards, badges, modals, and dialogs.
- [ ] Build shared dashboard header components.
- [ ] Build reusable sidebar and navigation components in coordination with module owners.
- [ ] Build shared tables, search controls, filters, and pagination.
- [ ] Create reusable notification UI components.
- [ ] Support responsive layout improvements.
- [ ] Help integrate shared components into the Admin, Mechanic, and Customer dashboards.
- [ ] Check shared components for consistent styling and usability.
- [ ] Coordinate component interfaces and usage guidance with the team.

---

## 7. Task Ownership Matrix

| Feature / Module | Abdulhamid | Abdisa | Moltolign | Afomiya | Yeabsira |
|---|:---:|:---:|:---:|:---:|:---:|
| Frontend architecture & standards | **Owner** | Support | Support | Support | Support |
| Public website | **Owner** | — | — | — | UI support |
| Service catalog | **Owner** | — | — | — | UI support |
| Admin dashboard | **Owner** | Route support | — | — | UI support |
| Customer management (admin) | **Owner** | — | — | — | UI support |
| Vehicle management (admin) | **Owner** | — | — | — | UI support |
| Appointment management (admin) | **Owner** | — | — | — | UI support |
| Repair management (admin) | **Owner** | — | — | — | UI support |
| Supporting admin modules | **Owner** | — | — | — | UI support |
| Login & registration UI | — | **Owner** | — | — | UI support |
| Role-based navigation | Route coordination | **Owner** | Route coordination | Route coordination | UI support |
| Mechanic dashboard | — | Route support | **Owner** | — | UI support |
| Customer dashboard | — | Route support | — | **Owner** | UI support |
| Shared reusable components | Coordinate | Support | Support | Support | **Owner** |
| Frontend integration | **Lead** | Participate | Participate | Participate | **Support lead** |

---

## 8. Collaboration & Dependencies

1. **Abdulhamid** defines the overall architecture, route expectations, design direction, and shared conventions.
2. **Abdisa** coordinates with all dashboard owners to ensure login, logout, and role-based navigation connect to the correct frontend routes.
3. **Moltolign** and **Afomiya** coordinate with Abdulhamid where mechanic and customer workflows display information related to admin-managed records.
4. **Yeabsira** coordinates reusable component requirements with every module owner before finalizing shared interfaces.
5. All members must communicate changes that affect shared routes, components, data shapes, or styling.

---

## 9. Development & Git Collaboration Rules

### Branch Strategy & Pull Request Policy

- `main` is the stable branch.
- `Staging` is the official integration branch (preserve the exact capitalization).
- All feature branches must originate from `Staging`.
- All Pull Requests must target `Staging`.
- **Abdulhamid** (`abdulhamidjemal`) is responsible for reviewing and merging Pull Requests.
- Teammates must not merge their own Pull Requests.
- Only **Abdulhamid** merges `Staging` into `main` after integration testing.

### Collaboration Rules

- Work on the assigned module and agreed shared tasks.
- Use clear, conventional commit messages.
- Avoid editing another member's module without coordination.
- Resolve conflicts collaboratively and communicate before changing shared files.
- Keep mock data and frontend simulation clearly separated from UI components where practical.
- Do not introduce backend services, real APIs, database dependencies, or real payment processing into this frontend-only project.

### Suggested Branch Names

| Member | Suggested Branch |
|---|---|
| Abdulhamid | `feature/admin-public-website` |
| Abdisa | `feature/auth-navigation` |
| Moltolign | `feature/mechanic-dashboard` |
| Afomiya | `feature/customer-dashboard` |
| Yeabsira | `feature/shared-ui-components` |

Branch names may be adjusted to match the team's repository conventions.

---

## 10. Definition of Done

A task is considered complete when:

- [ ] The assigned interface or component is implemented.
- [ ] It follows the agreed MOTRIX design system.
- [ ] It works with the agreed frontend routes.
- [ ] It is responsive at the required screen sizes.
- [ ] Forms and controls provide appropriate client-side feedback.
- [ ] Mock data and simulated interactions behave consistently.
- [ ] No obvious console errors or broken navigation remain.
- [ ] The code has been checked and is ready for review.
- [ ] The work has been committed and submitted through the agreed Git workflow.

---

## 11. Progress Reporting Template

Each member should provide a short progress update during team check-ins:

```text
Name:
Assigned Module:
Completed:
In Progress:
Blocked By:
Next Tasks:
Files / Components Changed:
Pull Request / Branch:
```

---

## 12. Frontend-Only Scope Reminder

MOTRIX is being developed as a frontend-only academic project.

The team may use:
- Mock data and local sample datasets.
- React state and client-side interactions.
- Simulated login and role selection.
- Simulated booking, repair-status, and management workflows.
- Local-only form validation and feedback.

The project does not include:
- Backend implementation.
- Real database storage.
- Real API integration.
- Server-side authentication or authorization.
- Actual payment processing.
- Backend infrastructure or server deployment.

All members must keep their implementation within this agreed scope unless the project requirements are formally changed.

---

**Document Status:** Updated team assignment proposal  
**Version:** 1.1