# MOTRIX — Frontend Task Management

**Document Version:** 1.1  
**Project:** MOTRIX — Garage Management & Vehicle Service Booking System  
**Project Scope:** Frontend-only academic project  
**Team Size:** 5 members

---

## 1. Project Overview

MOTRIX is a garage management and vehicle service booking system developed as a frontend-only academic project. The interface is designed around three user roles:

- **Admin / Garage Manager:** Manages customers, vehicles, appointments, repairs, services, mechanics, inventory, and operational information.
- **Mechanic / Technician:** Views assigned repair jobs and updates repair progress through frontend interactions.
- **Customer:** Manages vehicles, books services, tracks appointments and repairs, and views service history.

The application will demonstrate the intended workflows using mock data, local frontend state, and simulated interactions. Backend services, real database storage, real API integration, server authentication, and actual payment processing are outside the current project scope.

## 2. Project Objectives

- Build a polished, responsive, and consistent MOTRIX frontend.
- Provide clear interfaces for Admin, Mechanic, and Customer roles.
- Demonstrate the main garage-management and vehicle-service workflows.
- Use reusable components and a maintainable frontend structure.
- Coordinate development through clear task ownership and Git collaboration.
- Complete and test the frontend as an integrated application.

---

## 3. Team Ownership

| Member | Main Responsibility |
|---|---|
| **Abdulhamid** | Frontend Team Lead, Architecture, Admin Dashboard & Public Website |
| **Abdisa** | Authentication & Role-Based Navigation |
| **Moltolign** | Mechanic Dashboard |
| **Afomiya** | Customer Dashboard |
| **Yeabsira** | Shared UI Components & Frontend Integration Support |

Task owners are responsible for implementation and communication. Shared dependencies should be discussed before changes are made.

---

## 4. Task Priority Definitions

| Priority | Meaning |
|---|---|
| **P0 — Critical** | Required for the application to run and for the core user journeys to work. |
| **P1 — High** | Important feature required for a complete role-based experience. |
| **P2 — Medium** | Supporting functionality that improves usability and completeness. |
| **P3 — Low** | Optional polish or enhancement that can be completed after core requirements. |

## 5. Task Status Definitions

- **Not Started:** Work has not begun.
- **In Progress:** Implementation is underway.
- **Review:** Implementation is ready for team review.
- **Blocked:** Progress depends on an unresolved issue or another task.
- **Completed:** Acceptance criteria have been met and the work is integrated.

---

# 6. Detailed Task Breakdown

## 6.1 Foundation & Project Setup

**Primary owner:** Abdulhamid  
**Supporting owner:** Yeabsira

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| FND-01 | Confirm frontend technology stack and project requirements | P0 | Abdulhamid | Not Started |
| FND-02 | Establish the frontend folder and module structure | P0 | Abdulhamid | Not Started |
| FND-03 | Configure routing foundation | P0 | Abdulhamid | Not Started |
| FND-04 | Define MOTRIX colors, typography, spacing, and design tokens | P1 | Abdulhamid | Not Started |
| FND-05 | Define mock-data conventions and shared frontend data shapes | P1 | Abdulhamid | Not Started |
| FND-06 | Establish Git branch, commit, and pull-request workflow | P0 | Abdulhamid | Not Started |
| FND-07 | Create reusable base layout conventions | P1 | Yeabsira | Not Started |
| FND-08 | Configure responsive breakpoints and global styling | P1 | Yeabsira | Not Started |

## 6.2 Public Website & Service Catalog

**Primary owner:** Abdulhamid  
**Supporting owner:** Yeabsira

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| PUB-01 | Build public website navigation and footer | P1 | Abdulhamid | Not Started |
| PUB-02 | Build Home page | P1 | Abdulhamid | Not Started |
| PUB-03 | Build About page | P2 | Abdulhamid | Not Started |
| PUB-04 | Build Services listing page | P1 | Abdulhamid | Not Started |
| PUB-05 | Build service details interface | P1 | Abdulhamid | Not Started |
| PUB-06 | Build Mechanics listing page | P2 | Abdulhamid | Not Started |
| PUB-07 | Build Contact page | P2 | Abdulhamid | Not Started |
| PUB-08 | Make public pages responsive | P1 | Abdulhamid | Not Started |
| PUB-09 | Add consistent loading, empty, and feedback states where needed | P2 | Yeabsira | Not Started |

## 6.3 Authentication & Role-Based Navigation

**Primary owner:** Abdisa

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| AUTH-01 | Build Login page UI | P0 | Abdisa | Not Started |
| AUTH-02 | Build Registration page UI | P1 | Abdisa | Not Started |
| AUTH-03 | Add client-side form validation and feedback | P1 | Abdisa | Not Started |
| AUTH-04 | Implement simulated frontend authentication state | P0 | Abdisa | Not Started |
| AUTH-05 | Implement role-based dashboard redirection | P0 | Abdisa | Not Started |
| AUTH-06 | Add frontend route guards for the three roles | P0 | Abdisa | Not Started |
| AUTH-07 | Implement client-side logout and session reset | P1 | Abdisa | Not Started |
| AUTH-08 | Verify navigation with Admin, Mechanic, and Customer routes | P0 | Abdisa | Not Started |

**Scope note:** These are frontend demonstrations only. They do not provide secure server-side authentication or authorization.

## 6.4 Admin Dashboard

**Primary owner:** Abdulhamid  
**Shared UI support:** Yeabsira

### Admin overview

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| ADM-01 | Build admin dashboard layout and navigation | P0 | Abdulhamid | Not Started |
| ADM-02 | Build overview cards and dashboard summaries using mock data | P1 | Abdulhamid | Not Started |

### Customer management

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| ADM-03 | Build customer list and details views | P1 | Abdulhamid | Not Started |
| ADM-04 | Build customer create, edit, and delete interfaces | P1 | Abdulhamid | Not Started |
| ADM-05 | Add customer search, filtering, and pagination UI | P2 | Abdulhamid | Not Started |

### Vehicle management

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| ADM-06 | Build vehicle list and details views | P1 | Abdulhamid | Not Started |
| ADM-07 | Build vehicle create, edit, and delete interfaces | P1 | Abdulhamid | Not Started |
| ADM-08 | Display vehicle owner and service-history information | P2 | Abdulhamid | Not Started |

### Appointment management

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| ADM-09 | Build appointment list and details views | P1 | Abdulhamid | Not Started |
| ADM-10 | Build appointment scheduling and editing interfaces | P1 | Abdulhamid | Not Started |
| ADM-11 | Add appointment status controls and filtering UI | P1 | Abdulhamid | Not Started |

### Repair management

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| ADM-12 | Build repair-job list and details views | P1 | Abdulhamid | Not Started |
| ADM-13 | Display repair workflow and status progression | P1 | Abdulhamid | Not Started |
| ADM-14 | Build inspection, diagnosis, approval, and repair-progress interfaces | P1 | Abdulhamid | Not Started |
| ADM-15 | Display assigned mechanic, parts-used, and completion information | P2 | Abdulhamid | Not Started |

### Supporting admin modules

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| ADM-16 | Build mechanic management interface | P2 | Abdulhamid | Not Started |
| ADM-17 | Build service management interface | P2 | Abdulhamid | Not Started |
| ADM-18 | Build inventory management interface | P2 | Abdulhamid | Not Started |
| ADM-19 | Build invoice and payment interfaces | P2 | Abdulhamid | Not Started |
| ADM-20 | Build reports and analytics interface | P2 | Abdulhamid | Not Started |
| ADM-21 | Build admin notifications interface | P2 | Abdulhamid | Not Started |
| ADM-22 | Build admin settings interface | P3 | Abdulhamid | Not Started |

## 6.5 Mechanic Dashboard

**Primary owner:** Moltolign  
**Shared UI support:** Yeabsira

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| MEC-01 | Build mechanic dashboard layout and overview | P1 | Moltolign | Not Started |
| MEC-02 | Display assigned repair jobs | P1 | Moltolign | Not Started |
| MEC-03 | Build repair-job details view | P1 | Moltolign | Not Started |
| MEC-04 | Build repair status update interactions | P1 | Moltolign | Not Started |
| MEC-05 | Build parts-used interface | P2 | Moltolign | Not Started |
| MEC-06 | Display repair history | P2 | Moltolign | Not Started |
| MEC-07 | Build mechanic notifications interface | P2 | Moltolign | Not Started |
| MEC-08 | Build mechanic profile interface | P2 | Moltolign | Not Started |
| MEC-09 | Verify responsive mechanic dashboard layouts | P1 | Moltolign | Not Started |

## 6.6 Customer Dashboard

**Primary owner:** Afomiya  
**Shared UI support:** Yeabsira

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| CUS-01 | Build customer dashboard layout and overview | P1 | Afomiya | Not Started |
| CUS-02 | Build customer vehicle list and details views | P1 | Afomiya | Not Started |
| CUS-03 | Build service booking interface | P1 | Afomiya | Not Started |
| CUS-04 | Build appointment list and details views | P1 | Afomiya | Not Started |
| CUS-05 | Build appointment tracking interface | P1 | Afomiya | Not Started |
| CUS-06 | Build repair tracking interface | P1 | Afomiya | Not Started |
| CUS-07 | Display customer service history | P2 | Afomiya | Not Started |
| CUS-08 | Build invoice viewing interface | P2 | Afomiya | Not Started |
| CUS-09 | Build customer notifications and profile interfaces | P2 | Afomiya | Not Started |
| CUS-10 | Verify responsive customer dashboard layouts | P1 | Afomiya | Not Started |

## 6.7 Shared UI Components

**Primary owner:** Yeabsira  
**Coordination:** All members

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| SHR-01 | Build reusable buttons and form controls | P1 | Yeabsira | Not Started |
| SHR-02 | Build reusable cards, badges, and status indicators | P1 | Yeabsira | Not Started |
| SHR-03 | Build reusable modal and dialog components | P2 | Yeabsira | Not Started |
| SHR-04 | Build shared table and pagination components | P1 | Yeabsira | Not Started |
| SHR-05 | Build shared search and filter components | P1 | Yeabsira | Not Started |
| SHR-06 | Build shared header and notification UI | P1 | Yeabsira | Not Started |
| SHR-07 | Build reusable dashboard navigation components | P1 | Yeabsira | Not Started |
| SHR-08 | Support responsive layout consistency | P1 | Yeabsira | Not Started |
| SHR-09 | Document shared component usage and expected props | P2 | Yeabsira | Not Started |
| SHR-10 | Integrate and refine shared components with module owners | P1 | Yeabsira | Not Started |

## 6.8 Integration, Testing & Final Delivery

**Lead:** Abdulhamid  
**Participation:** All members

| Task ID | Task | Priority | Owner | Status |
|---|---|---:|---|---|
| INT-01 | Integrate public website routes | P0 | Abdulhamid | Not Started |
| INT-02 | Integrate authentication and role-based navigation | P0 | Abdisa | Not Started |
| INT-03 | Integrate Admin Dashboard modules | P0 | Abdulhamid | Not Started |
| INT-04 | Integrate Mechanic Dashboard | P0 | Moltolign | Not Started |
| INT-05 | Integrate Customer Dashboard | P0 | Afomiya | Not Started |
| INT-06 | Integrate shared components and resolve interface mismatches | P0 | Yeabsira | Not Started |
| INT-07 | Test primary user journeys for all three roles | P0 | All members | Not Started |
| INT-08 | Test forms, navigation, and simulated interactions | P1 | All members | Not Started |
| INT-09 | Check responsive layouts and fix visual defects | P1 | All members | Not Started |
| INT-10 | Complete final review and prepare project demonstration | P0 | Abdulhamid | Not Started |

---

# 7. Implementation Phases

The team should work through the following phases. These are sequence-based milestones, not fixed calendar dates.

## Phase 1 — Foundation

- Confirm requirements and frontend stack.
- Establish repository conventions and project structure.
- Define design tokens and shared component expectations.
- Set up routing and mock-data conventions.

**Milestone:** The application foundation is ready for parallel feature development.

## Phase 2 — Public Website & Authentication

- Build the public pages and service catalog.
- Build login and registration interfaces.
- Implement simulated authentication and role-based navigation.
- Verify route transitions for all roles.

**Milestone:** Visitors can explore the public site and use the simulated sign-in flow to reach the appropriate dashboard.

## Phase 3 — Admin Dashboard

- Implement the admin layout and overview.
- Implement customer, vehicle, appointment, and repair management interfaces.
- Implement supporting admin modules.
- Connect screens through consistent mock data and local frontend interactions.

**Milestone:** The main garage-management workflows can be demonstrated from the Admin Dashboard.

## Phase 4 — Mechanic Dashboard

- Implement assigned jobs and job details.
- Implement repair status interactions.
- Add parts-used, history, notifications, and profile views.

**Milestone:** A mechanic can demonstrate the assigned-work and repair-progress workflow.

## Phase 5 — Customer Dashboard

- Implement vehicle views and service booking.
- Implement appointment and repair tracking.
- Add service history, invoices, notifications, and profile views.

**Milestone:** A customer can demonstrate the vehicle-service journey.

## Phase 6 — Integration & Quality Assurance

- Integrate all role-based areas.
- Resolve route and component inconsistencies.
- Test primary workflows and responsive behavior.
- Fix defects and polish the interface.

**Milestone:** All frontend modules work together as one coherent application.

## Phase 7 — Final Delivery

- Complete final review.
- Verify the agreed frontend-only scope.
- Prepare sample data and demonstration scenarios.
- Prepare project documentation and presentation materials.

**Milestone:** MOTRIX is ready for academic demonstration.

---

# 8. Key Workflow Requirements

The following workflows should be represented consistently across the relevant interfaces.

## 8.1 Repair Workflow

1. Vehicle received.
2. Inspection.
3. Diagnosis.
4. Customer approval.
5. Repair in progress.
6. Quality check.
7. Ready for collection.
8. Delivered.

The UI should make the current status clear and show relevant progress information. Status changes are simulated in frontend state.

## 8.2 Appointment Workflow

A typical appointment may move through:

- Pending
- Confirmed
- In Progress
- Completed
- Cancelled

The exact statuses and transitions should remain consistent between Admin and Customer views.

## 8.3 Service Categories

The service catalog may include:

- Engine repair
- Oil change
- Brake service
- Tire service
- Battery service
- Electrical repair
- Air conditioning service
- Vehicle diagnostics
- General maintenance
- Transmission service

---

# 9. Task Dependencies

| Task Area | Depends On |
|---|---|
| Public pages | Project foundation and design conventions |
| Authentication and role navigation | Routing foundation and agreed role names |
| Admin modules | Admin layout, shared UI conventions, mock-data structures |
| Mechanic dashboard | Mechanic layout, repair workflow, shared UI conventions |
| Customer dashboard | Customer layout, service and appointment workflow |
| Shared UI components | Agreed design tokens and component requirements |
| Cross-role integration | All module routes and agreed data shapes |
| Final testing | Integrated application and representative mock data |

If a dependency is not ready, the affected owner should communicate the blocker and use an agreed temporary interface or mock-data contract rather than silently creating incompatible assumptions.

---

# 10. Team Collaboration & Git Workflow

### Branch Strategy & Pull Request Policy

- `main` is the stable branch and must remain in a runnable state.
- `Staging` is the official integration branch (preserve the exact capitalization).
- All feature branches must originate from `Staging`.
- All Pull Requests must target `Staging` (never directly to `main`).
- **Abdulhamid** (`abdulhamidjemal`) is responsible for reviewing and merging Pull Requests.
- Teammates must not merge their own Pull Requests.
- Only **Abdulhamid** merges `Staging` into `main` after integration testing is complete.

### Collaboration Rules

- Each member should work primarily on their assigned module.
- Keep commits focused and use clear conventional commit messages.
- Communicate before changing shared routes, global styles, shared components, or data shapes.
- Do not overwrite another member's unfinished work.
- Resolve merge conflicts with the affected contributors.

### Suggested Branch Names

| Member | Suggested Branch |
|---|---|
| Abdulhamid | `feature/admin-public-website` |
| Abdisa | `feature/auth-navigation` |
| Moltolign | `feature/mechanic-dashboard` |
| Afomiya | `feature/customer-dashboard` |
| Yeabsira | `feature/shared-ui-components` |

Follow the repository's actual branch naming policy if it differs from these suggestions.

---

# 11. Definition of Done

A task can be marked **Completed** when:

- [ ] The required interface or component has been implemented.
- [ ] The implementation matches the agreed design direction.
- [ ] Navigation and interactions work as expected.
- [ ] Forms provide appropriate client-side validation and feedback.
- [ ] Mock data and simulated state changes behave consistently.
- [ ] The interface is responsive at the agreed screen sizes.
- [ ] No known blocking console errors or broken routes remain.
- [ ] The code has been reviewed or is ready for review.
- [ ] The work has been committed and integrated through the team workflow.

---

# 12. Progress Reporting

Each team member should provide a short update during agreed check-ins.

```text
Name:
Assigned Module:
Completed Tasks:
Tasks In Progress:
Blocked By:
Next Tasks:
Files / Components Changed:
Branch / Pull Request:
```

Task status should be updated in this document or in the team's agreed task tracker so that ownership and progress remain visible.

---

# 13. Frontend-Only Scope Boundaries

MOTRIX is a frontend-only academic project. The following techniques are allowed for demonstrating functionality:

- Mock data and local sample datasets.
- React state and client-side interactions.
- Simulated login, logout, and role selection.
- Simulated appointment booking and status updates.
- Simulated repair progress and management operations.
- Client-side form validation and feedback.

The following are not part of the current implementation:

- Backend development.
- Real database storage.
- Real API integration.
- Server-side authentication or authorization.
- Actual payment processing.
- Backend infrastructure or server deployment.

Do not describe simulated functionality as a real production service. If the project scope changes, update this document and agree on the new responsibilities before implementation.

---

## 14. Final Project Checklist

### Foundation
- [ ] Project structure and routing are consistent.
- [ ] Design tokens and shared conventions are documented.
- [ ] Mock-data conventions are agreed.

### Public Website & Authentication
- [ ] Public pages are complete and responsive.
- [ ] Service catalog is navigable.
- [ ] Login and registration interfaces are complete.
- [ ] Role-based navigation works in the frontend demonstration.

### Dashboards
- [ ] Admin Dashboard core modules are complete.
- [ ] Mechanic Dashboard is complete.
- [ ] Customer Dashboard is complete.
- [ ] Shared UI components are integrated.

### Quality & Delivery
- [ ] Main user journeys have been tested.
- [ ] Responsive behavior has been checked.
- [ ] Navigation and forms have been checked.
- [ ] Mock data is consistent across relevant screens.
- [ ] Final project demonstration is prepared.
- [ ] Documentation reflects the delivered frontend.

---

**Document Status:** Team task plan  
**Version:** 1.1  
**Scope:** Frontend-only