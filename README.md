# Relentless Tool

A web app for event teams to collect and review client menu selections and submit finalized selections to Tripleseat.

**Partner:** Relentless Restaurant Consulting  · **Partner's role:** Owner
**Team:** Solo · **Course:** CMP 464/343 Product 2 · **Last updated:** Dec 17, 2026
**Live demo:** [menu-tool-dev.vercel.app](https://menu-tool-dev.vercel.app)

---

## 1. About the Partner

A New York–based hospitality consulting business owned by John Doe, specializing in the planning and coordination of private and corporate events. These include rehearsal dinners, birthday celebrations, corporate dinners, cocktail receptions, and weddings.

In his role as Director of Events at Brass Restaurant, John oversees a team that uses Tripleseat to manage event details and coordinate planning. He is looking to streamline how client menu selections are collected, reviewed, and transferred into event records.

---

## 2. Discovery Log

### Conversation #1 · Nov 24, 2026 · text message · with owner and team
- **Their goals:** "We would love a tool for menu purposes where we can send clients a form to make their selections and submit them back to us. Ideally, it would integrate with their event in TripleSeat."
- **How the work happens today:** Inquiries are received through Tripleseat. The team emails menu options to clients, who reply with their selections. Staff then manually review the responses and enter the selected menu items into Tripleseat.
- **Pain points:**
  - Back-and-forth emails make it difficult to collect and confirm menu selections efficiently.
  - Clients submit selections in different formats, requiring staff to manually interpret and reconcile responses.
  - Staff manually update menu selections in Tripleseat, adding time and repetitive work to the process.
- **Tools they use now:** Tripleseat and email.
- **What they've tried / wish existed:** The team has tried Tripleseat's Direct Booking service. However, the service has been less effective because its emails are flagged as spam, making it harder to reach clients reliably.
- **Best quote:** "Functionality is the most important thing, who cares how it looks". This highlights the partner's priority: Practical functionality and efficiency are more important than visual design.

### Conversation #2 · Nov 25 2026 · Proposed Solution
After discussing the team's needs with the owner and staff, I presented a proposed solution and workflow for the partner's review and approval before beginning development.

**Problem Heard:**
When an event is booked, menu selections are sent to a client by email. The client replies with their selections, and a team member reviews the response and manually enters the selected items into Tripleseat.

**Proposed Tool:**
A simple, web-based application integrated with Tripleseat and Google Forms to streamline menu selection, reduce manual menu creation, and improve accuracy.

**Current implementation:**
- Team access: A team member enters the shared PIN to access private tool.
- Form setup: A team member enters the Tripleseat event ID, uploads an Excel workbook or selects a saved template, then reviews and edits the menu items.
- Form sharing: The app creates a public Google Form and provides a shareable client link.
- Response review and submission: Google Forms stores client responses. A team member reviews them in the app and manually clicks **Send to Tripleseat** for each response; submissions are not sent automatically when a client submits the form.

**Out of Scope for the MVP:**
- Functionality unrelated to collecting and managing client menu selections.

**What I Needed to Get Started:**
- Tripleseat API credentials
- A test event
- Sample menus

## 3. Workflow Map (before the app)

```mermaid
flowchart TD
  A["Event booked in Tripleseat"] --> B["Coordinator emails menu options to Client 🔁"]
  B --> C["Client replies by email / marked-up PDF 🕳️"]
  C --> D["Team chases missing or unclear picks 🔴"]
  D --> E["Team manually edits Tripleseat menu/BEO ❌🔁"]
```

---

## 4. Problem Statement

When collecting menu selections from clients for an event, responses are typically received via email, often with highlighted menu items, shortened item names, or crossed-out options indicating what clients do not want. This makes it difficult for the partner to determine exactly which items clients have selected and match those selections to the full menu already configured in Tripleseat.

The partner needs a standardized menu selection form where clients can easily select their preferred menu items and provide dietary information. The current MVP lets staff manually send those selections to the corresponding Tripleseat event; automatic transfer when a client submits the form is not implemented.

The owner will know the problem is solved when collecting, reviewing, and reconciling client menu selections becomes a consistent, clear, and accurate process.

---

## 5. Existing vs Desired Solutions

| Area | Before the app | Desired | Gap |
|---|---|---|---|
| Send menu to client | PDF attached to an email | A link with the event's menu as checkboxes | No structured form |
| Collecting choices | Free-form email/phone replies | One submission with exact item names | Response are inconsistent |
| Updating Menu | Coordinator edits a event menu to match the client selections | Items written to the event menu automatically | Manual re-entry |

**Solution type: A Mix**

A custom tool that allows team members to create Google Forms with shareable links, review client submissions, and transfer finalized menu selections to the corresponding Tripleseat event.

This approach is a good fit because it streamlines the existing menu selection process by integrating Google Forms with Tripleseat. It simplifies the collection and review of client preferences while helping staff maintain accurate and up-to-date event menus.

---

## 6. Features & Benefits

| Feature (what it does) | Benefit for the partner | Status |
|---|---|---|
| Menu form builder | Staff upload an Excel workbook or select a saved template, then review and edit the menu items | MVP |
| Public Google Form | Creates a shareable form for each event; clients submit their menu choices and contact details | MVP |
| Response review | Reads Google Forms responses live in the team app | MVP |
| PIN access | A shared team PIN gates team pages and APIs; team members can log out | MVP |
| Package-based section routing | Routes compatible nested package menus to the applicable menu sections; choice counts are shown but not enforced | Later |
| Manual Tripleseat submission | Staff review and send each response to the corresponding Tripleseat event | Later |
| Automatic Tripleseat submission | Sends selections to Tripleseat automatically when a client submits a form | Later |

**Implemented MVP:**
- Create forms from Excel workbooks or saved templates and review/edit the imported menu items.
- Create public Google Forms and share their client links.
- Review responses in the app; response data is read from Google Forms.
- Protect team pages and APIs with the shared PIN; rate-limit failed login attempts and allow team members to log out.

**Planned / Later:**
- Manually send an individual response to Tripleseat and view its send status.
- Automatic Tripleseat submission when a client submits a Google Form.
- Package-Based Menu Selection Form

**Not doing:**
- Event booking or reservation management.
- Payment processing.
- Automated email notifications or follow-up emails.

---

## 7. Tech Stack & Architecture

### Surface
- **Surface:** A browser-based Next.js application for the team, with public Google Forms for clients.
- **Access control:** When both `TEAM_PIN` and a non-placeholder `SESSION_SECRET` are set, a shared PIN protects the home page (`/`), `/team/*`, `/api/team/*`, and `/api/tripleseat/connect` with an HTTP-only session cookie. If either is unset, these routes are accessible without the PIN. Login attempts are rate-limited; there are no individual user accounts.
- **Why:** Team members create forms, review responses, and manually submit finalized selections to Tripleseat. Clients use a shareable Google Forms link without accessing the team app.

### Stack
| Piece | Choice | Why |
|---|---|---|
| Runtime and framework | Node.js 24, Next.js 15, React 19, TypeScript | One application serves the team UI and API routes |
| Styling | Tailwind CSS 4 | Provides utility-based styling for the team interface |
| Back end / menu parsing | Node.js APIs, Excel parsing (`xlsx`) | Staff routes are protected by the shared PIN; imported items can be reviewed before form creation |
| Data | libSQL (SQLite locally, Turso when deployed) | Stores templates, form metadata and menu items, Tripleseat connection tokens, and Tripleseat send status. Google Forms stores current client responses |
| Integrations / APIs | Google Forms/Drive (OAuth), Tripleseat REST API (OAuth 2.0) | Creates and shares forms, reads responses, and sends selections to Tripleseat when staff request it |
| Hosting | Vercel, local Next.js development | Supports the hosted app and local development |
| Testing / quality | Node.js tests, ESLint | Tests menu parsing, database behavior, and Google Forms logic; checks code style |

### Architecture
1. A team member enters the shared PIN, then enters the Tripleseat event ID, uploads an Excel workbook or chooses a saved template, and reviews the menu items.
2. The app creates and shares a public Google Form, then stores the event ID, responder URL, and menu items in SQLite or Turso.
3. Clients submit responses to Google Forms. The team response page fetches those responses from the Forms API when opened.
4. A team member manually clicks **Send to Tripleseat** for a response. The app matches answers to menu items, calls the Tripleseat API, and records the result.

```mermaid
flowchart LR
  Staff["Events team"] -->|Shared PIN| Login["/team/login"]
  Login -->|httpOnly session cookie| Gate
  Gate["Middleware protects team routes and Tripleseat connect"] -.-> Builder["Next.js form builder"]
  Gate -.-> Review["Team event response page"]
  Staff -->|Event ID + Excel workbook or template| Builder
  Builder -->|Excel upload| Parse["Excel parsing route"]
  Parse --> Builder
  Builder -->|Create form| FormsRoute["/api/team/forms"]
  FormsRoute -->|Forms API + Drive API| GoogleAPI["Google APIs"]
  GoogleAPI -->|Create and share| GoogleForm["Public Google Form"]
  FormsRoute --> DB[("SQLite locally / Turso when configured")]
  Guest["Guest"] -->|Menu responses| GoogleForm
  Review -->|Fetch responses| GoogleAPI
  Staff -->|Manual send| SendRoute["Tripleseat response route"]
  SendRoute -->|OAuth 2.0 REST API| Tripleseat["Tripleseat event"]
  SendRoute --> DB
```

---

## 8. Solution Brief

The events team needs a more efficient way to collect client menu selections and add finalized choices to the corresponding Tripleseat event. The application allows team members to sign in using a shared PIN, create menu forms from an Excel workbook or saved template, review the menu items, and generate a shareable Google Form link for clients.

Google Forms collects and stores client responses, which team members can review within the application before manually transferring finalized selections to Tripleseat. This process reduces repetitive data entry while keeping a team member involved in reviewing and approving each submission.

Automatic transfer of client selections to Tripleseat upon form submission is planned for a future version but is not currently implemented.

---

## 9. Partner Feedback

**Date and format:** Dec 8, 2026 (phone)

- "I like that clients can just open a link, select their menu items, and submit everything without having to go back and forth over email. This will makes the process."

- "Since Tripleseat denied the request, I think we need to leave that be at this point, especially with me leaving the company." 

**What worked:**
- Clients can easily access a public Google Form, select their preferred menu items, and submit their responses without needing access to the team app.

- Using a structured menu template produced more consistent results and made the form creation process easier.

**What didn't / was confusing:**
- In an earlier prototype, PDF uploads needed a clear and consistent format. PDF import has since been removed; the current app accepts Excel workbooks or saved templates.

- An earlier Vercel deployment required sign-in for app-hosted links, which complicated sharing. Current client response links lead directly to public Google Forms.

**What they'd want next (at the time of feedback):**
- Direct submission of finalized menu selections to Tripleseat has since been implemented as a staff-triggered action. Automatically sending on form submission remains planned.

---

## 10. What We Learned

I had limited experience integrating APIs into an application. To better understand the integration process, I reviewed official documentation and used AI tools to explain unfamiliar concepts, troubleshoot issues, and fill gaps in my technical knowledge.

I also learned the importance of asking specific, well-thought-out questions and seeking clarification when requirements are unclear. Since people are often busy and have limited time to respond, it is important to ask focused questions that get straight to the point. Clear communication helps prevent misunderstandings, keeps everyone aligned, and ensures that the final solution addresses the partner's actual needs.

**What I'd Do Differently:** 

I would spend more time understanding the technical limitations of the APIs being integrated before beginning development, particularly their access requirements and the process for obtaining expanded permissions.

According to Tripleseat, the proposed integration presents potential risks to the accuracy and consistency of its data. As a result, my request for expanded API access to the Menu resource was denied. While obtaining Google API access was relatively straightforward, navigating Tripleseat's API requirements proved much more challenging.

Understanding different API's capabilities, access restrictions, and data management requirements would have helped establish a safer and more reliable development approach.
