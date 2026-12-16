# Implementation Plan

## 1. Purpose

This document establishes the implementation strategy for the L-PRES Integrated Livestock Management System (ILMS).

It defines:

- Development priorities.
- Implementation phases.
- Technical dependencies.
- Expected deliverables.
- Completion criteria.
- Testing requirements.
- Progress tracking.
- Institutional validation.
- Deployment and handover readiness.

The objective is to transform the existing livestock management application into a functional, interconnected institutional platform that addresses the finalized product requirements.

The implementing agent must follow this document alongside the other approved project documentation.

---

## 2. Implementation Principles

Development must follow these principles:

1. Build upon the existing codebase.
2. Preserve functional and reusable components.
3. Establish reliable technical foundations before dependent functionality.
4. Implement complete workflows rather than isolated screens.
5. Connect all operational functionality to the actual backend.
6. Maintain consistent data across application modules.
7. Enforce authentication and authorization throughout development.
8. Test functionality progressively.
9. Document architectural decisions and implementation progress.
10. Avoid unnecessary scope expansion.
11. Prioritize practical institutional value.
12. Maintain a demonstrable application throughout development.

The objective is not to complete the largest possible number of screens.

The objective is to deliver reliable workflows that solve actual operational problems.

---

## 3. Sources of Truth

Before implementation, the agent must read and understand:

- docs/01-PROJECT-CONTEXT.md
- docs/02-PROBLEM-AND-SOLUTION.md
- docs/03-PRODUCT-REQUIREMENTS.md
- docs/04-USER-ROLES-AND-PERMISSIONS.md
- docs/05-USER-JOURNEYS.md
- docs/06-UI-UX-GUIDELINES.md
- docs/07-BUSINESS-LOGIC.md
- docs/08-TECHNICAL-ARCHITECTURE.md
- docs/12-IMPLEMENTATION-PLAN.md
- docs/14-SECURITY-AND-PRIVACY.md
- AGENTS.md

These documents collectively establish the approved product direction.

The agent must not redefine the product, introduce conflicting business rules, or independently expand the scope.

Where documentation conflicts with the existing implementation, the approved product requirements take precedence.

Where approved documentation contains conflicting requirements, the agent must document the conflict and obtain clarification before making a consequential decision.

Implementation-specific documentation must reflect the actual codebase.

---

## 4. Finalized First-Version Scope

The first version must address the following eight problem and opportunity areas:

1. Poor livestock record keeping.
2. Late disease detection and alerts.
3. Middleman and market access challenges.
4. Livestock feed and agricultural by-product utilization.
5. Livestock manure utilization.
6. Livestock rustling and unauthorized movement.
7. Communication between L-PRES and farmers.
8. Enhancement of existing digital extension services.

These areas must be implemented through four interconnected systems:

### System 1: Livestock Registry and Farm Management

- Multi-species livestock management.
- Individual and group registration.
- Farm activity records.
- Inventory management.
- Production records.
- Financial records.
- Livestock ownership and history.

### System 2: Digital Extension and Disease Intelligence

- Farmer health reporting.
- Disease surveillance.
- Officer verification.
- Targeted disease alerts.
- Extension worker coordination.
- Farmer support.
- Approved advisories.
- Institutional communication.

### System 3: Market and Circular Value Chain Integration

- Institutional market linkages.
- PLACOM-compatible partner workflows.
- Livestock availability.
- Agricultural by-product exchange.
- Feed exchange.
- Manure exchange.
- Participant communication.

### System 4: Livestock Security and Traceability

- Digital livestock identification.
- GPS-enabled livestock tracking.
- Hardware integration.
- Movement monitoring.
- Security alerts.
- Missing livestock reporting.
- Ownership and movement history.

All four systems must operate through a shared backend and authoritative database.

---

## 5. Application Workspaces

The first version must support five interconnected workspaces:

1. Livestock Farmer Workspace.
2. Crop Farmer Workspace.
3. Institutional Market Partner Workspace.
4. Extension Worker Workspace.
5. L-PRES Administrative Workspace.

These are role-specific interfaces within one integrated platform.

They must not become five independent applications with disconnected records or duplicated business logic.

Shared capabilities, including authentication, messaging, notifications and relevant operational data, must be implemented consistently across the workspaces.

---

## 6. Development Responsibility

### 6.1 Pererat Timothy

Team Lead and Software Engineer.

Responsibilities include:

- Overall project coordination.
- Product direction.
- Software engineering.
- Technical decision coordination.
- Institutional engagement.
- Requirements management.
- Development oversight.
- Documentation oversight.
- Progress tracking.
- Final delivery coordination.

### 6.2 Ramla Aminu

Software Engineer.

Responsibilities include:

- Software development.
- Application implementation.
- Frontend and backend collaboration.
- Product demonstration preparation.
- Functional testing.
- Presentation preparation.
- Final MIC pitch delivery.

Ramla is responsible for delivering the final MIC pitch.

### 6.3 Abdulsalam Abdulwasiu

Embedded Systems Engineer.

Responsibilities include:

- Hardware development.
- GPS tracking implementation.
- Device communication.
- Hardware specifications.
- Telemetry integration.
- Device testing.
- Hardware reliability assessment.
- Software and hardware integration collaboration.

Detailed task assignments may be adjusted by the team lead without changing the approved product scope.

---

## 7. Phase Overview

Implementation must follow the following engineering phases:

Phase 0: Repository Audit and Baseline Establishment.

Phase 1: Application Foundation and Authentication.

Phase 2: Multi-Species Livestock Registry.

Phase 3: Farm Records and Operational Management.

Phase 4: Disease Surveillance and Digital Extension.

Phase 5: Agricultural Exchange and Institutional Market Linkages.

Phase 6: GPS Tracking and Livestock Security.

Phase 7: Communication and Institutional Coordination.

Phase 8: Integrated Workspace Completion.

Phase 9: Testing, Security Hardening and Performance.

Phase 10: Deployment, Documentation and Handover.

These phases represent engineering dependencies rather than fixed calendar durations.

Independent tasks may be implemented in parallel when doing so does not compromise data consistency, security or integration quality.

Shared foundations must be established before dependent modules are considered complete.

---

# PHASE 0: REPOSITORY AUDIT AND BASELINE ESTABLISHMENT

## 8. Phase 0 Objective

Understand the existing application before introducing major changes.

The agent must establish what already exists, what works, what requires refactoring and what must be implemented.

---

## 9. Phase 0 Implementation Tasks

### 9.1 Repository Inspection

Inspect:

- Repository structure.
- Frontend architecture.
- Backend architecture.
- Database models.
- Database migrations.
- API routes.
- Authentication mechanisms.
- Authorization mechanisms.
- Existing user interfaces.
- Existing business logic.
- Application dependencies.
- Environment configuration.
- Deployment configuration.
- Existing documentation.
- Existing tests.
- Continuous integration configuration.

### 9.2 Existing Functionality Assessment

Classify existing functionality as:

- Functional and reusable.
- Functional but requiring modification.
- Partially implemented.
- Simulated.
- Obsolete.
- Missing.
- Inconsistent with the finalized requirements.

Do not assume functionality works based solely on the presence of a route, component, button or database model.

### 9.3 Poultry-Specific Architecture Assessment

Identify:

- Poultry-specific database models.
- Flock-specific business rules.
- Species-specific navigation.
- Hardcoded animal classifications.
- Existing registration restrictions.
- Record types limited to poultry.
- Inventory calculations that cannot support multiple species.

Determine how reusable functionality can be generalized without unnecessary duplication.

### 9.4 Simulation Assessment

Identify functionality relying on:

- Browser local storage.
- Hardcoded data.
- Mock API responses.
- Static arrays.
- Artificial dashboard statistics.
- Simulated user accounts.
- Placeholder operations.
- Non-functional interface controls.

Establish a strategy for replacing simulated operational functionality with backend-backed workflows.

### 9.5 Baseline Verification

Attempt to:

- Install dependencies.
- Configure the local development environment.
- Start the backend.
- Start the frontend.
- Connect the database.
- Execute existing migrations.
- Run existing tests.
- Verify application builds.
- Inspect existing CI results.

Record existing failures separately from failures introduced during subsequent implementation.

---

## 10. Phase 0 Deliverables

- Repository assessment.
- Existing functionality inventory.
- Technical debt assessment.
- Baseline verification results.
- Refactoring strategy.
- Initial implementation status.
- Initial architectural decision log.

The agent must create:

docs/15-IMPLEMENTATION-STATUS.md

docs/16-DECISION-LOG.md

These documents must be updated throughout implementation.

---

## 11. Phase 0 Completion Criteria

Phase 0 is complete when:

- The existing architecture is understood.
- Existing functionality has been classified.
- Reusable components have been identified.
- Existing technical limitations have been documented.
- Baseline build and test results have been recorded.
- Refactoring requirements have been established.
- Implementation progress tracking has been initialized.

If baseline execution is blocked by missing credentials or unavailable infrastructure, document the blocker and continue with independent tasks where possible.

---

# PHASE 1: APPLICATION FOUNDATION AND AUTHENTICATION

## 12. Phase 1 Objective

Establish the shared technical foundations required by all application workspaces and business domains.

---

## 13. Phase 1 Implementation Tasks

### 13.1 Application Configuration

Establish consistent:

- Environment configuration.
- Database connectivity.
- API configuration.
- Application settings.
- Error handling.
- Logging.
- Development configuration.
- Testing configuration.

Remove unnecessary configuration duplication.

### 13.2 Database Foundation

Review and extend:

- Existing database models.
- Migration infrastructure.
- Database session management.
- Transaction management.
- Shared entity conventions.
- Timestamp conventions.
- Data ownership relationships.

Database migrations must preserve existing records where applicable.

### 13.3 Authentication

Implement or improve:

- User registration.
- User login.
- Session management.
- Logout.
- Account recovery where supported.
- Account activation.
- Account suspension.
- Secure credential management.

Authentication must use established, secure implementation practices.

Do not introduce custom cryptographic authentication mechanisms.

### 13.4 Authorization

Implement centralized authorization supporting:

- Livestock farmers.
- Crop farmers.
- Institutional market partners.
- Extension workers.
- L-PRES officers.
- Authorized administrators.

Institutional permissions must support controlled access to relevant operational responsibilities.

The architecture must enforce both role-based and resource-based permissions.

A valid account must not automatically receive access to another user's records.

Institutional roles must not be obtainable through unrestricted public registration.

### 13.5 Account Onboarding

Implement role-appropriate onboarding.

Livestock farmer onboarding must support:

- Farmer profile creation.
- Farm information.
- Farm location.
- Multiple livestock species selection.
- Relevant initial setup.

Crop farmer onboarding must remain focused on agricultural resource exchange.

Institutional and extension accounts must follow approved registration and authorization workflows.

### 13.6 Shared Frontend Foundation

Establish or refactor:

- Application layouts.
- Role-specific navigation.
- Protected routes.
- Shared interface components.
- API client configuration.
- Authentication state management.
- Loading states.
- Error states.
- Empty states.
- Responsive behavior.

Follow the approved UI and UX guidelines.

---

## 14. Phase 1 Deliverables

- Functional authentication.
- Centralized authorization.
- Role-specific onboarding.
- Protected application routes.
- Shared backend configuration.
- Shared frontend foundation.
- Initial role-specific workspace structures.

---

## 15. Phase 1 Completion Criteria

- Users can authenticate successfully.
- Authorized users reach the appropriate workspace.
- Unauthorized access is rejected by the backend.
- Privileged roles cannot be assigned through unauthorized operations.
- Application configuration is reproducible.
- Database migrations execute successfully.
- Authentication and permission tests pass.
- Frontend application builds successfully.
- Shared application foundations are ready for subsequent modules.

---

# PHASE 2: MULTI-SPECIES LIVESTOCK REGISTRY

## 16. Phase 2 Objective

Establish a reliable and authoritative livestock registry that supports different livestock species and management practices.

This phase provides the data foundation for farm records, disease surveillance, market linkages and livestock tracking.

---

## 17. Phase 2 Implementation Tasks

### 17.1 Farm Management

Implement:

- Farm registration.
- Farm profiles.
- Farm ownership.
- Farm locations.
- Supported livestock species.
- Farm status management.

### 17.2 Species Architecture

Refactor existing poultry-specific structures to support multiple livestock species.

Support appropriate species-specific characteristics without duplicating the entire management system for each species.

### 17.3 Individual Livestock Registration

Implement:

- Unique livestock identity.
- Species.
- Breed where applicable.
- Sex where applicable.
- Age or birth information.
- Ownership.
- Identification information.
- Current status.
- Relevant health information.
- Registration history.

### 17.4 Group Livestock Registration

Implement:

- Group identity.
- Species.
- Group size.
- Relevant characteristics.
- Group status.
- Population history.
- Associated farm information.

Group population must be maintained through controlled operational updates.

### 17.5 Individual Identification Within Groups

Support identifying individual animals from an existing livestock group.

The operation must not incorrectly increase total livestock population.

The system must preserve the relationship between the individual identity and its original group where relevant.

### 17.6 Livestock Status Management

Support valid livestock status transitions.

Relevant statuses may include:

- Active.
- Sold.
- Transferred.
- Deceased.
- Missing.
- Recovered.
- Archived.

A missing animal must not automatically be classified as permanently lost or deceased.

### 17.7 Livestock Inventory

Establish authoritative inventory calculations.

The registry must support population changes through:

- Births.
- Acquisitions.
- Sales.
- Transfers.
- Deaths.
- Confirmed losses.
- Other approved adjustments.

### 17.8 Livestock Management Interface

Implement:

- Livestock overview.
- Species filters.
- Individual animal details.
- Group details.
- Registration workflows.
- Status information.
- Inventory summaries.
- Relevant record history.

The interface must be accessible to farmers with varying levels of digital literacy.

---

## 18. Phase 2 Deliverables

- Functional farm management.
- Multi-species livestock registry.
- Individual livestock registration.
- Group livestock registration.
- Consistent livestock inventory.
- Livestock identity and ownership management.
- Backend-backed livestock management interfaces.

---

## 19. Phase 2 Completion Criteria

- Farmers can register multiple livestock species.
- Farmers can register individual animals and groups.
- Livestock identities remain unique.
- Inventory values accurately reflect underlying records.
- Group-to-individual identification does not create duplicate population counts.
- Unauthorized users cannot access or modify another farmer's livestock.
- Livestock information persists across sessions and devices.
- Relevant registry tests pass.

---

# PHASE 3: FARM RECORDS AND OPERATIONAL MANAGEMENT

## 20. Phase 3 Objective

Implement practical digital record keeping that reduces fragmented records and improves farm management.

---

## 21. Phase 3 Implementation Tasks

### 21.1 Record Management Foundation

Establish a shared record-management architecture.

Records must support:

- Appropriate livestock associations.
- Species-specific requirements.
- Record dates.
- Relevant quantities.
- Applicable measurement units.
- Supporting descriptions.
- Authorized record creation.
- Record history.
- Appropriate correction workflows.

### 21.2 Supported Record Categories

Implement finalized record categories, including:

- Feeding.
- Health.
- Vaccination.
- Medication.
- Breeding.
- Births.
- Mortality.
- Production.
- Acquisitions.
- Sales.
- Transfers.
- Expenses.
- Income.
- Other approved farm activities.

### 21.3 Species-Specific Record Behavior

Record forms must adapt to the selected species and activity.

For example:

- Egg production must be available where applicable.
- Milk production must be available where applicable.
- Group feeding records must support appropriate population references.
- Individual animal health records must retain the correct animal association.

Do not display irrelevant fields simply because they exist for another species.

### 21.4 Inventory Integration

Operational records must automatically update applicable livestock inventory information.

Examples:

- Births increase relevant population values.
- Sales decrease active livestock inventory.
- Deaths update livestock status or group population.
- Acquisitions increase relevant population values.
- Transfers update applicable ownership or farm relationships.

Related changes must be processed through reliable backend transactions.

### 21.5 Financial Record Integration

Implement:

- Income records.
- Expense records.
- Recorded transaction values.
- Payment status.
- Amount received.
- Outstanding amounts.
- Relevant cash flow summaries.

A completed livestock sale must update the appropriate livestock inventory and financial records.

Financial summaries must distinguish actual receipts from expected income.

Do not introduce payment processing or escrow.

### 21.6 Farmer Dashboard

Implement meaningful dashboard information derived from actual records.

Relevant information includes:

- Livestock population.
- Species distribution.
- Recent activities.
- Health information.
- Production summaries.
- Income and expenses.
- Relevant alerts.
- Upcoming activities where supported.

Dashboard statistics must not be hardcoded.

### 21.7 Record History and Search

Implement appropriate:

- Record filtering.
- Record searching.
- Date-based navigation.
- Record details.
- Historical review.
- Correction mechanisms.

---

## 22. Phase 3 Deliverables

- Functional digital record keeping.
- Species-aware record forms.
- Integrated inventory updates.
- Financial record management.
- Backend-backed farmer dashboard.
- Searchable operational history.

---

## 23. Phase 3 Completion Criteria

- Farmers can create and retrieve supported records.
- Record forms display appropriate species-specific fields.
- Inventory changes reflect recorded operational activities.
- Financial records distinguish received and outstanding amounts.
- Invalid operations cannot produce inconsistent inventory values.
- Duplicate submissions do not cause unintended population or financial changes.
- Record corrections maintain appropriate history.
- Dashboard values reflect actual backend data.
- Relevant workflow and data integrity tests pass.

---

# PHASE 4: DISEASE SURVEILLANCE AND DIGITAL EXTENSION

## 24. Phase 4 Objective

Improve disease reporting, early risk identification, institutional response and existing digital extension service delivery.

---

## 25. Phase 4 Implementation Tasks

### 25.1 Farmer Health Reporting

Implement a simple reporting workflow supporting:

- Affected animal or livestock group.
- Observed symptoms.
- Number of affected animals.
- Relevant dates.
- Location information.
- Supporting descriptions.
- Optional supporting media.
- Appropriate urgency information.

Farmers must receive confirmation that their report has been successfully submitted.

### 25.2 Disease Risk Identification

Implement structured, rule-based risk identification using approved criteria.

The system may identify:

- Unusual mortality.
- Multiple affected animals.
- Repeated symptom reports.
- Relevant geographic concentrations.
- Potentially urgent health concerns.

Risk flags must support professional review.

They must not be presented as confirmed diagnoses.

### 25.3 Institutional Disease Management

Implement authorized officer workflows for:

- Reviewing submitted reports.
- Prioritizing cases.
- Assigning cases.
- Requesting additional information.
- Recording assessments.
- Coordinating appropriate responses.
- Monitoring case progress.
- Resolving cases.

Veterinary verification must be restricted to appropriately qualified and authorized personnel.

### 25.4 Disease Alerts

Implement controlled alert creation and distribution.

Alerts must support:

- Approved message content.
- Relevant geographic areas.
- Relevant livestock species.
- Targeted recipients.
- Applicable urgency.
- Publication status.
- Delivery tracking where available.

Unverified farmer reports must not automatically generate confirmed outbreak announcements.

### 25.5 Extension Worker Management

Implement extension worker capabilities for:

- Assigned farmers.
- Assigned locations where applicable.
- Farmer assistance.
- Field visits.
- Case management.
- Relevant field observations.
- Follow-up activities.
- Communication.

### 25.6 Farmer Support Requests

Implement workflows allowing farmers to:

- Request assistance.
- Describe operational challenges.
- Receive appropriate guidance.
- Communicate with assigned personnel.
- Monitor request status.

### 25.7 Advisory Management

Implement controlled institutional advisory workflows.

Authorized officers must be able to publish relevant:

- Animal health guidance.
- Feeding guidance.
- Livestock management information.
- Disease prevention advisories.
- Other approved extension information.

### 25.8 Veterinary Referral Support

Support approved referrals to relevant veterinary professionals or services.

Do not implement a comprehensive veterinary practice management application.

### 25.9 Existing Extension Service Enhancement

The system must complement existing L-PRES digital extension services.

Where authorized external integration is unavailable, provide functional internal workflows that can be integrated later.

Do not falsely represent internal workflows as connected to existing institutional systems.

AI-assisted extension guidance remains deferred from the initial version.

---

## 26. Phase 4 Deliverables

- Farmer health reporting.
- Disease risk identification.
- Institutional case management.
- Controlled disease alerts.
- Extension worker workspace functionality.
- Farmer support requests.
- Approved advisory workflows.
- Veterinary referral support.

---

## 27. Phase 4 Completion Criteria

- Farmers can submit health reports.
- Reports reach authorized personnel.
- Suspected disease information remains distinct from verified information.
- Authorized officers can manage and resolve cases.
- Approved disease alerts reach the intended audience through supported channels.
- Extension workers can manage assigned responsibilities.
- Farmers can request assistance and review responses.
- Unauthorized users cannot access restricted health information.
- Relevant workflow and permission tests pass.

---

# PHASE 5: AGRICULTURAL EXCHANGE AND INSTITUTIONAL MARKET LINKAGES

## 28. Phase 5 Objective

Strengthen agricultural value chain participation through institutional market connections and circular resource exchange.

---

## 29. Phase 5 Implementation Tasks

### 29.1 Crop Farmer Workspace

Implement a lightweight crop farmer workspace supporting:

- Farmer profile.
- Resource listings.
- Agricultural by-product availability.
- Manure requests.
- Relevant exchange activity.
- Communication.

The workspace must not include unrelated crop management functionality.

### 29.2 Agricultural By-Product Exchange

Allow crop farmers to list potentially suitable agricultural by-products.

Examples include:

- Groundnut haulms.
- Cowpea residues.
- Maize residues.
- Other approved agricultural resources.

Listings must support:

- Resource type.
- Quantity.
- Measurement unit.
- Availability.
- Location.
- Description.
- Optional asking price.
- Relevant contact information.
- Quality and safety information.

Listing availability does not establish suitability for animal consumption.

### 29.3 Feed Discovery

Allow livestock farmers to:

- Discover available resources.
- Filter relevant listings.
- View listing information.
- Express interest.
- Contact listing owners.
- Manage relevant exchange requests.

### 29.4 Manure Exchange

Allow livestock farmers to list properly processed manure.

Allow crop farmers to:

- Discover available manure.
- Submit requests.
- Communicate with livestock farmers.
- Track relevant exchange status.

Appropriate processing and safety information must be supported.

### 29.5 Exchange Lifecycle

Implement appropriate exchange states covering:

- Available.
- Interest expressed.
- Under discussion.
- Reserved where applicable.
- Completed.
- Cancelled.
- Unavailable.

The exact state model must follow approved business logic.

Do not introduce escrow or payment processing.

### 29.6 Livestock Market Availability

Allow livestock farmers to indicate livestock available for institutional market engagement.

Availability must reference eligible livestock records.

Farmers must control whether their relevant livestock information is visible to authorized market partners.

### 29.7 Institutional Market Partner Workspace

Implement an approved market partner workspace supporting:

- Available livestock.
- Relevant livestock information.
- Farmer communication.
- Expressions of interest.
- Engagement status.
- Partner profile.

PLACOM is a relevant identified institutional partner.

The workspace must be adaptable to other authorized commodity marketing institutions.

### 29.8 Institutional Market Engagement

Implement workflows connecting farmers to authorized market partners.

The system must support relevant engagement without creating an independent direct-to-consumer livestock marketplace.

The platform must not claim to guarantee fair prices or completed sales.

### 29.9 External Partner Integration Boundary

Establish appropriate integration boundaries for future authorized connections to PLACOM or other approved institutions.

The internal partner workspace must function without requiring an unavailable external API.

Live institutional integration must only be implemented with the necessary authorization and technical access.

---

## 30. Phase 5 Deliverables

- Functional crop farmer workspace.
- Agricultural by-product listings.
- Feed discovery.
- Manure exchange.
- Exchange request management.
- Livestock market availability.
- Institutional market partner workspace.
- Partner engagement workflows.

---

## 31. Phase 5 Completion Criteria

- Crop farmers can publish relevant agricultural resource listings.
- Livestock farmers can discover and engage with available listings.
- Livestock farmers can publish appropriately described manure listings.
- Crop farmers can discover and request manure.
- Participants can communicate through authorized workflows.
- Exchange status changes follow approved business rules.
- Farmers can make eligible livestock available to approved partners.
- Authorized market partners can discover and engage with farmers.
- Farmer visibility preferences are respected.
- No payment or escrow functionality has been introduced.
- Relevant exchange and authorization tests pass.

---

# PHASE 6: GPS TRACKING AND LIVESTOCK SECURITY

## 32. Phase 6 Objective

Implement functional GPS-enabled livestock tracking and security monitoring through integration with supported physical hardware.

GPS tracking is a required first-version capability.

Hardware-dependent development must begin early enough to avoid delaying final system integration.

---

## 33. Phase 6 Implementation Tasks

### 33.1 Hardware Integration Planning

Collaborate with the embedded systems engineer to establish:

- Device specifications.
- GPS module capabilities.
- Communication protocol.
- Connectivity requirements.
- Power requirements.
- Reporting intervals.
- Device identity.
- Device authentication.
- Telemetry format.
- Supported security events.
- Expected operating limitations.

Do not invent hardware specifications before they are established.

### 33.2 Hardware Documentation

Create:

docs/11-HARDWARE-INTEGRATION.md

The document must reflect the actual supported hardware and communication contract.

It must be updated when device capabilities or communication requirements change.

### 33.3 Device Registry

Implement:

- Unique device identities.
- Device registration.
- Device status.
- Authorized device ownership.
- Device authentication.
- Device activation and deactivation.

### 33.4 Device Pairing

Allow authorized users to associate supported devices with eligible livestock records.

Pairing may use:

- Device identifiers.
- Pairing codes.
- QR codes.
- Other approved identification mechanisms.

The selected mechanism must reflect the actual device capabilities.

### 33.5 Telemetry Ingestion

Implement authenticated processing of supported hardware telemetry.

The ingestion workflow must:

- Authenticate the device.
- Validate the payload.
- Resolve the associated livestock identity.
- Validate coordinates.
- Validate timestamps.
- Handle duplicate events.
- Handle delayed events.
- Handle out-of-order events.
- Persist relevant telemetry.
- Update the latest known device state.

### 33.6 GPS Tracking Interface

Implement a farmer-facing livestock tracking experience supporting:

- Latest known location.
- Map-based visualization.
- Relevant livestock identity.
- Location timestamps.
- Movement history.
- Device status.
- Tracking availability.
- Relevant security information.

Additional information may include battery status and signal quality where supported.

### 33.7 Movement Monitoring

Implement supported movement monitoring capabilities.

Depending on hardware and agreed configuration, these may include:

- Movement events.
- Geofence monitoring.
- Unexpected movement.
- Device disconnection.
- Supported tamper events.

Movement monitoring rules must be appropriate to actual hardware capabilities.

### 33.8 Security Alerts

Implement relevant security alerts.

Alerts must distinguish between:

- Unusual movement.
- Potential security incidents.
- Device connectivity issues.
- Confirmed theft reports.

Unusual movement must not automatically be classified as confirmed theft.

### 33.9 Missing Livestock Reporting

Implement workflows allowing authorized farmers to report missing livestock.

Relevant incident information may include:

- Livestock identity.
- Last known location.
- Relevant timestamps.
- Supporting descriptions.
- Relevant tracking information.
- Incident status.

Authorized institutional officers must be able to review applicable incidents.

### 33.10 Traceability

Maintain appropriate historical information covering:

- Livestock identity.
- Ownership.
- Device associations.
- Movement history.
- Relevant security incidents.
- Authorized transfers.

### 33.11 Physical Hardware Verification

Conduct tests using supported physical GPS hardware.

Verify:

- Device registration.
- Device authentication.
- Telemetry transmission.
- Backend ingestion.
- Livestock association.
- Location accuracy within supported device limits.
- Location display.
- Movement history.
- Applicable alert generation.
- Connectivity interruption behavior.
- Device reconnection behavior.

Simulated telemetry may support development and automated testing.

However, successful simulation must not be treated as proof of physical hardware integration.

---

## 34. Phase 6 Deliverables

- Documented hardware communication contract.
- Device registry.
- Secure device pairing.
- Authenticated telemetry ingestion.
- Functional GPS tracking.
- Movement history.
- Supported security alerts.
- Missing livestock reporting.
- Physical hardware test results.

---

## 35. Phase 6 Completion Criteria

- Supported physical GPS hardware communicates with the backend.
- Devices are authenticated.
- Telemetry is associated with the correct livestock identity.
- Unauthorized device submissions are rejected.
- GPS information is displayed accurately.
- Last known and current reported locations are distinguished.
- Movement history is retained appropriately.
- Supported security events generate the expected alerts.
- Missing livestock incidents can be reported and reviewed.
- Hardware limitations are documented.
- Physical hardware verification has been completed.
- Relevant telemetry and security tests pass.

If a hardware-dependent task is blocked, document the exact dependency and continue independent software development.

Do not mark the complete GPS integration as finished until physical hardware verification succeeds.

---

# PHASE 7: COMMUNICATION AND INSTITUTIONAL COORDINATION

## 36. Phase 7 Objective

Establish reliable bidirectional communication between farmers, extension workers, approved market partners and L-PRES personnel.

Communication infrastructure should be established progressively during earlier phases wherever dependent workflows require it.

This phase consolidates and verifies those capabilities.

---

## 37. Phase 7 Implementation Tasks

### 37.1 Shared Messaging

Implement a shared messaging capability supporting authorized communication between relevant participants.

Messaging must support:

- Conversation creation.
- Authorized participants.
- Message submission.
- Message history.
- Unread message indicators.
- Relevant conversation context.
- Appropriate access restrictions.

Users must not gain unrestricted access to unrelated institutional or farmer accounts.

### 37.2 Institutional Announcements

Implement authorized announcement workflows.

Announcements must support:

- Message content.
- Relevant audience.
- Publication status.
- Publication time.
- Applicable geographic targeting.
- Applicable livestock species targeting.

### 37.3 Shared Notification Service

Establish a centralized notification service.

Relevant notification categories include:

- Health report updates.
- Disease alerts.
- Extension advisories.
- Farmer support updates.
- Security alerts.
- Agricultural exchange updates.
- Market engagement updates.
- New messages.
- Institutional announcements.

### 37.4 Notification Delivery

Implement reliable in-app notification delivery.

Where additional communication channels are available and approved, support them through controlled delivery mechanisms.

Additional channels must not become mandatory dependencies for core platform functionality.

### 37.5 Delivery State Management

The system must distinguish between:

- Notification creation.
- Queued delivery.
- Sent status.
- Confirmed delivery where supported.
- Failed delivery.
- Read status where applicable.

### 37.6 Institutional Communication Oversight

Allow authorized institutional officers to monitor relevant communication activity.

Access must respect institutional responsibilities and privacy boundaries.

Do not provide unrestricted access to private conversations without an approved operational and legal basis.

---

## 38. Phase 7 Deliverables

- Shared messaging.
- Institutional announcements.
- Shared notifications.
- Targeted communication.
- Relevant delivery tracking.
- Communication access controls.

---

## 39. Phase 7 Completion Criteria

- Authorized participants can exchange messages.
- Unauthorized participants cannot access protected conversations.
- Institutional officers can publish authorized announcements.
- Targeted notifications reach the correct application users.
- Notification statuses accurately reflect available delivery evidence.
- Application modules use shared communication infrastructure.
- Relevant communication and permission tests pass.

---

# PHASE 8: INTEGRATED WORKSPACE COMPLETION

## 40. Phase 8 Objective

Ensure that all five application workspaces operate as one coherent institutional platform.

---

## 41. Phase 8 Implementation Tasks

### 41.1 Livestock Farmer Workspace Completion

Verify integration of:

- Farmer onboarding.
- Farm management.
- Livestock registration.
- Farm records.
- Financial records.
- Health reporting.
- Disease alerts.
- GPS tracking.
- Security reporting.
- Agricultural exchange.
- Institutional market access.
- Extension support.
- Communication.

### 41.2 Crop Farmer Workspace Completion

Verify integration of:

- Crop farmer onboarding.
- Agricultural resource listings.
- Manure discovery.
- Exchange requests.
- Communication.
- Relevant profile management.

### 41.3 Institutional Market Partner Workspace Completion

Verify integration of:

- Approved partner access.
- Available livestock.
- Relevant livestock information.
- Farmer engagement.
- Communication.
- Partner profile management.

### 41.4 Extension Worker Workspace Completion

Verify integration of:

- Assigned farmers.
- Field visit management.
- Health and support cases.
- Advisory access.
- Farmer communication.
- Follow-up activities.

### 41.5 L-PRES Administrative Workspace Completion

Implement and verify authorized institutional capabilities covering:

- Farmer oversight.
- Livestock oversight.
- Disease surveillance.
- Extension coordination.
- Institutional communication.
- Livestock security.
- Agricultural exchange.
- Market linkages.
- Relevant reporting.
- User management.
- Permission management.

### 41.6 Institutional Dashboard

Dashboard information must reflect actual backend data.

Relevant indicators may include:

- Registered farmers.
- Registered livestock.
- Species distribution.
- Geographic distribution where appropriate.
- Reported health cases.
- Verified disease information.
- Extension activities.
- Market engagement.
- Agricultural exchange activity.
- Reported security incidents.
- Connected device information.

Metrics must be accurately defined.

For example, the number of submitted health reports must not be presented as the number of confirmed disease outbreaks.

### 41.7 Cross-Workspace Integration

Verify complete workflows involving multiple user roles.

Examples:

Workflow A:

- Farmer submits a health report.
- Authorized officer receives the report.
- Officer reviews or assigns the case.
- Relevant extension worker responds.
- Farmer receives an update.
- Case history remains available.

Workflow B:

- Crop farmer lists agricultural by-products.
- Livestock farmer discovers the listing.
- Farmer expresses interest.
- Participants communicate.
- Exchange status is updated.

Workflow C:

- Livestock farmer lists eligible livestock availability.
- Approved market partner discovers the livestock.
- Partner expresses interest.
- Participants communicate.
- Engagement status is updated.

Workflow D:

- GPS device submits a location event.
- Backend authenticates and processes the event.
- Farmer sees the updated location.
- A supported security condition generates an alert.
- Authorized personnel review the incident where applicable.

Workflow E:

- Farmer records a livestock sale.
- Inventory updates correctly.
- Relevant financial records are created or updated.
- Farmer dashboard reflects the resulting changes.

---

## 42. Phase 8 Deliverables

- Five functional application workspaces.
- Integrated cross-role workflows.
- Institutional operations dashboard.
- Consistent shared data.
- Role-appropriate navigation.
- Complete user-facing operational interfaces.

---

## 43. Phase 8 Completion Criteria

- All five workspaces are operational.
- Core functionality is accessible through appropriate navigation.
- Cross-role workflows function end to end.
- Shared records remain consistent.
- Dashboard information reflects actual data.
- Institutional permissions are correctly enforced.
- No critical operational workflow relies solely on mock data.
- Required functionality is accessible on supported mobile and desktop devices.

---

# PHASE 9: TESTING, SECURITY HARDENING AND PERFORMANCE

## 44. Phase 9 Objective

Verify that the integrated system is reliable, secure, usable and suitable for institutional evaluation.

Testing must occur throughout implementation.

This phase provides comprehensive verification before final delivery.

---

## 45. Phase 9 Implementation Tasks

### 45.1 Functional Testing

Test all finalized core workflows.

Verify:

- Valid operations.
- Invalid operations.
- Expected state transitions.
- Error handling.
- Empty states.
- Duplicate submissions.
- Interrupted operations.
- Relevant recovery behavior.

### 45.2 Backend Testing

Test:

- Business logic.
- API validation.
- Database operations.
- Transaction consistency.
- Authentication.
- Authorization.
- Device ingestion.
- Notification processing.
- External integration boundaries.

### 45.3 Frontend Testing

Verify:

- Navigation.
- Forms.
- Responsive layouts.
- Loading states.
- Error states.
- Empty states.
- Accessibility.
- User feedback.
- API integration.
- Session expiration behavior.

### 45.4 Cross-Role Authorization Testing

Test attempts to:

- Access another farmer's records.
- Modify unauthorized livestock.
- Access restricted health information.
- Publish unauthorized advisories.
- Change institutional permissions.
- Access restricted GPS information.
- Pair unauthorized devices.
- Submit unauthenticated telemetry.
- Access protected conversations.

Unauthorized operations must be rejected by the backend.

### 45.5 Data Integrity Testing

Verify:

- Livestock population consistency.
- Group and individual registration consistency.
- Financial record consistency.
- Correct status transitions.
- Record correction behavior.
- Device association history.
- Duplicate event handling.
- Cross-module transactional consistency.

### 45.6 Physical Hardware Testing

Conduct comprehensive verification of supported GPS hardware.

Record:

- Test conditions.
- Actual device used.
- Software version.
- Connectivity conditions.
- Observed location behavior.
- Reporting intervals.
- Alert behavior.
- Failure conditions.
- Known limitations.

### 45.7 Security Review

Review the implementation against:

docs/14-SECURITY-AND-PRIVACY.md

Resolve critical security weaknesses before further use.

### 45.8 Performance Review

Assess:

- Application load time.
- API response behavior.
- Database query efficiency.
- Large list handling.
- Mobile performance.
- Low-bandwidth behavior.
- GPS telemetry processing.
- Notification processing.

Avoid unsupported performance claims.

### 45.9 Usability Testing

Conduct approved usability testing where participants are available.

Relevant tasks include:

- Registering livestock.
- Recording farm activities.
- Submitting health reports.
- Discovering agricultural resources.
- Engaging with market partners.
- Viewing livestock location.
- Responding to farmer support requests.

Record observed behavior rather than relying only on participant opinions.

### 45.10 KPI Evaluation

Evaluate the finalized project targets:

Core Task Coverage:

- Target: 100% of agreed core tasks by Day 14.

Task Success:

- Target: At least 80% successful completion of assessed tasks.

Record-Entry Efficiency:

- Target: At least 25% reduction in record-entry time compared with a comparable manual workflow.

Critical Issues:

- Target: Zero unresolved critical issues before further use.

Additional evaluation should cover:

- Correct livestock inventory updates.
- Disease report routing.
- Advisory delivery.
- GPS hardware integration.
- Relevant exchange workflows.
- Institutional coordination.

Actual results must be based on recorded evidence.

Do not report targets as achieved before measurement.

If a meaningful baseline or approved participant group is unavailable, record the limitation rather than inventing results.

### 45.11 Testing Documentation

Create and maintain:

docs/13-TESTING-AND-QUALITY-ASSURANCE.md

The document must include:

- Test strategy.
- Test environment.
- Test coverage.
- Executed test cases.
- Test results.
- Known failures.
- Hardware verification.
- Security verification.
- KPI measurements.
- Remaining limitations.

---

## 46. Phase 9 Deliverables

- Functional test results.
- Integration test results.
- Authorization test results.
- Hardware verification results.
- Security assessment.
- Performance assessment.
- Usability findings.
- KPI evaluation.
- Issue resolution records.
- Updated implementation status.

---

## 47. Phase 9 Completion Criteria

- Agreed core workflows have been tested.
- Critical backend and authorization tests pass.
- Frontend builds successfully.
- Database migrations have been verified.
- Supported physical GPS hardware has been tested.
- Critical data integrity failures have been resolved.
- No unresolved critical security issues remain before further use.
- KPI results are recorded accurately.
- Remaining limitations are documented.
- The system is ready for controlled institutional evaluation.

---

# PHASE 10: DEPLOYMENT, DOCUMENTATION AND HANDOVER

## 48. Phase 10 Objective

Prepare the application for demonstration, institutional review, technical handover and potential future adoption.

---

## 49. Phase 10 Implementation Tasks

### 49.1 Deployment Preparation

Establish:

- Reproducible application builds.
- Environment configuration.
- Database provisioning requirements.
- Migration procedures.
- Secure credential configuration.
- Application health checks.
- Deployment procedures.
- Recovery procedures.

### 49.2 Demonstration Environment

Prepare a controlled demonstration environment.

Use:

- Fictional farmer records.
- Generated livestock information.
- Approved non-sensitive data.
- Clearly identified demonstration scenarios.

Do not use sensitive institutional or farmer records without authorization.

### 49.3 Demonstration Accounts

Prepare appropriate demonstration accounts for the five application workspaces.

Demonstration credentials must not be reused as production credentials.

Demonstration accounts must be isolated from unauthorized real-world operations.

### 49.4 Product Demonstration Preparation

Prepare realistic end-to-end demonstration scenarios showing:

1. Livestock registration.
2. Digital record keeping.
3. Automatic inventory updates.
4. Financial record updates.
5. Disease reporting.
6. Institutional response.
7. Extension support.
8. Agricultural by-product exchange.
9. Manure exchange.
10. Institutional market engagement.
11. Physical GPS tracking.
12. Security alerts.
13. Institutional monitoring.
14. Bidirectional communication.

The demonstration must explain the operational benefit of each workflow.

Avoid presenting the application as a collection of unrelated features.

### 49.5 User Documentation

Prepare concise user guidance covering the relevant workspaces.

Documentation must explain:

- Account access.
- Navigation.
- Core workflows.
- User responsibilities.
- Relevant limitations.
- Appropriate support procedures.

### 49.6 Technical Documentation

Ensure the following implementation-specific documents are complete and accurate:

- docs/09-DATABASE-SCHEMA.md
- docs/10-API-DOCUMENTATION.md
- docs/11-HARDWARE-INTEGRATION.md
- docs/13-TESTING-AND-QUALITY-ASSURANCE.md
- docs/15-IMPLEMENTATION-STATUS.md
- docs/16-DECISION-LOG.md
- docs/17-DEPLOYMENT-AND-HANDOVER.md

Update the root README.md to reflect the actual project.

### 49.7 Handover Documentation

Create:

docs/17-DEPLOYMENT-AND-HANDOVER.md

Include:

- Application architecture summary.
- Software dependencies.
- Hardware dependencies.
- Environment requirements.
- Deployment instructions.
- Database setup.
- Migration procedures.
- Account administration.
- Backup requirements.
- Recovery procedures.
- Operational responsibilities.
- Maintenance requirements.
- Known limitations.
- Remaining integration dependencies.
- Relevant infrastructure costs.
- Recommended next steps.

### 49.8 Institutional Review

Prepare the application for review by relevant L-PRES personnel.

Capture:

- Feedback.
- Requested changes.
- Operational concerns.
- Adoption requirements.
- Integration opportunities.
- Data protection requirements.
- Further testing requirements.

Institutional feedback must be documented separately from assumptions made by the development team.

### 49.9 Future Adoption Readiness

Identify requirements for potential institutional adoption.

These may include:

- Production infrastructure.
- Formal institutional authorization.
- Data governance arrangements.
- Staff training.
- Approved system integrations.
- Hardware procurement.
- Device maintenance.
- Operational support.
- Security and privacy assessments.
- Long-term ownership arrangements.

Successful prototype delivery does not automatically authorize production deployment or institutional procurement.

---

## 50. Phase 10 Deliverables

- Deployable application.
- Controlled demonstration environment.
- Demonstration scenarios.
- User documentation.
- Technical documentation.
- Hardware documentation.
- Test evidence.
- KPI results.
- Handover package.
- Institutional feedback record.
- Recommended next steps.

---

## 51. Phase 10 Completion Criteria

- The application can be deployed reproducibly.
- Required operational configuration is documented.
- Database setup and migrations are documented.
- All five workspaces can be demonstrated.
- GPS tracking can be demonstrated using supported hardware.
- Known limitations are accurately disclosed.
- Documentation reflects actual functionality.
- Critical security issues have been resolved before further use.
- Institutional review materials are prepared.
- The handover package is complete.

---

## 52. MIC Development Schedule

The MIC development schedule covers 21 days.

Day 1: 11 December 2026.

Day 21: 31 December 2026.

The engineering phases must be coordinated with the following institutional development schedule.

### Days 1–3: 11–13 December

Activities:

- Identify organizational challenges.
- Collect available problem information.
- Establish product direction.
- Review the existing application.
- Identify relevant stakeholders.

Deliverables:

- Problem brief.
- Initial evidence log.
- Defined product direction.

Owner:

Pererat Timothy.

### Days 4–7: 14–17 December

Activities:

- Finalize product requirements.
- Establish technical direction.
- Prepare the prototype.
- Prepare demonstration scenarios.
- Establish KPI targets.
- Prepare and deliver the final MIC pitch.

Deliverables:

- Product specifications.
- Technical documentation.
- Prototype.
- Pitch presentation.
- KPI plan.

Final MIC Pitch:

17 December 2026.

Pitch Presenter:

Ramla Aminu.

Coordination:

Pererat Timothy.

### Days 8–10: 18–20 December

Activities:

- Conduct the scheduled institutional discussion.
- Validate relevant operational details.
- Continue core software implementation.
- Refine livestock management workflows.
- Advance GPS hardware integration.

Deliverables:

- Institutional feedback.
- Updated implementation priorities where necessary.
- Functional core workflows.
- Hardware integration progress.

Institutional discussion:

18 December 2026.

Owners:

Pererat Timothy, Ramla Aminu and Abdulsalam Abdulwasiu.

### Days 11–14: 21–24 December

Activities:

- Complete agreed core workflows.
- Integrate operational modules.
- Refine institutional workspaces.
- Advance disease surveillance and extension workflows.
- Complete relevant exchange and market workflows.
- Integrate GPS tracking and security capabilities.
- Conduct internal verification.

Deliverables:

- Integrated, reviewable prototype.
- Core task coverage assessment.
- Internal test evidence.

Owners:

Development team.

Target:

100% coverage of agreed core tasks by Day 14.

### Days 15–17: 25–27 December

Activities:

- Conduct functional testing.
- Conduct approved usability testing where available.
- Verify GPS hardware behavior.
- Measure relevant KPIs.
- Identify implementation weaknesses.

Deliverables:

- Test results.
- Hardware verification evidence.
- KPI measurements.
- Feedback.
- Issue resolution list.

Owners:

Development team.

### Days 18–20: 28–30 December

Activities:

- Resolve identified issues.
- Improve reliability.
- Retest critical workflows.
- Finalize documentation.
- Prepare deployment procedures.
- Prepare handover materials.

Deliverables:

- Refined application.
- Updated test results.
- Deployment documentation.
- User guidance.
- Handover package.

Owners:

Pererat Timothy and development team.

Target:

Zero unresolved critical issues before further use.

### Day 21: 31 December

Activities:

- Demonstrate completed workflows.
- Present measured KPI results.
- Present hardware capabilities.
- Review implementation limitations.
- Deliver documentation.
- Establish recommended next steps.

Deliverables:

- Final demonstration.
- KPI results.
- Technical documentation.
- Handover package.
- Recommendations for continued institutional collaboration.

Participants:

Development team, relevant L-PRES representatives and MIC hub representatives, subject to their availability.

The final date does not imply automatic institutional deployment approval.

---

## 53. Parallel Development Strategy

The software and hardware workstreams should progress concurrently.

### Software Workstream

Focus on:

- Application foundations.
- Authentication.
- Livestock registry.
- Farm records.
- Institutional workspaces.
- Disease surveillance.
- Agricultural exchange.
- Market linkages.
- Communication.
- Testing.

### Hardware Workstream

Focus on:

- Device development.
- GPS functionality.
- Device communication.
- Telemetry specifications.
- Power and connectivity considerations.
- Device authentication support.
- Physical device verification.

### Integration Workstream

Focus on:

- Hardware communication contracts.
- Device registration.
- Device pairing.
- Telemetry processing.
- GPS visualization.
- Movement monitoring.
- Security alerts.
- End-to-end hardware and software testing.

The hardware communication contract should be established as early as practical.

The software team must not wait until all physical hardware development is complete before implementing independent device-management functionality.

Simulated telemetry may be used to develop and test software integration while physical hardware is being prepared.

Simulation must remain clearly identified.

---

## 54. Implementation Dependencies

The agent must respect the following primary dependencies.

Authentication and authorization must precede protected operational functionality.

Farm management must precede livestock registration.

Livestock registration must precede dependent livestock records.

Authoritative livestock inventory must precede automatic operational inventory updates.

Livestock identities must precede permanent device associations.

Device authentication must precede acceptance of operational telemetry.

Telemetry ingestion must precede verified GPS tracking.

Health reporting must precede disease case management.

Disease verification must precede publication of confirmed disease information.

Farmer and partner authorization must precede institutional market engagement.

Resource listings must precede exchange requests.

Shared communication infrastructure must support dependent messaging and notification workflows.

Operational modules must produce reliable data before their metrics are included in institutional dashboards.

External institutional authorization must precede live external integrations.

Testing and security verification must precede readiness claims.

Independent implementation tasks may proceed in parallel where these dependencies are respected.

---

## 55. Development Workflow

For every implementation task, the agent must follow this workflow:

1. Read the relevant approved documentation.
2. Inspect the existing implementation.
3. Identify affected application components.
4. Identify technical dependencies.
5. Establish an appropriate implementation approach.
6. Implement backend and database changes where required.
7. Implement frontend integration.
8. Apply authorization requirements.
9. Handle relevant error conditions.
10. Add or update tests.
11. Execute relevant verification commands.
12. Review implementation changes.
13. Update relevant technical documentation.
14. Update implementation status.
15. Record consequential architectural decisions.

Do not begin unrelated refactoring while implementing a specific task unless it is required for correctness or documented as necessary technical work.

---

## 56. Vertical Feature Implementation

Features should be implemented as complete vertical workflows wherever practical.

A vertical workflow may include:

- Database changes.
- Backend services.
- API endpoints.
- Authorization.
- Frontend interfaces.
- Validation.
- Notifications.
- Related state updates.
- Tests.
- Documentation.

For example, livestock registration is not complete when only a registration form exists.

It is complete when:

- The form accepts appropriate information.
- The backend validates the request.
- Ownership is correctly assigned.
- The livestock record is persisted.
- Inventory reflects the registration.
- The farmer can retrieve the record.
- Unauthorized access is prevented.
- Relevant tests pass.

This principle applies to every operational feature.

---

## 57. Scope Management

The finalized first-version scope must remain the implementation priority.

Do not introduce:

- Comprehensive crop farm management.
- Comprehensive veterinary practice management.
- Online payment processing.
- Escrow.
- Independent direct-to-consumer livestock marketplaces.
- Unapproved live institutional integrations.
- Voice-assisted record keeping.
- AI-generated veterinary diagnosis.
- Unnecessary administrative modules.
- Unnecessary infrastructure complexity.

Future capabilities may be documented without being implemented.

Scope changes must be explicitly authorized and recorded.

Institutional feedback that materially changes product requirements must be reflected in the appropriate source-of-truth documents.

---

## 58. Handling External Dependencies

Some capabilities depend on external resources.

Examples include:

- Physical GPS devices.
- Device connectivity.
- PLACOM participation.
- Existing L-PRES system access.
- Institutional integration documentation.
- Notification providers.
- Approved user testing.
- Institutional data access.

When an external dependency is unavailable, the agent must:

1. Identify the exact dependency.
2. Document the affected functionality.
3. Identify independent implementation work.
4. Establish appropriate integration boundaries.
5. Use approved internal workflows or clearly labeled simulation where useful.
6. Avoid misrepresenting unavailable integrations as functional.
7. Record the requirements necessary to complete the dependency.

Do not block the entire project because one external integration is unavailable.

However, do not silently remove finalized capabilities from the implementation scope.

---

## 59. Implementation Status Management

The agent must maintain:

docs/15-IMPLEMENTATION-STATUS.md

The document must remain an accurate representation of the actual project state.

Every tracked feature or task must have an appropriate status.

Supported statuses:

- NOT STARTED
- IN PROGRESS
- IMPLEMENTED
- VERIFIED
- BLOCKED
- DEFERRED

Status definitions:

NOT STARTED:

No implementation work has been completed.

IN PROGRESS:

Implementation has begun but required functionality is incomplete.

IMPLEMENTED:

The required code exists, but full verification has not been completed.

VERIFIED:

The functionality has been implemented and relevant completion criteria have been satisfied through actual verification.

BLOCKED:

Progress depends on a specific unresolved technical or external dependency.

DEFERRED:

The functionality has been explicitly excluded from the current implementation period.

Do not classify incomplete first-version functionality as deferred without authorization.

A feature must not be marked VERIFIED solely because its code exists.

---

## 60. Implementation Status Document Structure

The implementation status document should contain:

- Current development phase.
- Overall implementation summary.
- Phase-by-phase status.
- Feature-by-feature status.
- Completed work.
- Current work.
- Remaining work.
- Known blockers.
- Technical dependencies.
- Test results.
- Hardware integration status.
- Institutional integration status.
- Known limitations.
- Next implementation priorities.
- Last updated information.

Recommended feature tracking structure:

| Feature | Phase | Status | Verification | Notes |
|---------|-------|--------|--------------|-------|

The agent must update the document after meaningful implementation progress.

Do not invent implementation percentages.

If progress percentages are used, they must be derived from a defined and measurable task inventory.

---

## 61. Architectural Decision Management

The agent must maintain:

docs/16-DECISION-LOG.md

Record consequential decisions involving:

- Architecture.
- Database design.
- Authentication.
- Authorization.
- Integration patterns.
- Hardware communication.
- Infrastructure.
- Significant dependency changes.
- Data consistency.
- Security.
- Product scope interpretation.

Each decision should include:

- Decision identifier.
- Date.
- Context.
- Problem.
- Alternatives considered.
- Selected approach.
- Technical justification.
- Relevant trade-offs.
- Security implications.
- Implementation impact.
- Decision status.

Do not create unnecessary decision records for trivial implementation details.

The purpose is to preserve consequential engineering context across development sessions.

---

## 62. Git and Change Management

All implementation work must be tracked through version control.

The agent must:

- Inspect repository status before modifying files.
- Preserve unrelated user changes.
- Make logically grouped changes.
- Avoid unnecessary modifications.
- Use meaningful commit messages when committing is authorized.
- Maintain understandable change history.
- Avoid committing secrets.
- Avoid committing unnecessary generated artifacts.
- Review changes before considering work complete.

Do not perform destructive Git operations without explicit authorization.

Do not overwrite existing user work.

Do not force-push changes without explicit authorization.

Do not merge pull requests or deploy changes without the required authorization.

Where continuous integration exists, keep relevant build and test checks functional.

---

## 63. Build and Test Gates

Before marking a development phase as verified, execute the relevant available checks.

These may include:

- Frontend linting.
- Frontend type checking.
- Frontend production build.
- Frontend tests.
- Backend linting where configured.
- Backend tests.
- Database migration checks.
- API integration tests.
- Authorization tests.
- End-to-end tests.
- Hardware communication tests.

Use the actual commands established by the repository.

Do not assume commands exist without inspecting project configuration.

If a check cannot be executed, document:

- The unavailable check.
- The reason.
- The affected verification scope.
- The steps required to execute it.

A check that was not executed must not be reported as passed.

Existing baseline failures must be distinguished from failures introduced by new changes.

---

## 64. Definition of Done for Individual Features

A feature is considered complete when:

- It satisfies the approved product requirements.
- Its required backend logic is implemented.
- Required database changes are applied through migrations.
- Required frontend workflows are connected to the backend.
- Appropriate authentication is enforced.
- Appropriate authorization is enforced.
- Input validation is implemented.
- Relevant business rules are enforced.
- Related records remain consistent.
- Loading and error states are handled.
- Relevant tests exist.
- Relevant verification checks pass.
- Documentation is updated.
- Implementation status is accurate.

Where physical hardware or external access is required, completion additionally requires the appropriate real-world verification.

---

## 65. Definition of Done for Development Phases

A development phase is considered verified when:

- Its required deliverables are implemented.
- Its completion criteria are satisfied.
- Required dependencies are operational.
- Relevant tests pass.
- Critical issues affecting the phase are resolved.
- Relevant documentation is updated.
- Implementation status reflects the actual result.
- Remaining limitations are explicitly identified.

Subsequent development may proceed on independent tasks before every earlier phase is fully verified.

However, unresolved dependencies must not be ignored when completing dependent functionality.

---

## 66. Project Acceptance Criteria

The first-version implementation is ready for final institutional evaluation when:

- The application supports multi-species livestock management.
- Individual and group livestock registration are operational.
- Digital record keeping is operational.
- Inventory updates are reliable.
- Financial record updates are reliable.
- Disease reporting is operational.
- Authorized disease case management is operational.
- Targeted disease alerts are operational.
- Extension workflows are operational.
- Farmer support workflows are operational.
- Agricultural by-product exchange is operational.
- Manure exchange is operational.
- Institutional market partner workflows are operational.
- GPS-enabled livestock tracking works with supported physical hardware.
- Device telemetry is processed securely.
- Livestock security workflows are operational.
- Shared communication is operational.
- All five workspaces are interconnected.
- Institutional permissions are enforced.
- Sensitive information is appropriately protected.
- Core application workflows use actual backend data.
- Required database migrations are reproducible.
- Critical workflows have been tested.
- KPI results are accurately documented.
- Known limitations are disclosed.
- Deployment procedures are documented.
- Handover documentation is complete.

Institutional acceptance, production deployment and continued operational adoption remain separate decisions requiring appropriate authorization.

---

## 67. Agent Session Continuity

At the beginning of each development session, the agent must:

1. Read AGENTS.md.
2. Review relevant source-of-truth documentation.
3. Read the current implementation status.
4. Review relevant architectural decisions.
5. Inspect repository status.
6. Identify unfinished work.
7. Identify relevant dependencies.
8. Continue from the actual implementation state.

At the end of each meaningful development session, the agent must:

1. Record completed work.
2. Record verification results.
3. Update implementation status.
4. Record relevant architectural decisions.
5. Identify unresolved blockers.
6. Identify remaining work.
7. Establish the next implementation priority.

The project must not depend on previous conversation history to preserve essential engineering context.

All consequential implementation knowledge must be maintained within the repository documentation.

---

## 68. Final Implementation Principle

The L-PRES Integrated Livestock Management System must be developed through disciplined, evidence-based implementation.

Development progress must be measured by functional workflows, verified behavior, reliable data, secure access and practical institutional value.

The team must prioritize:

- Correctness over superficial completion.
- Functional integration over disconnected interfaces.
- Verified results over unsupported claims.
- Maintainability over unnecessary complexity.
- Institutional value over competition-only presentation.
- Long-term usefulness over temporary demonstrations.

The final objective is to establish a technically sound, functional and extensible livestock management platform that L-PRES can evaluate and potentially adopt as part of its broader operational ecosystem.