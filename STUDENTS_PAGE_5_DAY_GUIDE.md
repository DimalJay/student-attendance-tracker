# Students Page — 5-Day Frontend Development Guide (React + Ant Design)

A day-by-day implementation guide to build the **Students** page shown in the Figma design using the existing **React 19 + TypeScript + Vite + Ant Design v6 + TanStack Query + Zod + React Router** setup in `frontend/`.

---

## 1. Current Project Baseline

Before starting Day 1, note what is **already implemented** in this repository:

| Area | Status | Location |
| --- | --- | --- |
| React 19 + TypeScript + Vite scaffold | Ready | `frontend/package.json`, `frontend/vite.config.ts` |
| Ant Design (`^6.7.5`) & Icons (`^6.3.4`) | Installed | `frontend/package.json` |
| Inter Variable font | Configured | `frontend/src/main.tsx` |
| TanStack Query (`^5.109.0`) & `QueryClientProvider` | Configured | `frontend/src/main.tsx` |
| Zod (`^4.6.7`) | Installed | `frontend/package.json` |
| React Router (`^8.5.5`) & routes | Configured | `frontend/src/App.tsx` |
| Figma theme tokens (`#0958d9`, `#e6f4ff`, `#1f1f1f`, `#f0f0f0`, `#f5f5f5`) | Configured | `frontend/src/theme.ts` |
| Sidebar layout (`Attendance Tracker` + nav menu) | Implemented | `frontend/src/layouts/AppLayout.tsx`, `AppLayout.css` |
| **Students page** | Placeholder only | `frontend/src/pages/Students.tsx` |
| Backend REST API (Django) | Not yet built | `backend/` |

> **Important stack notes for this repo**
> - Import routing APIs (`Link`, `useNavigate`, `useSearchParams`, etc.) from **`react-router`**, not `react-router-dom`.
> - This repo uses **Ant Design v6**: use `open` (not `visible`) on `Modal`, and wrap the app in Ant Design's `<App>` component in `main.tsx` so notifications/confirmations use `App.useApp()` with theme context.
> - Because the Django backend has no Student endpoints yet, this guide builds a clean async mock service layer (`localStorage`-backed or in-memory) behind **TanStack Query**. Swapping in the real Django API later only requires updating the API module.

---

## 2. Figma Design Breakdown & Ant Design Mapping

Every element in the Figma design maps cleanly to Ant Design components:

| Figma Element | Visual Details | Ant Design Component / Icon |
| --- | --- | --- |
| Sidebar (`Students` active) | Light surface, `#e6f4ff` active pill, `#0958d9` active text/icon | Already built in `AppLayout.tsx` |
| Page Title | `"Students"`, 24px / 32px line-height, `#1f1f1f` | `<Typography.Title level={1}>` |
| Primary CTA Button | `"+ Add student"`, solid blue (`#0958d9`) | `<Button type="primary" icon={<PlusOutlined />}>` |
| Search Bar | `"Name or ID"` placeholder with attached search icon button | `<Input.Search allowClear />` |
| Data Table Container | White card, light border, rounded corners | `<Table<Student>>` inside styled card wrapper (or `bordered={false}`) |
| **Student ID** column | Sortable (`↕`), e.g. `S1001` – `S1009` | Table column with `sorter` |
| **Name** column | Sortable (`↕`), semibold/bold, e.g. `Amaya Perera` | Table column with `sorter` & `<Typography.Text strong>` |
| **Courses** column | Neutral pill tags (`CS101`, `CS205`); if empty, blue link `"Enroll in a course"` | `<Tag>` list + `<Link to="/enrollment?studentId=...">` |
| **Actions** — Edit | Outlined button with pencil icon | `<Button icon={<EditOutlined />}>Edit</Button>` |
| **Actions** — Delete (enabled) | Red outlined danger button (`S1009 Imran Nazeer`, no attendance records) | `<Button danger icon={<DeleteOutlined />}>Delete</Button>` |
| **Actions** — Delete (disabled) | Greyed-out disabled button (`S1001`–`S1008`, has attendance records) | `<Tooltip>` + `<Button disabled icon={<DeleteOutlined />}>Delete</Button>` |
| Table Footer Note | `"A student with attendance records cannot be deleted."` (muted text) | `Table` `footer` prop returning `<Typography.Text type="secondary">` |

---

## 3. Target File Structure

```text
frontend/src/
├── types/
│   └── student.ts                  # Student, DTO, and API types
├── schemas/
│   └── studentSchema.ts            # Zod schemas for validation & API parsing
├── data/
│   └── mockStudents.ts             # Seed data matching Figma rows (S1001–S1009)
├── api/
│   └── studentsApi.ts              # Async CRUD service (mock now, Django API later)
├── hooks/
│   └── useStudents.ts              # TanStack Query hooks (list, create, update, delete)
├── components/
│   └── students/
│       ├── StudentsHeader.tsx      # Page title + "+ Add student" button
│       ├── StudentsTable.tsx       # AntD Table, columns, tags, actions & footer
│       └── StudentFormModal.tsx    # Shared modal form for Add & Edit student
├── pages/
│   ├── Students.tsx                # Page container wiring state, hooks & components
│   └── Students.css                # Minimal layout/token-based styles
└── theme.ts                        # Extend with Table/Tag/Button/Input tokens if needed
```

---

## 4. Five-Day Development Plan

### Day 1 — Foundation, Data Modeling, Validation & Mock API Layer

**Goal:** Define the data model, Zod validation schemas, realistic seed data matching Figma, and a swap-ready async service layer wired to TanStack Query.

#### Checklist
- [x] **1.1 Verify baseline app runs cleanly**
  - Run `npm install` (if needed) and `npm run dev` inside `frontend/`.
  - Confirm `/students` renders inside the sidebar layout with no console errors.
- [x] **1.2 Wrap root app with Ant Design `<App>`**
  - Update `frontend/src/main.tsx` to wrap `<BrowserRouter>` inside `<App>` from `antd` so `message` and `modal` hooks inherit theme tokens.
- [x] **1.3 Create Student TypeScript types** (`src/types/student.ts`)
  - Define:
    - `Student`: `{ id: string; name: string; courses: string[]; hasAttendanceRecords: boolean }`
    - `CreateStudentInput`: `{ id: string; name: string }`
    - `UpdateStudentInput`: `{ name: string }`
- [x] **1.4 Create Zod validation schemas** (`src/schemas/studentSchema.ts`)
  - `studentIdSchema`: trimmed, non-empty, matches pattern like `/^S\d{4,}$/i` (or configurable to match backend rules).
  - `studentNameSchema`: trimmed, min 2 chars, max 100 chars.
  - `createStudentSchema` and `updateStudentSchema` for form validation.
  - `studentSchema` and `studentListSchema` for validating API responses.
- [x] **1.5 Create seed data matching Figma** (`src/data/mockStudents.ts`)
  - Add all 9 students visible in the Figma design:
    - `S1001` — Amaya Perera — `['CS101', 'CS205']` — `hasAttendanceRecords: true`
    - `S1002` — Dinesh Kumar — `['CS101', 'CS205']` — `hasAttendanceRecords: true`
    - `S1003` — Fathima Rizna — `['CS101', 'CS205']` — `hasAttendanceRecords: true`
    - `S1004` — Kasun Silva — `['CS101', 'CS205']` — `hasAttendanceRecords: true`
    - `S1005` — Nethmi Fernando — `['CS101', 'CS205']` — `hasAttendanceRecords: true`
    - `S1006` — Ruwan Jayasinghe — `['CS101', 'CS205']` — `hasAttendanceRecords: true`
    - `S1007` — Sanduni Wijeratne — `['CS205']` — `hasAttendanceRecords: true`
    - `S1008` — Tharindu Bandara — `['CS205']` — `hasAttendanceRecords: true`
    - `S1009` — Imran Nazeer — `[]` — `hasAttendanceRecords: false`
- [x] **1.6 Build async mock API module** (`src/api/studentsApi.ts`)
  - Implement `listStudents(search?: string)`, `createStudent(input)`, `updateStudent(id, input)`, `deleteStudent(id)`.
  - Persist data in `localStorage` (with safe fallback to in-memory seed data) and add a small simulated delay (`200–400ms`) so loading states can be tested realistically.
  - Enforce business rules in the mock service:
    - Reject duplicate `id` with a descriptive error.
    - Reject deleting a student with `hasAttendanceRecords === true`.
- [x] **1.7 Create TanStack Query hooks** (`src/hooks/useStudents.ts`)
  - Define query key factory: `studentKeys.all`, `studentKeys.list(search)`.
  - Implement `useStudents(search)`, `useCreateStudent()`, `useUpdateStudent()`, `useDeleteStudent()`.
- [x] **1.8 Review & extend Figma theme tokens** (`src/theme.ts`)
  - Add component tokens if needed to match Figma closely (e.g., `Table` header background, row padding, border radius, `Button` height/radius, `Tag` styling).

#### Day 1 Deliverable / Acceptance Criteria
- TypeScript compiles cleanly with zero errors (`npm run build`).
- All types, Zod schemas, mock API functions, and TanStack Query hooks exist and are ready to consume.
- **Suggested commit:** `feat(students): add types, zod schemas, mock api and query hooks`

---

### Day 2 — Static UI Layout, Header, Search Bar & Data Table

**Goal:** Reproduce the Figma design pixel-for-pixel using Ant Design components and static/initial data before wiring mutations.

#### Checklist
- [x] **2.1 Build `StudentsHeader` component** (`src/components/students/StudentsHeader.tsx`)
  - Flex container with `justify-content: space-between`, `align-items: center`.
  - Left: `<Typography.Title level={1}>Students</Typography.Title>`.
  - Right: `<Button type="primary" icon={<PlusOutlined />} size="large">Add student</Button>` (or match Figma height, typically `38–40px`).
- [x] **2.2 Add Search Bar**
  - Place `<Input.Search placeholder="Name or ID" allowClear />` directly below the page header with comfortable vertical spacing (`16–20px` above the table).
  - Set max width (~`320px`) on desktop to match the Figma proportions.
- [x] **2.3 Build `StudentsTable` component** (`src/components/students/StudentsTable.tsx`)
  - Configure `<Table<Student> rowKey="id" />` wrapped in a white rounded card container with subtle border matching `var(--ant-color-split)`.
  - Configure the 4 columns:
    1. **Student ID** (`dataIndex: 'id'`): plain text, sortable indicator visible.
    2. **Name** (`dataIndex: 'name'`): render inside `<Typography.Text strong>` to match Figma's bold names, sortable indicator visible.
    3. **Courses** (`dataIndex: 'courses'`):
       - If `courses.length > 0`: render `<Space size={[6, 6]} wrap>` of neutral `<Tag>` pills (`CS101`, `CS205`) with subtle grey background and borderless/light border look matching Figma.
       - If `courses.length === 0`: render a blue ``<Link to={`/enrollment?studentId=${record.id}`}>Enroll in a course</Link>``.
    4. **Actions**:
       - `<Space size={8}>` containing:
         - Outlined `<Button icon={<EditOutlined />}>Edit</Button>`.
         - Delete button:
           - When `hasAttendanceRecords === false`: `<Button danger icon={<DeleteOutlined />}>Delete</Button>` (red border + red text + red icon, matching `S1009`).
           - When `hasAttendanceRecords === true`: `<Button icon={<DeleteOutlined />} disabled>Delete</Button>` (greyed out, matching `S1001`–`S1008`).
- [x] **2.4 Add Table Footer Note**
  - Use the Table `footer` prop to render:
    ```tsx
    footer={() => (
      <Typography.Text type="secondary">
        A student with attendance records cannot be deleted.
      </Typography.Text>
    )}
    ```
  - Style the footer background to white (`#ffffff`) with a subtle top divider so it matches the Figma card seamlessly.
- [x] **2.5 Assemble layout in `src/pages/Students.tsx` + `src/pages/Students.css`**
  - Compose `StudentsHeader`, `Input.Search`, and `StudentsTable` with clean vertical rhythm matching `AppLayout.css` padding (`24px 32px`).
  - Use CSS custom properties (`var(--ant-color-split)`, `var(--ant-color-bg-container)`, etc.) rather than hardcoded duplicate hex colors wherever possible.
  - Ensure `pagination={false}` (or `pagination={{ hideOnSinglePage: true, pageSize: 10 }}`) so no extra pagination bar clutters the 9-row Figma layout.

#### Day 2 Deliverable / Acceptance Criteria
- `/students` visually matches the Figma screenshot side-by-side: header, primary button, search box, 9 rows, course tags, `"Enroll in a course"` link on `S1009`, disabled vs. red danger Delete buttons, and footer note.
- No visual regressions in the sidebar or other routes.
- **Suggested commit:** `feat(students): implement static page layout and antd table UI`

---

### Day 3 — Search Filtering, Sorting, Navigation & Async UI States

**Goal:** Connect the UI to TanStack Query hooks and make search, sorting, links, tooltips, and loading/error/empty states fully functional.

#### Checklist
- [ ] **3.1 Connect `useStudents` hook**
  - Replace direct seed imports in `Students.tsx` with `const { data, isLoading, isFetching, isError, error, refetch } = useStudents(debouncedSearch)`.
  - Pass `loading={isLoading || isFetching}` (or keep previous data with `placeholderData: keepPreviousData` in TanStack Query so the table doesn't flash blank while typing).
- [ ] **3.2 Implement Search Filtering**
  - Support both:
    - Live debounced search (~`250–300ms`) as the user types.
    - Immediate search when pressing Enter or clicking the search icon button (`onSearch`).
    - Clear button resetting filter immediately (`allowClear`).
  - Verify filtering matches both **Student ID** (e.g., `S1004`, `s100`) and **Name** (e.g., `amaya`, `silva`), case-insensitively.
- [ ] **3.3 Implement Column Sorting**
  - **Student ID** sorter: natural/alphanumeric comparison (`a.id.localeCompare(b.id, undefined, { numeric: true })`) so `S1002` always sorts before `S1010`.
  - **Name** sorter: locale-aware comparison (`a.name.localeCompare(b.name)`).
  - Verify ascending → descending → reset cycle works smoothly.
- [ ] **3.4 Wire `"Enroll in a course"` Link**
  - Ensure clicking `"Enroll in a course"` on `S1009 Imran Nazeer` navigates via React Router to `/enrollment?studentId=S1009`.
  - (Optional note for teammates: `Enrollment.tsx` can read `useSearchParams()` later to pre-select that student.)
- [ ] **3.5 Add Helpful Tooltips for Disabled Delete**
  - Wrap disabled Delete buttons in `<Tooltip title="A student with attendance records cannot be deleted.">` around a focusable/hoverable `<span>` wrapper (Ant Design requires a wrapper span so tooltips trigger reliably on disabled buttons).
- [ ] **3.6 Handle Loading, Error, and Empty States**
  - **Loading:** AntD Table loading overlay / skeleton on initial load.
  - **Error:** Show `<Alert type="error" showIcon message="Failed to load students" action={<Button onClick={() => refetch()}>Retry</Button>} />`.
  - **Empty (no search results):** `<Empty description={`No students match "${search}"`} />` with a `"Clear search"` button.
  - **Empty (no students at all):** `<Empty description="No students yet" />` with an `"Add student"` button.

#### Day 3 Deliverable / Acceptance Criteria
- Searching by Name or ID filters smoothly without flickering.
- Sorting works on both `Student ID` and `Name`.
- Clicking `"Enroll in a course"` navigates to `/enrollment?studentId=S1009`.
- Hovering a disabled Delete button explains why it is disabled.
- Loading, error, and empty states are manually verified.
- **Suggested commit:** `feat(students): wire query data, search, sorting and async states`

---

### Day 4 — Full CRUD Flows (Add, Edit & Delete Modals)

**Goal:** Implement creating, editing, and deleting students with strong client-side validation, confirmation dialogs, and user feedback.

#### Checklist
- [ ] **4.1 Build reusable `StudentFormModal`** (`src/components/students/StudentFormModal.tsx`)
  - Support two modes: `mode: 'create' | 'edit'`.
  - Use Ant Design `<Modal open={open} onCancel={onClose} destroyOnHidden />` with `<Form layout="vertical">`.
  - Fields:
    - **Student ID**:
      - Editable & required in `create` mode (e.g., placeholder `"e.g. S1010"`).
      - Disabled/read-only in `edit` mode (prevents breaking enrollment/attendance foreign keys).
    - **Full Name**:
      - Required, trimmed, validated against `studentNameSchema`.
  - Connect Zod validation cleanly to AntD `Form.Item` rules (helper validator calling `schema.safeParse(value)`).
  - Pre-fill form fields when switching to `edit` mode and reset cleanly when closing.
- [ ] **4.2 Wire `"Add student"` Flow**
  - Clicking `+ Add student` opens `StudentFormModal` in `create` mode.
  - Submitting calls `useCreateStudent()` mutation:
    - Shows loading spinner on the modal OK button (`confirmLoading={mutation.isPending}`).
    - On success: invalidates `studentKeys.all`, closes modal, shows `message.success('Student added successfully')`.
    - On duplicate ID / API error: keeps modal open and shows inline field error or `message.error(...)`.
- [ ] **4.3 Wire `"Edit"` Flow**
  - Clicking `Edit` on any row stores `editingStudent` in state and opens `StudentFormModal` in `edit` mode.
  - Submitting calls `useUpdateStudent()` mutation:
    - Shows `confirmLoading` state.
    - On success: invalidates `studentKeys.all`, closes modal, shows `message.success('Student updated successfully')`.
    - On error: displays clear error feedback without losing user input.
- [ ] **4.4 Wire `"Delete"` Confirmation Flow**
  - Only enabled when `hasAttendanceRecords === false`.
  - Use `<Popconfirm>` (or `modal.confirm()` via `App.useApp()`):
    - Title: `"Delete student?"`
    - Description: `"Are you sure you want to delete Imran Nazeer (S1009)? This action cannot be undone."`
    - Confirm button: `okText="Delete"`, `okButtonProps={{ danger: true, loading: deleteMutation.isPending }}`.
    - Cancel button: `cancelText="Cancel"`.
  - On confirm: calls `useDeleteStudent()`, invalidates `studentKeys.all`, shows `message.success('Student deleted successfully')`.
- [ ] **4.5 Verify Edge Cases**
  - Adding a student with an existing ID (e.g., `S1001`) shows a duplicate error.
  - Adding a new student (e.g., `S1010`) shows them immediately with `"Enroll in a course"` link and an **enabled** Delete button.
  - Editing a student with leading/trailing spaces trims input cleanly.
  - Refreshing the browser preserves mock CRUD changes (via `localStorage`).

#### Day 4 Deliverable / Acceptance Criteria
- Users can add, edit, and delete students end-to-end with validation and clear feedback.
- Students with attendance records cannot be deleted through the UI or the API service.
- All modals open, validate, submit, cancel, and reset cleanly.
- **Suggested commit:** `feat(students): add create, edit and delete student workflows`

---

### Day 5 — Visual Polish, Accessibility, Responsiveness & Final QA

**Goal:** Compare side-by-side against Figma, ensure accessibility & responsive behavior, pass lint/build checks, and prepare for backend integration.

#### Checklist
- [ ] **5.1 Visual QA against Figma**
  - Check font family (`Inter Variable`), sizes, and weights (title `24px`, names bold, header labels semibold).
  - Check colors match `theme.ts` tokens (`#0958d9` primary, `#1f1f1f` text, `#f0f0f0` borders, `#f5f5f5` page background, danger red).
  - Check alignment and spacing:
    - Top padding & horizontal padding match `AppLayout.css`.
    - Gap between header, search input, and table card is balanced.
    - Action buttons sit neatly on one line (`white-space: nowrap`).
    - Table footer border and text color match the muted Figma look.
- [ ] **5.2 Responsive Behavior**
  - Add `scroll={{ x: 'max-content' }}` on `<Table>` so smaller screens scroll horizontally without crushing columns or wrapping button text awkwardly.
  - Test at `1440px`, `1280px`, `1024px`, and `768px` widths.
  - Ensure `StudentsHeader` wraps cleanly on very narrow viewports (`flex-wrap: wrap; gap: 12px`).
- [ ] **5.3 Accessibility & Keyboard Navigation**
  - Add clear `aria-label`s to per-row action buttons (e.g., `aria-label="Edit Amaya Perera"`, `aria-label="Delete Imran Nazeer"`).
  - Add `aria-label="Search students by name or ID"` to the search input.
  - Verify full keyboard navigation: `Tab` through `+ Add student`, search input, column sort headers, `"Enroll in a course"` link, Edit/Delete buttons, and modal controls (`Enter` submits, `Esc` closes).
  - Confirm visible focus outlines work nicely (consistent with `AppLayout.css`).
- [ ] **5.4 Code Quality & Automated Checks**
  - Run from `frontend/`:
    ```powershell
    npm run lint
    npm run build
    ```
  - Fix any ESLint warnings/errors, unused imports, or TypeScript strict errors (`tsc -b`).
  - Run `npm run preview` and smoke-test the production bundle in the browser.
- [ ] **5.5 Manual End-to-End QA Matrix**
  - [ ] Initial load displays all 9 Figma students with correct course tags and button states.
  - [ ] Search by exact ID (`S1005`), partial ID (`100`), exact name, partial lowercase name (`perera`), and non-matching text.
  - [ ] Clear search restores full list.
  - [ ] Sort `Student ID` asc/desc and `Name` asc/desc.
  - [ ] `"Enroll in a course"` opens `/enrollment?studentId=S1009`.
  - [ ] Create valid student (`S1010`), reject invalid/duplicate ID.
  - [ ] Edit student name (`S1003`).
  - [ ] Confirm Delete is disabled with tooltip on `S1001`–`S1008`.
  - [ ] Delete `S1009` via confirmation dialog and verify toast + row removal.
  - [ ] No errors or warnings in browser DevTools Console.
- [ ] **5.6 Handoff / Reset Note**
  - Document any backend assumptions and verify removing/resetting `localStorage` key restores the clean seed state if testing.

#### Day 5 Deliverable / Acceptance Criteria
- Pixel-faithful, accessible, responsive Students page.
- `npm run lint` and `npm run build` pass with zero errors.
- Ready for code review / pull request and Django API integration.
- **Suggested commit:** `chore(students): polish styling, accessibility and responsive layout`

---

## 5. Future Django Backend Integration Contract

When the backend endpoints are ready in `backend/`, update only `frontend/src/api/studentsApi.ts` to call these endpoints (example REST contract):

| Method | Endpoint | Request Body / Params | Response |
| --- | --- | --- | --- |
| `GET` | `/api/students/?search=` | Optional `search` query param | `Student[]` |
| `POST` | `/api/students/` | `{ id: string, name: string }` | `201 Created` (`Student`) |
| `PATCH` | `/api/students/:id/` | `{ name: string }` | `200 OK` (`Student`) |
| `DELETE` | `/api/students/:id/` | — | `204 No Content` (`409 Conflict` if student has attendance records) |

Expected `Student` JSON shape:

```json
{
  "id": "S1001",
  "name": "Amaya Perera",
  "courses": ["CS101", "CS205"],
  "hasAttendanceRecords": true
}
```

> **Tip:** Add a dev proxy in `frontend/vite.config.ts` (`server.proxy['/api']`) pointing to the Django server (e.g., `http://127.0.0.1:8000`) to avoid CORS issues during local development.

---

## 6. Daily Progress Summary

| Day | Focus Area | Primary Output |
| --- | --- | --- |
| **Day 1** | Foundation & Data Layer | Types, Zod schemas, Figma seed data, mock API, TanStack Query hooks |
| **Day 2** | Static UI & Layout | Header, search bar, AntD table matching Figma design & footer note |
| **Day 3** | Interactivity & States | Live search, sorting, enrollment link, tooltips, loading/error/empty states |
| **Day 4** | CRUD Workflows | Add/Edit modal with validation, Delete confirmation, toast feedback |
| **Day 5** | Polish & Verification | Visual QA, responsive layout, accessibility, `lint` & `build` sign-off |
