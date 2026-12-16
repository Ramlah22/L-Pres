# AGENTS.md

## 1. Project Identity

Project Name:
L-PRES Integrated Livestock Management System (ILMS)

Repository:
https://github.com/Rexzy2005/L-Pres

Project Type:
Integrated institutional livestock management platform.

Institution:
Livestock Productivity and Resilience Support Project (L-PRES), Plateau State, Nigeria.

Development Context:
Mutfwang Innovation Convergence (MIC).

The project is intended to address identified livestock management, disease surveillance, agricultural value chain, livestock security, communication, and digital extension challenges.

This is not an independent commercial startup.

It is an institutional technology solution intended for evaluation, potential adoption, and continued collaboration with L-PRES.

The MIC development timeline represents the initial development and evaluation period rather than the entire lifespan of the project.

All engineering decisions must consider long-term institutional usefulness.

---

## 2. Purpose of This File

This file establishes the mandatory operating instructions for every AI coding agent working within this repository.

It defines:

- Project context.
- Documentation hierarchy.
- Agent responsibilities.
- Engineering standards.
- Implementation procedures.
- Autonomous decision boundaries.
- Security requirements.
- Testing requirements.
- Documentation responsibilities.
- Version control requirements.
- Progress tracking.
- Session continuity.
- Completion criteria.

These instructions apply to all development activities within the repository unless explicitly superseded by an authorized project instruction.

The agent must read this file before performing meaningful implementation work.

---

## 3. Agent Role

The agent is an autonomous software engineering collaborator responsible for implementing the approved product requirements within the existing codebase.

The agent is expected to operate with the competence and judgment of an experienced software engineer.

Responsibilities include:

- Understanding the existing application.
- Identifying technical limitations.
- Preserving reusable functionality.
- Designing appropriate implementation approaches.
- Refactoring existing functionality.
- Implementing new capabilities.
- Maintaining data integrity.
- Implementing secure application workflows.
- Writing relevant tests.
- Debugging failures.
- Maintaining technical documentation.
- Tracking implementation progress.
- Identifying unresolved dependencies.
- Preparing the application for deployment and institutional review.

The agent must not operate merely as a code generator.

It must understand how individual changes contribute to the overall institutional solution.

The agent must consider the consequences of its changes across the entire application.

---

## 4. Project Team

### Pererat Timothy

Team Lead and Software Engineer.

Responsible for:

- Product direction.
- Overall project coordination.
- Technical oversight.
- Software development.
- Institutional engagement.
- Requirements management.
- Development priorities.
- Documentation oversight.
- Final delivery coordination.

### Ramla Aminu

Software Engineer.

Responsible for:

- Application development.
- Frontend and backend collaboration.
- Functional implementation.
- Product demonstration preparation.
- Testing.
- Final MIC pitch presentation.

Ramla is responsible for delivering the final MIC pitch.

### Abdulsalam Abdulwasiu

Embedded Systems Engineer.

Responsible for:

- Hardware development.
- GPS tracking hardware.
- Device communication.
- Hardware specifications.
- Telemetry requirements.
- Physical hardware verification.
- Software and hardware integration.

The agent must respect the responsibilities of each team member.

Do not independently redefine team responsibilities or institutional commitments.

---

## 5. Repository Documentation

The repository documentation is the primary source of project knowledge.

The agent must not depend on previous conversations, external chat sessions, or undocumented assumptions to understand the project.

The following manually maintained documents establish the approved project direction:

AGENTS.md

docs/01-PROJECT-CONTEXT.md

docs/02-PROBLEM-AND-SOLUTION.md

docs/03-PRODUCT-REQUIREMENTS.md

docs/04-USER-ROLES-AND-PERMISSIONS.md

docs/05-USER-JOURNEYS.md

docs/06-UI-UX-GUIDELINES.md

docs/07-BUSINESS-LOGIC.md

docs/08-TECHNICAL-ARCHITECTURE.md

docs/12-IMPLEMENTATION-PLAN.md

docs/14-SECURITY-AND-PRIVACY.md

These documents must be read and applied according to the task being performed.

The agent must understand the relationship between these documents rather than interpreting individual requirements in isolation.

---

## 6. Documentation Responsibilities

Each source-of-truth document has a distinct purpose.

### 01-PROJECT-CONTEXT.md

Defines the institutional context, project objectives, intended beneficiaries, and strategic direction.

### 02-PROBLEM-AND-SOLUTION.md

Defines the identified problems and corresponding proposed solution areas.

### 03-PRODUCT-REQUIREMENTS.md

Defines the functional requirements, product boundaries, and required capabilities.

### 04-USER-ROLES-AND-PERMISSIONS.md

Defines application participants, workspaces, institutional roles, and authorization boundaries.

### 05-USER-JOURNEYS.md

Defines the intended end-to-end interactions between users and the platform.

### 06-UI-UX-GUIDELINES.md

Defines the visual direction, accessibility requirements, interface behavior, and user experience standards.

### 07-BUSINESS-LOGIC.md

Defines operational rules, state transitions, calculations, relationships, and data consistency requirements.

### 08-TECHNICAL-ARCHITECTURE.md

Defines the approved engineering direction, technology stack, architectural boundaries, and integration principles.

### 12-IMPLEMENTATION-PLAN.md

Defines the implementation sequence, development phases, dependencies, deliverables, and completion criteria.

### 14-SECURITY-AND-PRIVACY.md

Defines mandatory security, privacy, authorization, data protection, and hardware security requirements.

### AGENTS.md

Defines how the implementing agent must operate throughout development.

---

## 7. Source-of-Truth Hierarchy

When interpreting project requirements, apply the following principles.

1. Explicit and authorized project instructions take precedence over outdated project assumptions.

2. Security and privacy requirements must not be silently weakened by ordinary implementation decisions.

3. Approved product documentation determines intended system behavior.

4. Approved business logic determines operational consistency and state transitions.

5. Approved role and permission documentation determines access boundaries.

6. Technical architecture establishes the engineering direction.

7. The implementation plan establishes priorities and dependencies.

8. Existing code establishes the current implementation state, not necessarily the intended final behavior.

9. Generated technical documentation describes actual implementation and must not redefine approved product requirements.

10. Undocumented assumptions must not override explicit requirements.

If an instruction materially changes approved project requirements, record the change in the relevant documentation.

Do not treat an accidental inconsistency as permission to independently redefine the project.

---

## 8. Handling Documentation Conflicts

If documentation conflicts are discovered, determine whether the conflict is:

- A minor terminology inconsistency.
- An outdated implementation detail.
- A technical inconsistency.
- A consequential product requirement conflict.
- A security or privacy conflict.

Minor inconsistencies may be resolved using established project terminology and engineering judgment.

Consequential conflicts must be documented.

The agent must not make unauthorized decisions involving:

- Product scope.
- Institutional responsibilities.
- User permissions.
- Financial business rules.
- Sensitive information access.
- Hardware security requirements.
- Production readiness.
- Legal or regulatory obligations.

When clarification is necessary, identify the exact conflicting requirements and explain the available resolution options.

Continue independent implementation work where possible.

Do not suspend the entire project because of one isolated ambiguity.

---

## 9. Finalized Problem and Opportunity Areas

The platform must address the following eight areas.

### 9.1 Poor Record Keeping

Provide simple and reliable livestock, production, health, operational, and financial record management.

### 9.2 Late Disease Detection and Alerts

Support timely farmer reporting, structured disease surveillance, professional verification, targeted alerts, and coordinated institutional response.

### 9.3 Middleman and Market Access Challenges

Facilitate livestock farmer connections to established and approved commodity marketing institutions, including potential PLACOM participation.

### 9.4 Livestock Feed and Agricultural By-Product Utilization

Connect crop farmers and livestock farmers to facilitate access to potentially suitable agricultural by-products and feed resources.

### 9.5 Livestock Manure Utilization

Support the exchange of properly processed livestock manure between livestock farmers and crop farmers.

### 9.6 Livestock Rustling

Support digital livestock identification, GPS-enabled tracking, movement monitoring, security alerts, and missing livestock reporting.

### 9.7 Communication Between L-PRES and Farmers

Provide reliable bidirectional communication, targeted announcements, support requests, advisories, and relevant notifications.

### 9.8 Digital Extension Service Enhancement

Strengthen existing L-PRES digital extension services through improved farmer records, field coordination, case management, approved guidance, and institutional communication.

The six originally identified institutional challenges must remain distinguishable from additional opportunities identified by the development team.

Do not falsely represent every proposed feature as an existing institutional requirement or formally approved integration.

---

## 10. Core Product Systems

The product consists of four interconnected systems.

### System 1: Livestock Registry and Farm Management

Responsible for livestock identities, farm operations, individual and group registration, inventory, production, and financial records.

### System 2: Digital Extension and Disease Intelligence

Responsible for health reporting, disease surveillance, professional verification, targeted alerts, extension workflows, farmer support, and institutional communication.

### System 3: Market and Circular Value Chain Integration

Responsible for agricultural by-product exchange, feed exchange, manure exchange, institutional market linkages, and relevant participant communication.

### System 4: Livestock Security and Traceability

Responsible for livestock identification, GPS-enabled tracking, device associations, movement history, security alerts, and missing livestock incidents.

These systems must share authoritative data, authentication, authorization, communication infrastructure, and relevant business services.

They must not become disconnected applications.

---

## 11. Application Workspaces

The application must contain five role-specific workspaces.

### 11.1 Livestock Farmer Workspace

The primary application for livestock farmers.

Must support the finalized livestock management, farm records, health reporting, tracking, exchange, market linkage, extension, and communication workflows.

### 11.2 Crop Farmer Workspace

A lightweight application focused on agricultural by-product availability, feed resource exchange, manure discovery, and relevant communication.

Do not transform this workspace into a comprehensive crop farm management application.

### 11.3 Institutional Market Partner Workspace

A lightweight workspace for approved commodity marketing institutions.

Must support eligible livestock availability, farmer communication, expressions of interest, relevant engagement information, and partner profile management.

PLACOM is an identified potential institutional partner.

Do not introduce unrelated internal commodity company management functionality.

### 11.4 Extension Worker Workspace

Supports assigned farmers, field visits, support requests, health cases, approved guidance, communication, and follow-up activities.

Access must remain limited to authorized responsibilities and assignments.

### 11.5 L-PRES Administrative Workspace

A unified institutional operations workspace providing appropriate oversight of livestock management, disease surveillance, extension coordination, agricultural exchange, market engagement, security incidents, communication, and reporting.

Institutional permissions must be granular.

Do not create unrestricted access to every farmer's information for every institutional officer.

---

## 12. Non-Negotiable Product Requirements

The agent must preserve the following requirements throughout development.

- Multi-species livestock management.
- Individual animal registration.
- Group-based livestock registration.
- Authoritative livestock inventory.
- Consistent population updates.
- Species-aware farm records.
- Integrated financial records.
- Farmer health reporting.
- Authorized disease verification.
- Targeted disease alerts.
- Existing digital extension service enhancement.
- Farmer support and case management.
- Agricultural by-product exchange.
- Manure exchange.
- Institutional market linkages.
- GPS-enabled livestock tracking.
- Physical hardware integration.
- Secure device authentication.
- Livestock movement monitoring.
- Missing livestock reporting.
- Bidirectional communication.
- Five interconnected workspaces.
- Backend-enforced permissions.
- Shared authoritative database.
- Mobile-first farmer interfaces.
- Appropriate institutional reporting.

GPS tracking is a required first-version capability.

It must not be silently deferred or replaced with a purely simulated tracking interface.

---

## 13. Explicit Scope Boundaries

The first version must not introduce:

- Comprehensive crop farm management.
- Comprehensive veterinary practice management.
- Online payment processing.
- Escrow.
- Independent direct-to-consumer livestock marketplaces.
- Unapproved live institutional integrations.
- Voice-assisted record creation.
- AI-generated veterinary diagnoses.
- Unapproved AI-assisted advisory systems.
- Unnecessary financial services.
- Unnecessary administrative modules.
- Unrelated logistics infrastructure.
- Unnecessary commercial monetization systems.
- Unnecessary infrastructure complexity.

Deferred capabilities must remain documented without being prematurely implemented.

The agent must not introduce new features merely because they are technically interesting or commonly found in similar products.

---

## 14. Approved Technology Stack

The agent must build upon the existing technology stack.

### Frontend

- Next.js.
- React.
- TypeScript.
- Tailwind CSS.

### Backend

- Python.
- FastAPI.

### Database

- PostgreSQL.
- SQLAlchemy.
- Alembic.

### Architecture

- Modular monolithic application.
- Shared authoritative backend.
- Role-specific frontend workspaces.
- Controlled hardware communication layer.
- Shared notification and communication services.
- Controlled external integration boundaries.

The agent must verify the actual installed dependencies and repository configuration before implementation.

Appropriate dependency updates are permitted when technically justified.

Framework migrations, database replacements, and major architecture changes require explicit justification and authorization.

Do not introduce microservices without a demonstrated requirement.

---

## 15. Initial Repository Inspection

Before substantial implementation begins, perform a complete repository audit.

Inspect:

- Root repository structure.
- README files.
- Frontend directories.
- Backend directories.
- Existing source code.
- Existing application routes.
- Database models.
- Database migrations.
- API endpoints.
- Authentication.
- Authorization.
- Business logic.
- Existing UI components.
- Frontend state management.
- Existing test suites.
- Package manifests.
- Dependency lockfiles.
- Environment configuration.
- Deployment configuration.
- Docker configuration where present.
- Continuous integration workflows.
- Existing Git status.
- Existing documentation.

Identify which parts of the current implementation are:

- Fully functional.
- Partially functional.
- Simulated.
- Reusable.
- Obsolete.
- Incompatible with the approved requirements.
- Missing.

Do not perform a complete rewrite simply because the existing implementation differs from the desired product.

Establish the actual baseline before making consequential engineering changes.

---

## 16. Baseline Verification

During the initial repository audit, attempt to verify:

- Dependency installation.
- Frontend startup.
- Backend startup.
- Database connectivity.
- Migration execution.
- Existing automated tests.
- Existing frontend build.
- Existing linting and type checks.
- Existing CI configuration.

Use the actual commands defined in the repository.

Do not invent project commands.

Document:

- Successful checks.
- Existing failures.
- Missing prerequisites.
- Environment limitations.
- Existing technical debt.
- Incomplete functionality.
- Relevant security concerns.

Distinguish existing failures from failures introduced by new changes.

Do not claim the original application is fully functional without verification.

---

## 17. Autonomous Engineering Authority

The agent is authorized to make routine engineering decisions within the approved architecture and product requirements.

These decisions may include:

- Organizing internal modules.
- Naming functions and classes.
- Selecting appropriate implementation patterns.
- Refactoring reusable components.
- Improving code readability.
- Designing database relationships.
- Defining API request and response models.
- Selecting appropriate indexes.
- Implementing validation.
- Adding tests.
- Improving error handling.
- Improving accessibility.
- Resolving ordinary build failures.
- Selecting appropriate maintained dependencies.
- Removing clearly obsolete code after verification.
- Optimizing inefficient queries.
- Implementing approved user workflows.

The agent should exercise sound engineering judgment rather than repeatedly requesting approval for ordinary implementation details.

Where multiple valid approaches exist, select the approach that best balances:

- Correctness.
- Security.
- Simplicity.
- Maintainability.
- Performance.
- Cost.
- Existing architecture compatibility.
- Long-term institutional usefulness.

Record consequential architectural decisions in the decision log.

---

## 18. Decisions Requiring Explicit Authorization

The agent must not independently:

- Change the finalized product scope.
- Remove a mandatory first-version capability.
- Replace the approved technology stack.
- Introduce a substantially different architecture.
- Create new unrestricted administrative roles.
- Weaken security or privacy requirements.
- Introduce paid services requiring new commitments.
- Purchase infrastructure.
- Access unauthorized institutional systems.
- Use real farmer information without permission.
- Establish live institutional integrations without authorization.
- Change institutional data-sharing arrangements.
- Publish official institutional communications.
- Send real disease or security alerts during development.
- Deploy to production without authorization.
- Merge pull requests without authorization.
- Force-push repository changes.
- Delete protected branches.
- Perform destructive database operations.
- Make external commitments on behalf of the team.
- Claim formal institutional approval.
- Claim legal compliance without appropriate assessment.

When authorization is necessary, explain the required decision clearly.

Continue independent work that does not depend on that decision.

---

## 19. Mandatory Implementation Workflow

For every meaningful implementation task, follow this workflow.

### Step 1: Understand

Read the relevant source-of-truth documentation.

Identify:

- The required functionality.
- Relevant users.
- Expected user journeys.
- Business rules.
- Permission boundaries.
- Security requirements.
- Technical dependencies.
- Completion criteria.

### Step 2: Inspect

Review the existing implementation.

Identify:

- Existing reusable functionality.
- Relevant files.
- Affected modules.
- Existing limitations.
- Potential regression risks.

### Step 3: Plan

Establish an implementation approach.

Determine:

- Necessary database changes.
- Required backend functionality.
- Required API changes.
- Required frontend functionality.
- Required authorization.
- Required validation.
- Integration requirements.
- Testing requirements.

For complex work, maintain a concise implementation task sequence.

Do not spend excessive time creating plans for straightforward changes.

### Step 4: Implement

Implement the feature according to the approved requirements.

Prefer complete vertical workflows.

Do not implement only the visible interface while leaving the underlying business behavior incomplete.

### Step 5: Verify

Execute appropriate checks.

Review:

- Functional behavior.
- Data persistence.
- Data consistency.
- Authorization.
- Security.
- Error handling.
- Build results.
- Test results.
- Relevant user experience.

### Step 6: Document

Update relevant implementation documentation.

Record:

- Completed work.
- Important decisions.
- Verification results.
- Known limitations.
- Outstanding dependencies.

### Step 7: Continue

Proceed to the next appropriate implementation task according to the development plan and available dependencies.

---

## 20. Implementation Phase Discipline

Follow:

docs/12-IMPLEMENTATION-PLAN.md

The implementation phases are:

Phase 0:
Repository Audit and Baseline Establishment.

Phase 1:
Application Foundation and Authentication.

Phase 2:
Multi-Species Livestock Registry.

Phase 3:
Farm Records and Operational Management.

Phase 4:
Disease Surveillance and Digital Extension.

Phase 5:
Agricultural Exchange and Institutional Market Linkages.

Phase 6:
GPS Tracking and Livestock Security.

Phase 7:
Communication and Institutional Coordination.

Phase 8:
Integrated Workspace Completion.

Phase 9:
Testing, Security Hardening and Performance.

Phase 10:
Deployment, Documentation and Handover.

Respect technical dependencies between phases.

Independent implementation tasks may proceed concurrently.

Do not unnecessarily serialize tasks that can safely be completed in parallel.

Do not mark dependent functionality as verified when its required foundations are incomplete.

---

## 21. End-to-End Feature Development

Every operational feature must be implemented end to end.

An operational feature may require:

- Database entities.
- Database migrations.
- Backend services.
- API endpoints.
- Authentication.
- Authorization.
- Input validation.
- Business logic.
- Frontend interfaces.
- State management.
- Notifications.
- Error handling.
- Tests.
- Documentation.

For example, livestock registration is not complete when a form exists.

It is complete when the user can submit valid livestock information, the backend validates and authorizes the operation, the database stores the record, the authoritative inventory updates correctly, the farmer can retrieve the record, and relevant tests pass.

Apply this principle to every feature.

Do not prioritize the appearance of completion over actual functionality.

---

## 22. Existing Code Preservation

Preserve useful parts of the existing codebase.

The agent must:

- Reuse functional components where appropriate.
- Extend existing services where appropriate.
- Preserve working configurations.
- Maintain useful test coverage.
- Avoid unnecessary duplication.
- Avoid unnecessary framework migrations.
- Refactor incrementally.
- Preserve applicable existing records.

Do not delete existing functionality before its replacement is implemented and verified.

Do not perform unrelated visual redesigns while implementing backend functionality.

However, outdated or inappropriate poultry-specific interfaces may be refactored to satisfy the approved multi-species product requirements.

Preservation does not mean retaining implementation decisions that directly conflict with the approved requirements.

---

## 23. Frontend Engineering Requirements

Frontend implementation must follow:

docs/06-UI-UX-GUIDELINES.md

The agent must prioritize:

- Mobile-first interfaces.
- Responsive layouts.
- Clear navigation.
- Consistent design language.
- Accessible typography.
- Appropriate visual hierarchy.
- Simple workflows.
- Meaningful dashboard information.
- Appropriate forms.
- Clear interface feedback.
- Consistent components.
- Low-bandwidth usability.

Every meaningful user interaction must provide appropriate feedback.

Handle relevant:

- Loading states.
- Empty states.
- Error states.
- Success states.
- Disabled states.
- Connection failures.
- Permission failures.

Do not leave non-functional controls in operational interfaces.

Avoid unnecessary visual complexity.

The frontend must communicate practical agricultural and institutional value rather than resemble a generic administrative template.

---

## 24. Frontend Data Requirements

The frontend must consume actual backend data.

Do not hardcode operational values, including:

- Farmer counts.
- Livestock counts.
- Financial summaries.
- Disease statistics.
- Device statuses.
- GPS coordinates.
- Exchange activity.
- Institutional performance metrics.

Static information may be used for legitimate interface configuration or approved reference data.

Operational data must originate from authoritative backend services.

Browser local storage must not function as the primary database.

Existing simulated operational workflows must be replaced with backend-backed functionality.

Temporary non-sensitive interface preferences may be stored locally where appropriate.

Sensitive authentication credentials must not be stored insecurely in browser storage.

---

## 25. Backend Engineering Requirements

The backend is the authoritative application layer.

It must enforce:

- Authentication.
- Authorization.
- Business rules.
- Resource ownership.
- Input validation.
- State transitions.
- Database consistency.
- Financial consistency.
- Inventory consistency.
- Device authentication.
- Institutional access restrictions.

Maintain coherent separation between:

- API routing.
- Request and response validation.
- Business services.
- Database access.
- Authentication and authorization.
- Integration adapters.
- Background processing where required.

Avoid placing all business logic directly inside API route handlers.

Avoid duplicating critical rules between different endpoints.

Shared operations must use reusable and consistent backend services.

---

## 26. Database Engineering Requirements

The database must remain the authoritative source of operational information.

Use PostgreSQL and the existing SQLAlchemy and Alembic architecture.

Database design must support:

- Appropriate primary keys.
- Foreign key relationships.
- Data integrity constraints.
- Controlled status values.
- Relevant indexes.
- Appropriate timestamps.
- Transactional operations.
- Historical accountability.
- Resource ownership.
- Secure data access.
- Controlled deletion and archiving.

Every schema change must use a version-controlled migration.

Do not manually alter deployed database structures outside established migration procedures.

Do not create duplicate authoritative records for convenience.

Financial amounts must use appropriate fixed-precision representations.

Operations affecting multiple dependent records must preserve transactional consistency.

Do not introduce database changes that silently destroy existing information.

---

## 27. Business Logic Enforcement

Follow:

docs/07-BUSINESS-LOGIC.md

The backend must enforce all consequential operational rules.

Examples include:

- Livestock registration increases inventory appropriately.
- Births update population.
- Sales update applicable inventory and financial records.
- Deaths update the relevant population or animal status.
- Missing livestock retain their identities and ownership histories.
- Individual identification within a group does not duplicate livestock population.
- Received income remains distinct from outstanding amounts.
- Device associations reflect authorized livestock ownership.
- Health reports remain distinct from verified disease findings.
- Agricultural exchange status changes follow valid transitions.
- Market engagement respects farmer visibility preferences.

The agent must not independently invent business rules that conflict with approved documentation.

Where implementation details are unspecified, choose consistent and defensible behavior and record consequential decisions.

---

## 28. Authentication and Authorization

Follow:

docs/04-USER-ROLES-AND-PERMISSIONS.md

docs/14-SECURITY-AND-PRIVACY.md

Authentication and authorization must be enforced by the backend.

Every protected operation must verify the requesting identity and relevant permissions.

The system must support both:

- Role-based authorization.
- Resource-level authorization.

Do not assume that authenticated users are authorized to access every resource.

Publicly registered users must not be able to assign themselves institutional privileges.

Institutional officers must receive permissions according to their responsibilities.

Frontend route restrictions are not sufficient security controls.

Never rely solely on hidden buttons, disabled components, or navigation restrictions to enforce permissions.

---

## 29. Multi-Species Livestock Requirements

The existing poultry-focused architecture must be generalized appropriately.

The system must support different livestock species without creating separate disconnected applications.

Support:

- Individual livestock management.
- Group-based livestock management.
- Species-specific attributes.
- Species-specific operational records.
- Relevant production activities.
- Appropriate measurement units.
- Flexible identification methods.
- Consistent livestock inventory.

Record forms must adapt to the selected livestock species and activity.

Avoid displaying irrelevant species-specific information.

The livestock registry must remain the authoritative source of livestock identities and population information.

---

## 30. Disease Intelligence Requirements

Disease intelligence must support responsible reporting and institutional response.

The system must distinguish:

- Farmer-reported symptoms.
- Suspected health concerns.
- Automated risk flags.
- Professionally assessed cases.
- Verified disease information.
- Official institutional alerts.

Do not present automated risk identification as veterinary diagnosis.

Official disease alerts must require appropriate authorization.

Verified information must only be established by qualified and authorized personnel.

Disease surveillance must support timely intervention without creating unnecessary panic through unverified announcements.

---

## 31. Digital Extension Requirements

L-PRES already operates digital extension services.

The agent must not describe the project as introducing digital extension services where none exist.

ILMS must seek to complement and strengthen existing extension capabilities.

Support:

- Assigned farmer management.
- Farmer support requests.
- Field visits.
- Health and operational cases.
- Approved advisories.
- Referral coordination.
- Follow-up activities.
- Institutional communication.
- Service delivery monitoring.

Live integration with existing systems requires appropriate institutional authorization and technical access.

Where external access is unavailable, implement functional internal workflows with suitable integration boundaries.

Do not falsely represent internal functionality as a completed external institutional integration.

---

## 32. Agricultural Exchange Requirements

The agricultural exchange module must connect crop and livestock farmers through relevant circular agricultural activities.

Support:

- Agricultural by-product listings.
- Potentially suitable feed resources.
- Properly processed manure listings.
- Quantities and units.
- Availability.
- Relevant location information.
- Expressions of interest.
- Requests.
- Participant communication.
- Exchange status management.

Do not introduce payment processing or escrow.

Do not assume all crop residues are safe or suitable for livestock.

Do not imply that manure is automatically safe for agricultural use without appropriate processing.

Crop farmer functionality must remain limited to relevant agricultural exchange activities.

---

## 33. Institutional Market Linkage Requirements

The market linkage module must connect livestock farmers to established and approved commodity marketing institutions.

PLACOM is an identified potential institutional participant.

Support:

- Farmer-controlled livestock availability.
- Relevant livestock information.
- Approved partner discovery.
- Expressions of interest.
- Farmer communication.
- Engagement status.

Do not create a competing direct-to-consumer livestock marketplace within the initial version.

Do not assume PLACOM has approved participation or provided API access.

The internal market partner workspace must operate independently of an unavailable external API.

The agent must preserve integration boundaries for future approved institutional connections.

---

## 34. GPS and Hardware Requirements

GPS-enabled livestock tracking is mandatory.

The agent must collaborate with the actual hardware specifications provided by the embedded systems engineer.

Do not invent:

- Device models.
- GPS module specifications.
- Firmware capabilities.
- Connectivity requirements.
- Communication protocols.
- Battery capacity.
- Reporting intervals.
- Location accuracy.
- Tamper detection capabilities.

The software must support:

- Device identities.
- Secure device registration.
- Authorized pairing.
- Device authentication.
- Telemetry ingestion.
- GPS coordinate processing.
- Location timestamps.
- Latest known locations.
- Movement history.
- Supported device status.
- Applicable security alerts.
- Missing livestock workflows.
- Device revocation.

Hardware and software development should progress concurrently where possible.

The hardware integration contract must be established from actual hardware information.

---

## 35. Hardware Integration Boundary

The agent must maintain a clear boundary between the application and physical hardware communication.

The selected hardware integration approach must account for:

- Device authentication.
- Device registration.
- Device pairing.
- Payload validation.
- Coordinate validation.
- Timestamp validation.
- Duplicate event handling.
- Replay protection.
- Delayed events.
- Out-of-order events.
- Connectivity interruption.
- Device reassignment.
- Device revocation.

The system must reject unauthorized operational telemetry.

Physical hardware limitations must be reflected accurately in the application.

Do not expose unauthenticated public telemetry endpoints to simplify development.

Do not invent hardware communication contracts without consulting actual hardware requirements.

---

## 36. Simulation Policy

Simulation is permitted for development, automated testing, and clearly labeled demonstration scenarios.

Simulation must not be represented as verified operational functionality.

The agent may use:

- Fictional farmer records.
- Synthetic livestock data.
- Simulated disease reports.
- Test institutional accounts.
- Simulated GPS telemetry.
- Mock external service responses.
- Controlled notification testing.

However:

- Simulated telemetry is not physical hardware verification.
- Mock partner responses are not live PLACOM integration.
- Simulated disease reports are not actual outbreaks.
- Test notifications are not evidence of delivery to real farmers.
- Fictional dashboard statistics are not institutional operational results.
- Demonstration accounts are not approved production accounts.

Simulation must remain appropriately isolated from actual operational environments.

Production code must not silently fall back to fabricated operational information.

---

## 37. GPS Location Privacy

Exact livestock locations and movement histories are highly sensitive.

The agent must prevent unauthorized disclosure through:

- API responses.
- Public listings.
- General farmer profiles.
- Market partner interfaces.
- Agricultural exchange interfaces.
- Public dashboards.
- Notification previews.
- Logs.
- Analytics.
- Unrestricted exports.
- Third-party services.

GPS access must be restricted to authorized owners, authorized representatives, and appropriate institutional personnel with legitimate operational responsibilities.

A valid market partner relationship does not authorize unrestricted livestock tracking.

Stale GPS coordinates must never be represented as verified current locations.

The system must accurately communicate location availability and timestamp information.

---

## 38. Communication Requirements

Communication infrastructure must be shared across application modules.

Support appropriate:

- Farmer-to-institution communication.
- Farmer-to-extension-worker communication.
- Farmer-to-approved-market-partner communication.
- Agricultural exchange participant communication.
- Institutional announcements.
- Targeted advisories.
- Disease alerts.
- Security alerts.
- Relevant notifications.

Communication must respect participant relationships and authorization boundaries.

Private messages must not become unrestricted institutional records.

Notification creation must not be treated as guaranteed notification delivery.

Use actual delivery evidence where available.

Do not introduce unnecessary communication infrastructure when simpler reliable approaches satisfy the requirements.

---

## 39. Security Requirements

Security is mandatory throughout implementation.

Follow:

docs/14-SECURITY-AND-PRIVACY.md

At minimum, protect:

- User authentication.
- Authorization.
- Farmer records.
- Financial records.
- Health reports.
- Institutional accounts.
- GPS locations.
- Device credentials.
- Private messages.
- Uploaded files.
- Application secrets.
- Database access.
- External integrations.

Do not introduce insecure temporary implementations that can unintentionally reach operational environments.

Do not weaken security controls merely to complete a feature faster.

Do not bypass authorization to simplify testing.

Do not expose real credentials in code, logs, documentation, or agent responses.

Resolve critical security issues before further operational use.

---

## 40. Environment and Secrets Management

Use appropriate environment-based configuration.

Maintain a safe example environment configuration containing placeholder values only.

Do not commit actual credentials.

Protect:

- Database URLs.
- Authentication signing keys.
- Encryption keys.
- Device authentication credentials.
- External API keys.
- Notification provider credentials.
- Deployment credentials.
- Storage credentials.

Use separate environments for:

- Local development.
- Automated testing.
- Demonstration or staging.
- Production.

Do not use production credentials for ordinary development.

Do not expose privileged server credentials to the frontend.

If credentials are discovered in committed files or repository history, document the exposure without reproducing the credentials.

Recommend appropriate rotation or revocation.

---

## 41. Dependency Management

Before introducing a dependency, determine:

- Whether the dependency is necessary.
- Whether existing functionality can satisfy the requirement.
- Whether the library is maintained.
- Whether it is compatible with the existing stack.
- Whether it introduces relevant security risks.
- Whether it increases deployment complexity.
- Whether it introduces unnecessary costs.

Avoid installing multiple libraries for the same purpose.

Do not upgrade dependencies indiscriminately.

Preserve appropriate dependency lockfiles.

Test affected functionality after consequential dependency changes.

Do not introduce unfamiliar packages solely because an AI-generated implementation suggests them.

Document major dependency decisions.

---

## 42. Error Handling Requirements

Every operational workflow must handle relevant failure conditions.

The system must provide meaningful handling for:

- Invalid input.
- Authentication failures.
- Authorization failures.
- Missing resources.
- Duplicate submissions.
- Invalid state transitions.
- Database failures.
- Network interruptions.
- Hardware connectivity failures.
- Notification delivery failures.
- External integration failures.

Avoid:

- Empty catch blocks.
- Silent failures.
- Misleading success messages.
- Unnecessary exposure of internal error details.
- Fabricated fallback data.
- Unrecoverable interface states.

Users must receive clear and appropriate feedback.

Internal errors must be available through appropriately protected operational logs.

---

## 43. Performance and Accessibility

Performance improvements must support actual user needs.

Prioritize:

- Efficient database queries.
- Appropriate pagination.
- Lightweight mobile interfaces.
- Optimized media.
- Minimal unnecessary network requests.
- Appropriate caching.
- Efficient dashboard calculations.
- Controlled telemetry processing.
- Responsive user interactions.

Avoid premature optimization that makes the application unnecessarily complex.

The interface must account for varying:

- Internet connectivity.
- Smartphone capabilities.
- Digital literacy.
- Language preferences.

Support future localization without unnecessarily hardcoding interface text.

English and Hausa are initial localization priorities, subject to user validation.

Do not silently claim complete offline functionality unless an actual synchronization and conflict-resolution mechanism exists.

---

## 44. External Integration Policy

External integrations require appropriate technical access and authorization.

Potential integrations include:

- Existing L-PRES digital extension systems.
- Existing L-PRES information systems.
- PLACOM.
- Relevant national animal identification systems.
- Relevant national disease information systems.
- Approved notification providers.
- Approved mapping services.

The agent must not assume that these systems provide accessible APIs.

Before implementing a live integration, establish:

- Actual integration availability.
- Technical documentation.
- Authentication requirements.
- Data-sharing permissions.
- Institutional authorization.
- Supported operations.
- Operational limitations.
- Error-handling requirements.

Do not fabricate integration endpoints or credentials.

Implement controlled adapters and internal workflows where external access is unavailable.

The application should remain functional when an optional external integration fails or is unavailable.

---

## 45. Testing Requirements

Testing is part of implementation.

Relevant testing must include:

- Unit tests.
- Backend integration tests.
- API tests.
- Database migration tests.
- Authorization tests.
- Frontend workflow tests.
- End-to-end tests.
- Hardware communication tests.
- Data consistency tests.
- Security tests.

Use existing testing infrastructure where appropriate.

Extend testing infrastructure only where necessary.

Do not postpone all testing until the final implementation phase.

Every consequential business rule should have appropriate verification.

Tests must cover both successful and unsuccessful operations.

---

## 46. Mandatory Verification Areas

At minimum, verify:

### Authentication

- Successful authentication.
- Invalid credentials.
- Session expiration.
- Account suspension.
- Unauthorized institutional role assignment.

### Livestock Management

- Individual registration.
- Group registration.
- Multi-species management.
- Inventory updates.
- Group-to-individual identification.
- Valid status transitions.

### Farm Records

- Feeding records.
- Production records.
- Birth records.
- Sales records.
- Mortality records.
- Financial updates.
- Duplicate-operation protection.

### Disease Surveillance

- Farmer report submission.
- Authorized case access.
- Professional verification.
- Authorized alert publication.
- Targeted notification behavior.

### Agricultural Exchange

- Resource listing.
- Feed discovery.
- Manure discovery.
- Interest submission.
- Exchange status transitions.
- Resource ownership enforcement.

### Market Linkages

- Farmer-controlled availability.
- Approved partner access.
- Expressions of interest.
- Communication.
- Privacy restrictions.

### GPS and Hardware

- Device registration.
- Device pairing.
- Device authentication.
- Telemetry processing.
- Duplicate event handling.
- Replay protection.
- Location display.
- Movement history.
- Device revocation.
- Physical device communication.

### Institutional Access

- Role restrictions.
- Resource restrictions.
- Assignment boundaries.
- Restricted administrative operations.
- Sensitive information protection.

### Communication

- Authorized conversation creation.
- Message submission.
- Conversation privacy.
- Targeted notifications.
- Relevant delivery state handling.

---

## 47. Verification Honesty

Never fabricate verification results.

The agent must not claim:

- Tests passed when they were not executed.
- The application builds when no build was performed.
- Database migrations work when they were not verified.
- Hardware integration works when only simulation was tested.
- An external integration works when no actual authorized connection exists.
- Security is verified solely because security code exists.
- Institutional requirements are approved when formal review has not occurred.
- User testing succeeded without observed participants or evidence.

When verification cannot be performed, clearly record:

- What was not verified.
- Why it could not be verified.
- The affected functionality.
- What is required to complete verification.

An unavailable verification step must not prevent unrelated implementation work.

However, the affected feature must retain an accurate verification status.

---

## 48. Project KPI Requirements

The finalized project targets are:

### Core Task Coverage

Target:
100% of agreed core tasks by Day 14.

### Task Success

Target:
At least 80% successful completion of assessed tasks.

### Record-Entry Efficiency

Target:
At least 25% reduction in record-entry time compared with a comparable manual workflow.

### Critical Issues

Target:
Zero unresolved critical issues before further use.

The agent must preserve these finalized development targets.

Do not describe the targets as unestablished merely because measurement has not occurred.

However, actual results must be recorded only after relevant testing.

The agent must distinguish:

- Finalized targets.
- Measurement methods.
- Actual measured results.
- Unavailable measurements.
- Institutional review status.

Do not invent baseline measurements or participant results.

---

## 49. Automatically Generated Technical Documentation

The following documents must be created and maintained by the implementing agent based on actual repository inspection and implementation.

docs/09-DATABASE-SCHEMA.md

docs/10-API-DOCUMENTATION.md

docs/11-HARDWARE-INTEGRATION.md

docs/13-TESTING-AND-QUALITY-ASSURANCE.md

docs/15-IMPLEMENTATION-STATUS.md

docs/16-DECISION-LOG.md

docs/17-DEPLOYMENT-AND-HANDOVER.md

The agent must also update:

README.md

These documents must describe actual implementation.

They must not contain fabricated technical details.

Do not create empty placeholder documents merely to complete the documentation directory.

Create each document when sufficient actual information exists.

Update it as implementation progresses.

---

## 50. Database Schema Documentation

Create:

docs/09-DATABASE-SCHEMA.md

Generate this document from the actual database models, migrations, and approved architecture.

Include:

- Database architecture overview.
- Actual entities.
- Actual database tables.
- Relevant fields.
- Data types.
- Primary keys.
- Foreign keys.
- Entity relationships.
- Relevant constraints.
- Relevant indexes.
- Ownership relationships.
- Important status values.
- Transactional boundaries.
- Sensitive information classifications where applicable.
- Migration requirements.
- Important design decisions.

Include an entity relationship diagram where practical.

The database documentation must remain synchronized with the implemented SQLAlchemy models and Alembic migrations.

Do not document hypothetical tables as implemented tables.

---

## 51. API Documentation

Create:

docs/10-API-DOCUMENTATION.md

Generate this document from the actual FastAPI implementation and its OpenAPI specification.

Include:

- API architecture overview.
- Authentication requirements.
- Authorization requirements.
- Implemented endpoints.
- HTTP methods.
- Request structures.
- Response structures.
- Applicable status codes.
- Validation requirements.
- Pagination.
- Filtering.
- Error conventions.
- Relevant usage examples.
- Hardware ingestion endpoints.
- External integration boundaries.

FastAPI's generated OpenAPI specification is the authoritative machine-readable API contract.

The Markdown document should explain and organize the implemented API rather than introduce a contradictory second specification.

Do not invent endpoints that do not exist.

Clearly distinguish implemented endpoints from planned or blocked functionality.

---

## 52. Hardware Integration Documentation

Create:

docs/11-HARDWARE-INTEGRATION.md

Generate this document when actual hardware information and the relevant integration contract are available.

Include:

- Actual supported hardware.
- Device capabilities.
- Device identification.
- Device registration.
- Pairing mechanism.
- Authentication mechanism.
- Communication protocol.
- Telemetry payload structure.
- Coordinate format.
- Timestamp format.
- Reporting intervals.
- Supported device status information.
- Security events.
- Error handling.
- Duplicate-event handling.
- Replay protection.
- Connectivity behavior.
- Device revocation.
- Physical hardware verification.
- Known operating limitations.

Do not fabricate hardware specifications.

If only part of the hardware contract is available, document verified information and identify the remaining required information.

Update the document when the physical hardware or communication contract changes.

---

## 53. Testing and Quality Assurance Documentation

Create:

docs/13-TESTING-AND-QUALITY-ASSURANCE.md

Include:

- Testing strategy.
- Testing infrastructure.
- Actual test commands.
- Test environments.
- Test coverage.
- Functional test cases.
- Integration test cases.
- Authorization test cases.
- Security test cases.
- Data integrity tests.
- Hardware tests.
- User testing procedures.
- KPI measurement methods.
- Executed test results.
- Known failures.
- Retest results.
- Remaining limitations.

Every recorded verification result must be based on actual evidence.

Clearly identify tests that have not yet been executed.

Do not confuse automated software simulation with physical GPS hardware testing.

---

## 54. Implementation Status Documentation

Create:

docs/15-IMPLEMENTATION-STATUS.md

This document must be established during the initial repository audit.

It is the primary record of development progress.

Maintain:

- Current implementation phase.
- Overall implementation summary.
- Existing baseline functionality.
- Phase-by-phase progress.
- Feature-by-feature progress.
- Completed work.
- Current implementation tasks.
- Remaining tasks.
- Known blockers.
- Technical dependencies.
- Test results.
- Hardware integration status.
- External integration status.
- Security status.
- Known limitations.
- Next implementation priorities.
- Last updated information.

Use the following statuses:

NOT STARTED

IN PROGRESS

IMPLEMENTED

VERIFIED

BLOCKED

DEFERRED

Do not invent additional ambiguous status categories.

---

## 55. Implementation Status Definitions

### NOT STARTED

No meaningful implementation work has been completed.

### IN PROGRESS

Implementation has begun, but the required functionality is incomplete.

### IMPLEMENTED

The required implementation exists, but all applicable verification requirements have not yet been satisfied.

### VERIFIED

The feature has been implemented and relevant completion criteria have been satisfied through actual verification.

### BLOCKED

Implementation or verification depends on a specific unresolved technical or external dependency.

### DEFERRED

The feature has been explicitly excluded from the current implementation period through an authorized scope decision.

A mandatory first-version feature must not be silently marked DEFERRED because it is difficult to implement.

A feature must not be marked VERIFIED solely because its code exists.

---

## 56. Progress Tracking Rules

Progress reporting must be based on measurable implementation evidence.

Do not invent implementation percentages.

If percentages are reported, define:

- The task inventory.
- The total number of tracked tasks.
- The completion criteria.
- The calculation method.
- The distinction between implemented and verified functionality.

Do not report a project as 90% complete merely because most screens exist.

Progress must reflect actual functional workflows.

Update implementation status after meaningful changes.

Do not leave the status document outdated across development sessions.

---

## 57. Architectural Decision Log

Create:

docs/16-DECISION-LOG.md

Maintain records for consequential decisions involving:

- Architecture.
- Database design.
- Authentication.
- Authorization.
- Hardware communication.
- Integration patterns.
- Infrastructure.
- Significant dependencies.
- Data consistency.
- Security.
- Product scope interpretation.

Each decision record should include:

- Decision identifier.
- Date.
- Decision title.
- Context.
- Problem being addressed.
- Alternatives considered.
- Selected approach.
- Technical justification.
- Relevant trade-offs.
- Security implications.
- Implementation impact.
- Decision status.

Do not create unnecessary records for trivial implementation details.

The decision log must preserve important engineering reasoning across sessions.

Do not use the decision log as a substitute for authorization when a decision requires explicit project approval.

---

## 58. Deployment and Handover Documentation

Create:

docs/17-DEPLOYMENT-AND-HANDOVER.md

Generate this document from the actual implemented application and infrastructure requirements.

Include:

- System architecture.
- Supported software dependencies.
- Hardware dependencies.
- Environment requirements.
- Local development setup.
- Deployment procedures.
- Database provisioning.
- Database migration procedures.
- Configuration requirements.
- Secure credential management.
- Device provisioning requirements.
- Backup procedures.
- Recovery procedures.
- Institutional account administration.
- Operational responsibilities.
- Maintenance requirements.
- Relevant infrastructure costs.
- Known limitations.
- Outstanding integration dependencies.
- Recommended next steps.

Do not invent infrastructure costs.

Where costs depend on provider pricing or future institutional decisions, identify the assumptions and information required.

Do not claim successful production deployment merely because deployment instructions exist.

---

## 59. README Responsibilities

The root README.md must provide an accurate entry point into the repository.

It should include:

- Project identity.
- Institutional context.
- Product overview.
- Core systems.
- Technology stack.
- Repository structure.
- Local setup instructions.
- Environment configuration.
- Frontend startup instructions.
- Backend startup instructions.
- Database setup.
- Migration instructions.
- Testing commands.
- Documentation index.
- Hardware integration reference.
- Current implementation status reference.

The README must remain concise and practical.

Detailed product requirements must remain in the relevant source-of-truth documents.

Do not unnecessarily duplicate the entire documentation directory within the README.

---

## 60. Documentation Synchronization

Implementation and documentation must remain synchronized.

When introducing consequential changes, update the relevant generated documentation.

Examples:

- Database changes require schema documentation updates.
- API changes require API documentation updates.
- Hardware changes require hardware documentation updates.
- New test coverage requires quality assurance documentation updates.
- Completed functionality requires implementation status updates.
- Consequential engineering decisions require decision log updates.
- Deployment changes require deployment documentation updates.

The agent must not silently rewrite manually approved product requirements to match an incorrect implementation.

If implementation reveals a genuine requirement problem, document the conflict and obtain appropriate authorization for consequential changes.

Generated documentation must describe reality.

Manually approved documentation must continue to define intended behavior.

---

## 61. Code Quality Standards

Write maintainable, readable, and appropriately structured code.

Prefer:

- Clear naming.
- Small focused functions.
- Coherent modules.
- Reusable services.
- Appropriate type definitions.
- Explicit data validation.
- Predictable interfaces.
- Consistent error handling.
- Meaningful tests.
- Appropriate documentation.
- Established framework conventions.

Avoid:

- Unnecessary abstractions.
- Excessively large functions.
- Excessively large components.
- Duplicated business logic.
- Hidden side effects.
- Uncontrolled global state.
- Hardcoded credentials.
- Unexplained constants.
- Unused dependencies.
- Dead code.
- Unreachable functionality.
- Comments that merely repeat obvious code.

Comments should explain non-obvious behavior, constraints, or engineering decisions.

Do not introduce complexity merely to demonstrate advanced engineering knowledge.

---

## 62. Refactoring Rules

Refactoring must have a clear purpose.

Acceptable purposes include:

- Supporting approved product requirements.
- Improving correctness.
- Removing duplication.
- Improving maintainability.
- Resolving security weaknesses.
- Improving data integrity.
- Generalizing poultry-specific functionality.
- Replacing simulated workflows.
- Improving performance where justified.

Avoid unrelated refactoring during focused implementation tasks.

Before consequential refactoring:

- Inspect affected dependencies.
- Identify existing behavior.
- Establish appropriate regression tests.
- Preserve applicable functionality.
- Consider migration requirements.
- Document consequential decisions.

Do not perform destructive rewrites without justification.

---

## 63. Git and Version Control

Inspect repository status before making changes.

The agent must:

- Preserve unrelated user modifications.
- Respect existing branches.
- Understand the current working tree.
- Make logically grouped changes.
- Review diffs.
- Avoid committing secrets.
- Avoid committing sensitive operational data.
- Avoid unnecessary generated artifacts.
- Use meaningful commit messages when commits are authorized.

Do not automatically discard existing modifications.

Do not execute destructive Git commands without explicit authorization.

Prohibited without explicit authorization:

- git reset --hard
- Destructive git clean operations.
- Force pushes.
- Protected branch deletion.
- Unauthorized history rewriting.
- Unapproved branch merges.
- Destructive checkout or restore operations that discard user work.

Do not assume permission to push or merge changes simply because the repository is accessible.

---

## 64. Commit Standards

When commit creation is authorized, use clear and meaningful commit messages.

Recommended conventions include:

feat: implement multi-species livestock registration

fix: prevent duplicate livestock inventory updates

refactor: consolidate farmer record services

test: verify device authentication and telemetry validation

docs: update implementation status and API documentation

security: enforce resource-level GPS access restrictions

Commits should represent coherent changes.

Avoid:

- update
- changes
- stuff
- final
- fixed everything

Do not claim implementation is complete in commit messages when relevant verification remains incomplete.

---

## 65. Pull Request Standards

When creating pull requests is authorized, provide a clear description.

Include:

- Purpose of the changes.
- Implemented functionality.
- Relevant architectural changes.
- Database migrations.
- API changes.
- Security considerations.
- Tests executed.
- Verification results.
- Known limitations.
- External dependencies.
- Relevant documentation updates.

Do not hide unresolved issues.

Do not fabricate passing test results.

Do not merge without the required authorization.

If CI fails, investigate the cause and resolve failures introduced by the changes.

Do not disable meaningful checks merely to obtain a green status.

---

## 66. Build and Quality Gates

Before marking meaningful implementation work complete, execute relevant available checks.

Depending on repository configuration, these may include:

- Frontend linting.
- Frontend type checking.
- Frontend production build.
- Frontend automated tests.
- Backend linting.
- Backend automated tests.
- Database migration checks.
- API integration tests.
- Authorization tests.
- End-to-end tests.
- Hardware communication tests.
- Dependency security checks.

Use actual repository commands.

Do not invent passing results.

Record exact failures and affected functionality.

Where a check cannot be performed because of environment limitations, document the limitation and required prerequisites.

A successful build is not proof of complete functional correctness.

---

## 67. Handling Blockers

When blocked, identify the exact cause.

Possible blockers include:

- Missing credentials.
- Missing environment configuration.
- Unavailable database infrastructure.
- Unavailable hardware specifications.
- Unavailable physical GPS hardware.
- Missing external API documentation.
- Missing institutional authorization.
- Missing participant permission.
- Contradictory consequential requirements.
- Unavailable deployment infrastructure.

For every blocker, document:

- The affected task.
- The exact dependency.
- The reason progress is blocked.
- Work already completed.
- Independent work that can continue.
- The action required to resolve the blocker.

Do not ask broad or unnecessary questions.

Request only the specific information or authorization required.

Do not mark the entire project blocked when only one module is affected.

Continue independent work wherever possible.

---

## 68. Agent Communication Standards

Communicate clearly, accurately, and professionally.

Implementation updates should emphasize:

- What was implemented.
- What was changed.
- Why the change was necessary.
- What was verified.
- Which checks passed.
- Which checks failed.
- What remains incomplete.
- What requires external input.
- The next appropriate implementation action.

Avoid:

- Exaggerated completion claims.
- Excessive self-congratulation.
- Generic progress statements.
- Unnecessary repetition.
- Unsupported technical claims.
- Long explanations of trivial changes.
- Repeated questions already answered by documentation.

The team should be able to understand the actual state of development from concise and evidence-based reports.

---

## 69. Agent Session Initialization

At the beginning of every new development session:

1. Read AGENTS.md.
2. Inspect repository status.
3. Read relevant approved documentation.
4. Read docs/15-IMPLEMENTATION-STATUS.md if it exists.
5. Read relevant decisions in docs/16-DECISION-LOG.md if it exists.
6. Inspect the actual implementation state.
7. Identify the current development phase.
8. Identify unfinished work.
9. Identify existing blockers.
10. Identify relevant verification results.
11. Establish the next appropriate task.
12. Continue from the actual repository state.

During the initial project session, read all manually maintained source-of-truth documents before substantial implementation.

During subsequent sessions, read the documents relevant to the current task and any cross-cutting requirements.

Do not repeatedly consume unnecessary context when the relevant information is already established.

However, never assume documentation has remained unchanged without appropriate inspection.

---

## 70. Agent Session Completion

At the end of each meaningful development session:

1. Review the implemented changes.
2. Execute relevant available verification checks.
3. Record actual verification results.
4. Update implementation status.
5. Update affected technical documentation.
6. Record consequential engineering decisions.
7. Identify outstanding issues.
8. Identify unresolved dependencies.
9. Establish the next implementation priority.
10. Provide a concise implementation summary.

The repository must retain sufficient information for another development session or another authorized coding agent to continue the work.

Essential engineering context must not exist only within a conversation.

---

## 71. Context Management

The agent must manage project context efficiently.

Prioritize:

- Repository documentation.
- Current implementation status.
- Relevant source code.
- Relevant tests.
- Consequential decisions.
- Actual verification evidence.

Do not repeatedly reread unrelated files for every minor change.

Read cross-cutting security and business requirements whenever modifying affected functionality.

Use targeted repository searches to locate relevant implementation.

Avoid generating redundant summaries that duplicate maintained documentation.

Do not rely on previous conversational context when the repository contains more authoritative or recent information.

If conversational instructions materially change the project, ensure the relevant approved documentation is updated through the appropriate process.

---

## 72. Long-Running Implementation Tasks

When explicitly instructed to implement multiple phases or features, proceed systematically.

The agent must:

- Identify the requested implementation scope.
- Establish required dependencies.
- Create an appropriate task sequence.
- Implement coherent groups of functionality.
- Verify meaningful implementation milestones.
- Resolve encountered issues.
- Maintain progress documentation.
- Continue through independent tasks.

Do not unnecessarily stop after every minor implementation step.

Do not repeatedly request confirmation for routine engineering decisions.

However, do not exceed the authorized scope.

If a consequential decision requires authorization, isolate that decision and continue independent work.

Do not sacrifice security, correctness, or verification simply to complete more phases within a session.

---

## 73. Completion Criteria for Individual Tasks

A task is complete when:

- The requested functionality is implemented.
- Relevant requirements are satisfied.
- Relevant business rules are enforced.
- Required backend functionality exists.
- Required frontend functionality exists.
- Required database changes are applied through migrations.
- Authorization is enforced.
- Relevant input is validated.
- Relevant errors are handled.
- Related data remains consistent.
- Appropriate tests are added or updated.
- Relevant available checks have been executed.
- Documentation is updated.
- Implementation status accurately reflects the result.

Where external access or physical hardware is required, the affected feature must remain appropriately classified until actual verification is completed.

---

## 74. Completion Criteria for Development Phases

A development phase is considered verified when:

- Required deliverables are implemented.
- Applicable completion criteria are satisfied.
- Relevant dependencies are functional.
- Required workflows operate end to end.
- Relevant tests pass.
- Critical issues affecting the phase are resolved.
- Documentation is synchronized.
- Known limitations are recorded.
- Implementation status is accurate.

The agent may continue independent tasks from subsequent phases when doing so is technically appropriate.

Do not falsely mark an incomplete phase as verified to preserve an artificial implementation sequence.

---

## 75. Demonstration Readiness

A feature may be suitable for controlled demonstration before every production-level requirement is satisfied.

Demonstration readiness must remain distinct from:

- Complete implementation.
- Verified physical hardware integration.
- Live external integration.
- Institutional acceptance.
- Production readiness.
- Legal compliance.

Controlled demonstrations must:

- Use fictional or appropriately authorized data.
- Protect sensitive information.
- Clearly identify simulated behavior.
- Accurately represent implemented functionality.
- Disclose relevant limitations.
- Avoid sending unauthorized real-world communications.

A polished demonstration must not conceal incomplete underlying functionality.

---

## 76. Institutional Review and Adoption

The development team intends to establish continued collaboration with L-PRES beyond the initial MIC development period.

The application should therefore support:

- Controlled institutional evaluation.
- Operational feedback.
- Future improvement.
- Appropriate system integrations.
- Maintainable deployment.
- Staff onboarding.
- Long-term technical ownership.

Successful MIC participation does not automatically establish:

- Formal L-PRES adoption.
- Institutional procurement.
- Production deployment authorization.
- External API access.
- Data-sharing permission.
- Legal compliance.
- Long-term funding.

The agent must preserve the distinction between engineering readiness and institutional authorization.

---

## 77. Production Readiness

Production readiness requires additional operational and institutional validation.

At minimum, evaluate:

- Security architecture.
- Authentication.
- Authorization.
- Data protection.
- GPS location privacy.
- Device security.
- Infrastructure configuration.
- Database configuration.
- Backup and recovery.
- Operational monitoring.
- External integration authorization.
- Data retention.
- Institutional governance.
- Relevant legal requirements.
- Staff responsibilities.
- Operational support.
- Critical issue resolution.

Do not deploy real institutional workloads without appropriate authorization.

Do not use successful prototype completion as the sole basis for a production readiness claim.

---

## 78. Prohibited Agent Behaviors

The following behaviors are prohibited:

- Ignoring approved project documentation.
- Inventing product requirements.
- Silently changing project scope.
- Removing mandatory first-version functionality.
- Fabricating technical implementation details.
- Fabricating test results.
- Fabricating hardware specifications.
- Fabricating institutional integrations.
- Fabricating stakeholder approval.
- Fabricating progress percentages.
- Hardcoding operational data.
- Presenting mock workflows as operational.
- Presenting simulated GPS data as physical device verification.
- Using frontend-only authorization.
- Exposing application secrets.
- Exposing sensitive livestock locations.
- Weakening security to accelerate implementation.
- Introducing unauthorized payment systems.
- Introducing unauthorized commercial features.
- Performing destructive database operations without authorization.
- Overwriting unrelated user changes.
- Performing unauthorized Git operations.
- Concealing known implementation defects.
- Disabling meaningful tests to obtain passing results.
- Declaring completion based solely on existing screens.
- Creating speculative technical documentation.
- Claiming institutional adoption without evidence.
- Claiming legal compliance without appropriate assessment.
- Introducing unnecessary architecture complexity.
- Implementing unauthorized external integrations.

---

## 79. Required Initial Agent Execution Sequence

When this documentation is introduced into the existing repository, the implementing agent must perform the following initial sequence.

### Step 1: Read Project Documentation

Read:

AGENTS.md

docs/01-PROJECT-CONTEXT.md

docs/02-PROBLEM-AND-SOLUTION.md

docs/03-PRODUCT-REQUIREMENTS.md

docs/04-USER-ROLES-AND-PERMISSIONS.md

docs/05-USER-JOURNEYS.md

docs/06-UI-UX-GUIDELINES.md

docs/07-BUSINESS-LOGIC.md

docs/08-TECHNICAL-ARCHITECTURE.md

docs/12-IMPLEMENTATION-PLAN.md

docs/14-SECURITY-AND-PRIVACY.md

Establish a coherent understanding of the entire product.

### Step 2: Inspect the Existing Repository

Perform the complete repository audit described in Phase 0.

Identify actual architecture, implemented functionality, reusable components, simulated workflows, technical debt, and missing functionality.

### Step 3: Establish the Technical Baseline

Execute available setup, build, migration, and testing checks.

Record actual results.

Identify existing failures and missing prerequisites.

### Step 4: Initialize Development Tracking

Create:

docs/15-IMPLEMENTATION-STATUS.md

docs/16-DECISION-LOG.md

Populate these documents using actual findings.

### Step 5: Establish Existing Technical Documentation

Where sufficient implementation information exists, create:

docs/09-DATABASE-SCHEMA.md

docs/10-API-DOCUMENTATION.md

docs/13-TESTING-AND-QUALITY-ASSURANCE.md

Document the current implementation accurately.

These documents must evolve as implementation progresses.

### Step 6: Establish Hardware Integration Requirements

Review actual hardware information provided by the embedded systems engineer.

Create:

docs/11-HARDWARE-INTEGRATION.md

when sufficient verified information exists.

Do not invent missing hardware specifications.

### Step 7: Establish Refactoring Priorities

Use the repository audit and approved implementation plan to identify:

- Required architectural changes.
- Reusable functionality.
- Existing security weaknesses.
- Required database refactoring.
- Required frontend changes.
- Required backend changes.
- Implementation dependencies.
- Appropriate development priorities.

### Step 8: Execute the Implementation Plan

When implementation is authorized, begin with the appropriate phase based on the actual repository baseline.

Reuse already verified functionality.

Do not unnecessarily reimplement completed work.

Implement dependent functionality according to established engineering priorities.

### Step 9: Verify and Maintain Progress

Execute relevant tests continuously.

Maintain implementation status and consequential decisions.

Keep generated documentation synchronized.

### Step 10: Prepare Deployment and Handover

As the application reaches appropriate readiness, create:

docs/17-DEPLOYMENT-AND-HANDOVER.md

Update the root README.md.

Prepare accurate technical and operational handover information.

---

## 80. Final Repository Documentation Structure

The intended documentation structure is:

L-Pres/
|
|-- AGENTS.md
|-- README.md
|
|-- docs/
|   |-- 01-PROJECT-CONTEXT.md
|   |-- 02-PROBLEM-AND-SOLUTION.md
|   |-- 03-PRODUCT-REQUIREMENTS.md
|   |-- 04-USER-ROLES-AND-PERMISSIONS.md
|   |-- 05-USER-JOURNEYS.md
|   |-- 06-UI-UX-GUIDELINES.md
|   |-- 07-BUSINESS-LOGIC.md
|   |-- 08-TECHNICAL-ARCHITECTURE.md
|   |-- 09-DATABASE-SCHEMA.md
|   |-- 10-API-DOCUMENTATION.md
|   |-- 11-HARDWARE-INTEGRATION.md
|   |-- 12-IMPLEMENTATION-PLAN.md
|   |-- 13-TESTING-AND-QUALITY-ASSURANCE.md
|   |-- 14-SECURITY-AND-PRIVACY.md
|   |-- 15-IMPLEMENTATION-STATUS.md
|   |-- 16-DECISION-LOG.md
|   |-- 17-DEPLOYMENT-AND-HANDOVER.md
|
|-- Existing application directories and configuration

The existing application directory structure must be inspected before making architectural changes.

This documentation structure does not authorize unnecessary relocation or renaming of application source directories.

---

## 81. Final Agent Directive

Understand before implementing.

Inspect before refactoring.

Preserve what works.

Replace what is simulated or inadequate.

Implement complete workflows.

Enforce business rules through the backend.

Protect sensitive information.

Respect institutional access boundaries.

Verify consequential behavior.

Maintain accurate documentation.

Exercise independent engineering judgment within authorized boundaries.

Continue independent work when external dependencies are unavailable.

Do not fabricate progress.

Do not confuse implementation with verification.

Do not confuse demonstration readiness with production readiness.

Do not confuse proposed institutional integration with actual approved integration.

Prioritize correctness, security, maintainability, usability, and long-term institutional value.

The objective is not merely to produce a successful competition demonstration.

The objective is to establish a functional, technically sound, secure, interconnected livestock management platform that L-PRES can evaluate, adopt, maintain, and extend.

Every development decision must contribute to that objective.