
# L-PRES ILMS — Product Requirements Document

## 1. Document Purpose

This document defines the functional and non-functional requirements of the L-PRES Integrated Livestock Management System.

It establishes what the application must do, who it serves, what functionality is required and what must remain outside its scope.

Read this document alongside:

- 01-PROJECT-CONTEXT.md
- 02-PROBLEM-AND-SOLUTION.md
- 04-USER-ROLES-AND-PERMISSIONS.md
- 05-USER-JOURNEYS.md
- 06-UI-UX-GUIDELINES.md
- 07-BUSINESS-LOGIC.md

Detailed database, API and infrastructure specifications are maintained separately.

## 2. Product Objective

Deliver an integrated livestock management system operated by L-PRES that provides an exceptionally simple experience for livestock farmers while strengthening institutional coordination and agricultural service delivery.

The product must address:

- Poor record keeping.
- Late disease detection and alerts.
- Middleman challenges.
- Livestock rustling.
- Institutional communication challenges.
- Digital extension service enhancement.
- Feed access and agricultural by-product utilization.
- Manure exchange and circular agricultural resource utilization.

## 3. Requirement Terminology

- MUST: Mandatory requirement for the defined implementation scope.
- SHOULD: Recommended requirement unless a documented constraint prevents implementation.
- MAY: Optional functionality.
- DEFERRED: Future functionality outside the current implementation scope.
- CONDITIONAL: Functionality dependent on approved integrations, hardware or institutional arrangements.

Do not treat deferred or conditional functionality as operational.

## 4. Application Workspaces

The application MUST provide five primary workspaces.

### 4.1 Livestock Farmer Workspace

The complete livestock management application.

### 4.2 Crop Farmer Exchange Workspace

A lightweight portal limited to feed and manure exchange.

### 4.3 Market Partner Workspace

A lightweight portal for approved organizations to discover available livestock and communicate with farmers.

### 4.4 Extension Worker Workspace

A focused interface for farmer assistance, field operations and support cases.

### 4.5 L-PRES Administrative Workspace

A unified institutional administration interface with role-based permissions.

Veterinarians MUST NOT receive a separate veterinary practice management application.

Approved veterinary support must be provided through referrals, directories or authorized animal health permissions.

All workspaces MUST share one backend and consistent application data.

## 5. Authentication and Account Management

### FR-AUTH-01: Public Registration

Public registration MUST support:

- Livestock farmer accounts.
- Crop farmer exchange accounts.

Registration should collect:

- Full name.
- Phone number.
- Password.
- Account participation type.

Email may be optional.

Phone numbers MUST be validated and normalized consistently.

Do not require NIN, BVN, bank information or unnecessary identity documentation during initial registration.

### FR-AUTH-02: Sign In

Users MUST be able to securely sign in and sign out.

Authentication state MUST persist appropriately across navigation and page refresh.

Protected routes MUST require valid authentication.

Server-side authorization MUST be enforced independently of frontend navigation restrictions.

### FR-AUTH-03: Account Recovery

The application MUST support a secure account recovery mechanism appropriate to the configured authentication infrastructure.

Do not present simulated phone verification or password recovery as a working production feature.

### FR-AUTH-04: Institutional Accounts

Market partners, extension workers and L-PRES staff MUST receive invitation-based or administrator-approved accounts.

Public users MUST NOT be able to assign themselves privileged roles.

### FR-AUTH-05: Account Profiles

Users MUST be able to:

- View their profile.
- Update permitted personal details.
- Update their preferred language.
- Change their password securely.
- Manage notification preferences.
- Sign out.

### FR-AUTH-06: Account Capability Changes

Livestock farmers who also grow crops MUST be able to participate in the feed and manure exchange using the same account.

Crop-only participants MAY activate livestock management through the appropriate onboarding process.

Account capability changes MUST NOT grant institutional privileges.

## 6. Livestock Farmer Onboarding

### FR-ONB-01: Farm Setup

After account creation, the livestock farmer MUST complete a short farm setup process.

Required information:

- Farm name or a farmer-friendly default.
- State.
- Local Government Area.
- Community or locality.
- Preferred language.

Precise farm coordinates should be optional unless needed for a supported location-specific feature.

### FR-ONB-02: Livestock Species Selection

Farmers MUST be able to select multiple livestock species.

Initial supported categories:

- Cattle.
- Goats.
- Sheep.
- Poultry.
- Pigs.
- Rabbits.
- Other supported livestock.

The species list MUST be extensible.

Farmers MUST be able to add another livestock category after onboarding.

Previously recorded livestock and historical records MUST NOT be deleted when a farmer changes species preferences.

### FR-ONB-03: Personalization

The application MUST personalize livestock-related functionality according to the farmer's selected species and actual registered livestock.

Irrelevant production types and terminology SHOULD be hidden.

Examples:

- Egg production for appropriate poultry operations.
- Milk production for applicable dairy livestock.
- Calving for cattle.
- Farrowing for pigs.
- Flock management for poultry.

Species alone MUST NOT be used to assume that every farmer performs every possible production activity.

### FR-ONB-04: Progressive Registration

Farmers MUST NOT be required to register every animal during onboarding.

After completing basic setup, the farmer should enter the dashboard and progressively register animals or livestock groups.

### FR-ONB-05: Assisted Onboarding

Authorized extension workers MUST be able to assist farmers with onboarding.

Assisted registration MUST record the responsible officer and follow appropriate consent and account ownership procedures.

The extension worker MUST NOT obtain the farmer's password.

## 7. Farmer Application Navigation

The primary application sections are:

1. Home.
2. My Livestock.
3. Records.
4. Tracking.
5. Exchange.
6. Support.

Additional functionality:

- Messages.
- Notifications.
- Profile.
- Settings.
- Reports.

On mobile, use compact bottom navigation with five primary destinations:

- Home.
- Livestock.
- Records.
- Exchange.
- More.

Tracking MUST also have a prominent Home shortcut.

The More section provides access to Tracking, Support, Reports and other secondary destinations.

Desktop navigation MAY expose the six primary sections directly.

## 8. Farmer Dashboard

### FR-DASH-01: Personalized Home

The dashboard MUST display relevant information derived from the authenticated farmer's actual records.

Core dashboard content:

- Farmer greeting.
- Farm identity or location.
- Livestock summary by species.
- Recorded income and expenses summary.
- Important alerts.
- Upcoming activities.
- Quick actions.
- Tracking status summary, where applicable.
- Recent activities.

### FR-DASH-02: Quick Actions

The dashboard MUST provide direct access to common tasks.

Initial quick actions:

- Add record.
- Add animal.
- Report illness.
- Find feed.
- Track animal.

Quick actions should adapt to farmer context.

A user without registered livestock should be encouraged to register their first animal or group.

A user without a tracking device should be presented with a device setup action rather than fictional tracking data.

### FR-DASH-03: Attention Centre

Important items MUST be clearly prioritized.

Examples:

- Livestock security alerts.
- Verified disease advisories.
- Vaccination reminders.
- Pending farmer support responses.
- Device disconnection.
- Relevant market or exchange messages.

Critical information should not be hidden beneath unnecessary analytics.

### FR-DASH-04: Dashboard Data

All operational counts, financial summaries and activity indicators MUST be calculated from backend records.

Do not hardcode operational statistics.

Empty dashboards MUST display meaningful empty states rather than fictional activity.

## 9. Livestock Management

### FR-LIVE-01: Species Overview

Farmers MUST be able to view their registered livestock grouped by species.

Selecting a species MUST display relevant individual animals, livestock groups and species-specific records.

### FR-LIVE-02: Individual Registration

Farmers MUST be able to register one animal.

Required information:

- Species.

The system automatically generates a unique internal animal identifier.

Optional information:

- Animal name.
- Existing ear tag or external identification number.
- Breed.
- Sex.
- Estimated age or date of birth.
- Acquisition date.
- Acquisition cost.
- Weight.
- Photograph.
- Group association.

Unknown information MUST remain unknown rather than being assigned invented values.

### FR-LIVE-03: Group Registration

Farmers MUST be able to register animals as a group.

Required information:

- Species.
- Number of animals.

The group name may be supplied by the farmer or generated automatically.

Optional information:

- Breed.
- Sex composition.
- Acquisition date.
- Acquisition cost.
- Production purpose.
- Notes.

The interface should use appropriate terminology such as herd, flock or batch.

### FR-LIVE-04: Group-to-Individual Identification

Farmers MUST be able to identify individual animals within an existing group.

Creating an individual profile from a group MUST NOT increase total livestock inventory.

Example:

A herd contains 50 cattle.

Five cattle are individually identified.

The herd still contains 50 cattle, consisting of five identified cattle and 45 group-only cattle.

### FR-LIVE-05: Animal Profile

Each individually registered animal MUST have a profile containing:

- Internal identifier.
- Species.
- Available identification details.
- Current ownership or farm association.
- Lifecycle status.
- Health history.
- Weight history.
- Applicable breeding and production records.
- Movement history.
- Device association, where applicable.
- Recent activities.

Only information relevant to the animal should be displayed.

### FR-LIVE-06: Group Profile

Each livestock group MUST have a profile containing:

- Group name.
- Species.
- Current population.
- Individually identified members.
- Group-only animal count.
- Feeding history.
- Health history.
- Births and losses.
- Production history.
- Purchases and sales.
- Recent activities.

### FR-LIVE-07: Livestock Changes

The system MUST support:

- Births.
- Purchases.
- Sales.
- Deaths.
- Missing animals.
- Recoveries.
- Transfers between groups.
- Authorized inventory corrections.

Every population-changing activity MUST be recorded with an auditable reason.

### FR-LIVE-08: Animal Lifecycle History

Sold, deceased or transferred animals MUST retain their historical records.

Do not permanently delete historical livestock information merely because an animal is no longer active.

### FR-LIVE-09: Search and Filtering

Farmers MUST be able to search and filter livestock by relevant criteria.

Examples:

- Species.
- Group.
- Animal identifier.
- Name.
- Lifecycle status.
- Tracking device association.

## 10. Unified Record Keeping

### FR-REC-01: Universal Record Creation

The application MUST provide one prominent Add Record action.

The farmer should select what happened, select the relevant animal, group or farm, enter the necessary information and save.

### FR-REC-02: Record Categories

Initial record categories include:

- Feeding.
- Feed purchase.
- Expense.
- Income.
- Livestock purchase.
- Livestock sale.
- Vaccination.
- Illness.
- Treatment.
- Birth or breeding.
- Production.
- Weight.
- Death or loss.
- Animal movement.
- Other approved farm activities.

The available categories SHOULD adapt to the selected livestock and activity.

### FR-REC-03: Dynamic Forms

Record forms MUST display only fields relevant to the selected activity.

Common information:

- Activity type.
- Relevant animal, group or farm.
- Date.
- Required activity-specific information.
- Optional notes.

The activity date should default to the current local date.

### FR-REC-04: Automatic Updates

Saving a record MUST trigger all relevant business updates.

Examples:

- Feed purchase updates feed stock and expenses.
- Feeding reduces recorded feed stock.
- Birth increases livestock population.
- Sale updates inventory and income where applicable.
- Death updates livestock population and loss history.
- Vaccination updates health history.
- Illness reporting creates an appropriate health incident.

### FR-REC-05: Record History

Farmers MUST be able to:

- View their records.
- Filter by activity type.
- Filter by species or animal.
- Filter by date.
- Search relevant record details.
- Review associated financial and livestock effects.

### FR-REC-06: Corrections

Farmers MUST be able to correct eligible mistakes.

Corrections affecting inventory, finances or verified health records MUST follow controlled, auditable business rules.

Do not allow edits that silently leave associated records inconsistent.

### FR-REC-07: Future Voice-Assisted Records

DEFERRED.

The future voice-assisted workflow should:

1. Accept a farmer's voice note.
2. Transcribe the audio.
3. Identify the intended activity.
4. Extract relevant structured information.
5. Request missing information.
6. Present a record draft.
7. Allow the farmer to confirm or correct it.
8. Save through the normal record creation service.

The current architecture MUST accommodate future alternative record input methods.

Voice transcription and AI extraction are not mandatory for the current implementation.

## 11. Feeding and Inventory

### FR-FEED-01: Feed Inventory

Farmers MUST be able to manage recorded feed stocks.

Feed inventory information:

- Feed name or type.
- Available quantity.
- Measurement unit.
- Relevant livestock species where known.
- Acquisition date where applicable.

### FR-FEED-02: Feed Purchases

Farmers MUST be able to record feed purchases with:

- Feed type.
- Quantity.
- Unit.
- Total cost where applicable.
- Purchase date.

A completed feed purchase MUST update the relevant inventory and financial records consistently.

### FR-FEED-03: Feed Consumption

Farmers MUST be able to record feed consumption for an animal, group or relevant farm activity.

The system MUST update stock quantities using compatible measurement units.

### FR-FEED-04: Low Stock

The system SHOULD support configurable low-stock thresholds.

Relevant feed listings MAY be recommended when recorded feed stock becomes low.

Feed recommendations MUST NOT be presented as verified nutritional advice.

## 12. Farm Finances and Reports

### FR-FIN-01: Income and Expenses

Farmers MUST be able to record and review income and expenses.

Categories may include:

- Livestock sales.
- Product sales.
- Manure sales.
- Feed purchases.
- Livestock purchases.
- Veterinary expenses.
- Medication expenses.
- Transportation.
- Labour.
- Equipment.
- Other farm-related activities.

### FR-FIN-02: Financial Overview

The system MUST provide:

- Total recorded income.
- Total recorded expenses.
- Difference between recorded income and expenses.
- Recent transactions.
- Date range filtering.

The difference between recorded income and expenses MUST NOT be described as a verified bank balance or formal accounting profit.

### FR-FIN-03: Associated Financial Records

Financial records created automatically from livestock or feed activities MUST retain a reference to the originating activity.

The same financial event MUST NOT be recorded twice automatically.

### FR-FIN-04: Reports

Farmers SHOULD be able to generate useful farm reports covering:

- Livestock population.
- Livestock activity.
- Health and vaccination.
- Feeding and inventory.
- Production.
- Income and expenses.

Reports should be available for relevant date ranges.

Exported reports MUST distinguish farmer-reported information from institutionally verified information.

The system does not guarantee access to financing or insurance.

## 13. Animal Health and Disease Surveillance

### FR-HEALTH-01: Health Records

Farmers MUST be able to record:

- Vaccinations.
- Illness observations.
- Treatments.
- Health-related expenses.
- Recovery observations.
- Relevant mortality events.

### FR-HEALTH-02: Illness Reporting

Farmers MUST be able to report a suspected health incident.

Required information should include:

- Affected animal or livestock group.
- Observed symptoms.
- Number affected.
- Approximate onset date or time.
- Relevant severity information.
- Death count, if applicable.

Optional information:

- Photographs.
- Additional notes.
- Supporting attachments where implemented.

### FR-HEALTH-03: Health Incident Routing

A submitted health report MUST reach authorized L-PRES personnel or the appropriate assigned support workflow.

The farmer MUST receive a report reference and status.

### FR-HEALTH-04: Professional Review

Authorized animal health personnel MUST be able to:

- Review reported symptoms.
- Request additional information.
- Record professional assessment.
- Refer cases.
- Assign follow-up actions.
- Resolve or close incidents.
- Prepare authorized advisories.

### FR-HEALTH-05: Risk Flagging

The system SHOULD support transparent rules for identifying potentially urgent reports.

Examples:

- Multiple affected animals.
- Unusual mortality.
- Reports containing approved urgent symptom indicators.
- Similar reports within an authorized geographic area.

Rules MUST be configurable and subject to professional review.

A risk flag MUST NOT be treated as a confirmed diagnosis.

### FR-HEALTH-06: Disease Advisories

Authorized personnel MUST be able to publish verified advisories.

Advisories should include:

- Title.
- Description.
- Official source.
- Relevant livestock species.
- Target location.
- Severity.
- Recommended approved actions.
- Publication date.
- Validity period where applicable.

Only authorized personnel may publish official advisories.

### FR-HEALTH-07: Farmer Alerts

Relevant farmers MUST receive disease advisories based on approved targeting rules.

Farmers MUST be able to view advisory details and acknowledge important alerts.

### FR-HEALTH-08: Vaccination Reminders

The system MUST support vaccination reminders based on recorded due dates or approved schedules.

Do not invent vaccination schedules.

### FR-HEALTH-09: Veterinary Support

The application SHOULD support approved veterinary contact information and referral workflows.

No standalone veterinary clinic management system is required.

### FR-HEALTH-10: External Surveillance Sources

CONDITIONAL.

Integrations with official disease surveillance systems require approved access and reliable data interfaces.

Manual publication of verified information must remain available.

## 14. Agricultural Exchange

The agricultural exchange supports feed and manure transactions between livestock farmers and crop farmers.

It is not a general-purpose commercial marketplace.

### FR-EXCH-01: Exchange Navigation

The livestock farmer exchange experience includes:

- Find feed.
- Feed listings.
- Manure.
- My listings.
- My requests.
- Sell livestock.

Crop-only participants receive only relevant feed and manure functionality.

### FR-EXCH-02: Feed Listings

Authorized participants MUST be able to create feed listings.

Listing information:

- Resource type.
- Title.
- Available quantity.
- Unit.
- Price or negotiable status.
- General location.
- Availability.
- Condition and storage information.
- Optional photographs.
- Optional description.

### FR-EXCH-03: Manure Listings

Authorized participants MUST be able to create listings for appropriately processed livestock manure.

Listing information:

- Manure source.
- Processing method or condition.
- Available quantity.
- Unit.
- Price or negotiable status.
- General location.
- Availability.
- Optional photographs.
- Optional description.

The interface must include appropriate safety guidance.

### FR-EXCH-04: Listing Management

Participants MUST be able to:

- Create listings.
- Edit eligible listing information.
- View their listings.
- Pause listings.
- Mark listings unavailable.
- View incoming requests.
- Manage remaining quantities.

### FR-EXCH-05: Resource Discovery

Participants MUST be able to search and filter relevant resources by:

- Resource category.
- Resource type.
- General location.
- Availability.
- Price where available.

Do not expose private farm coordinates publicly.

### FR-EXCH-06: Exchange Requests

Participants MUST be able to request available resources.

Requests should include:

- Listing reference.
- Requested quantity.
- Proposed arrangement where applicable.
- Optional message.

Suppliers MUST be able to accept or decline requests.

### FR-EXCH-07: Exchange Communication

Participants MUST be able to communicate through a conversation linked to the relevant listing or request.

### FR-EXCH-08: Exchange Completion

The system MUST support recording the outcome of an exchange.

Completed exchanges MUST update relevant listing availability.

Where applicable, the livestock farmer SHOULD be able to create associated feed inventory, income or expense records through a confirmation step.

### FR-EXCH-09: Transaction Boundaries

The application MUST NOT implement:

- Online payment processing.
- Escrow.
- Commission collection.
- Delivery fleet management.
- Automated logistics dispatch.
- Guaranteed feed quality claims.

Participants arrange payment, collection and delivery independently.

## 15. Institutional Market Linkages

### FR-MARKET-01: Livestock Availability

Livestock farmers MUST be able to select existing livestock and declare them available for sale.

Availability information may include:

- Species.
- Animal or group references.
- Available quantity.
- Expected price or negotiable status.
- Weight or grade where known.
- General location.
- Availability date.
- Optional description.

### FR-MARKET-02: Explicit Visibility

Only livestock deliberately marked as available for sale may appear in the market partner portal.

Private farm data MUST remain inaccessible to market partners.

### FR-MARKET-03: Market Partner Discovery

Approved market partners MUST be able to:

- View available livestock.
- Search and filter available livestock.
- View limited relevant farmer information.
- Contact farmers.
- View relevant conversation and linkage history.

### FR-MARKET-04: Market Communication

A market partner MUST be able to initiate a contextual conversation associated with an availability listing.

Farmers and partners negotiate and coordinate independently.

### FR-MARKET-05: Availability Management

Farmers MUST be able to:

- Edit availability information.
- Pause or withdraw listings.
- Record ongoing negotiations.
- Record completed or partial sales.

### FR-MARKET-06: Sale Confirmation

A sale MUST NOT change farm inventory before the farmer confirms the completed transaction.

Confirmed sales MUST update relevant livestock records and financial information consistently.

### FR-MARKET-07: Multiple Organizations

The system MUST accommodate multiple approved market organizations.

PLACOM must not be hardcoded as the only possible market partner.

### FR-MARKET-08: Institutional Onboarding

Market partners MUST be approved or invited by authorized L-PRES administrators.

### FR-MARKET-09: Scope Restriction

Do not build internal commodity management, procurement accounting, warehouse management or logistics systems for market partners.

Their core experience is livestock discovery and direct farmer communication.

## 16. Livestock Tracking and Security

### FR-TRACK-01: Dedicated Tracking Section

The livestock farmer application MUST contain a dedicated Tracking section.

Supported content depends on connected device capabilities.

### FR-TRACK-02: Device Registration

Farmers MUST be able to associate approved tracking hardware with their livestock or monitored farm locations.

Where supported, device registration should allow:

- QR code scanning.
- Manual activation code entry.
- Device selection.
- Animal or location association.
- Confirmation.

### FR-TRACK-03: Individual Animal Association

An animal-specific tracking device MUST be associated with an individually identified animal.

If the animal exists only within a group, the farmer MUST be able to create its individual identity without increasing the group population.

### FR-TRACK-04: Device Management

Farmers MUST be able to view:

- Connected devices.
- Associated animals or locations.
- Connection status.
- Last received update.
- Battery status, if supported.
- Device type.
- Available monitoring capabilities.

Device reassignment and removal MUST follow authorized workflows.

### FR-TRACK-05: Location Monitoring

CONDITIONAL.

For devices that provide location coordinates, the application MUST support displaying the latest valid reported location.

The interface MUST display when the location was last updated.

Do not represent stale or unavailable coordinates as live tracking.

### FR-TRACK-06: Boundary Monitoring

CONDITIONAL.

For compatible devices, the system SHOULD support:

- Farm boundaries or safe zones.
- Entry and exit events.
- Boundary crossing alerts.
- Movement history.

Gate detection and GPS geofencing MUST remain distinguishable.

### FR-TRACK-07: Movement Events

The backend MUST support receiving, validating and storing supported hardware events.

Events may include:

- Location reports.
- Gate entry.
- Gate exit.
- Boundary crossing.
- Low battery.
- Device disconnection.
- Device reconnection.
- Supported tamper events.

Do not invent events that the device cannot provide.

### FR-TRACK-08: Security Alerts

Relevant supported events MUST generate appropriate farmer notifications.

Notifications should link to the affected animal, device or incident.

### FR-TRACK-09: Missing Livestock

Farmers MUST be able to report livestock as missing or suspected stolen.

The incident should include:

- Animal or group reference.
- Number affected.
- Last known information.
- Approximate incident time.
- Optional notes.

Missing livestock reports MUST be handled separately from confirmed theft and permanent livestock losses.

### FR-TRACK-10: Incident Follow-up

Farmers and authorized L-PRES personnel MUST be able to record appropriate incident updates and resolution outcomes.

The system MUST NOT encourage farmers to confront suspected thieves.

### FR-TRACK-11: Privacy

Precise animal locations MUST be restricted to authorized users.

Market partners and crop farmers MUST NOT have access to private tracking information.

### FR-TRACK-12: Hardware Dependency

The exact device protocol, connectivity method and supported events must be established in the hardware specification.

Simulated device events MAY be used for clearly labeled testing.

They MUST NOT be represented as physical hardware results.

## 17. Farmer Support and Digital Extension

### FR-SUPPORT-01: Support Centre

The farmer Support section should provide:

- Contact extension officer.
- Request assistance.
- Report animal illness.
- Find approved veterinary help.
- Access approved learning resources.
- View announcements.
- View previous requests.

### FR-SUPPORT-02: Assigned Officer

Farmers MUST be able to view relevant contact or communication options for their assigned extension officer.

### FR-SUPPORT-03: Assistance Requests

Farmers MUST be able to submit requests for:

- Record keeping assistance.
- General livestock guidance.
- Farm management support.
- Health-related assistance.
- Market linkage assistance.
- Other approved support categories.

### FR-SUPPORT-04: Request Status

Farmers MUST be able to view the progress of their requests.

Supported statuses should distinguish submitted, assigned, in progress, referred and resolved requests.

### FR-SUPPORT-05: Existing Extension Resources

The application SHOULD provide access to approved existing L-PRES extension and educational resources.

Do not duplicate existing content unnecessarily.

### FR-SUPPORT-06: AI-Assisted Extension

DEFERRED unless separately approved.

The future assistant may support routine agricultural questions, multilingual guidance and structured information collection using approved knowledge sources.

The assistant MUST NOT independently diagnose diseases, prescribe medication or publish official institutional advisories.

## 18. Crop Farmer Exchange Workspace

### FR-CROP-01: Registration

Crop-only participants MUST receive a short registration process requiring basic identity, contact and general location information.

Do not require crop inventory or farm management setup.

### FR-CROP-02: Home

The crop farmer homepage MUST focus on agricultural exchange.

Primary actions:

- Sell crop residues.
- Find manure.
- View listings.
- View requests.
- View messages.

### FR-CROP-03: Participation

Crop farmers MUST be able to:

- Create suitable feed listings.
- Discover relevant manure listings.
- Request manure.
- Respond to feed requests.
- Manage their own listings.
- Communicate with relevant livestock farmers.
- Record exchange outcomes.

### FR-CROP-04: Excluded Access

Crop-only participants MUST NOT receive:

- Livestock management.
- Livestock financial analytics.
- Livestock security.
- Disease surveillance administration.
- Institutional reporting.
- Crop production management.
- Crop farm analytics.

## 19. Market Partner Workspace

### FR-PARTNER-01: Minimal Navigation

The primary navigation MUST contain:

- Available Livestock.
- Messages.
- Profile.

Relevant linkage history MAY be accessible from availability records or conversations.

### FR-PARTNER-02: Availability Feed

The homepage MUST display livestock explicitly made available by farmers.

The interface should prioritize discovery and communication rather than analytics.

### FR-PARTNER-03: Partner Profile

The workspace MUST identify the approved organization and authorized representative.

### FR-PARTNER-04: Privacy

Market partners MUST NOT access private:

- Farm financial records.
- Feeding records.
- Health histories.
- Tracking locations.
- Internal support requests.
- Unpublished livestock inventory.
- Institutional administration data.

## 20. Extension Worker Workspace

### FR-EXT-01: Overview

Extension workers MUST be able to view:

- Assigned farmers.
- Open support requests.
- Relevant urgent cases.
- Upcoming field activities.
- Recent communications.

### FR-EXT-02: Assigned Farmers

Extension workers MUST be able to search and view authorized farmers.

Access MUST be restricted to approved assignments or jurisdiction.

### FR-EXT-03: Farmer Assistance

Extension workers MUST be able to:

- Assist with onboarding.
- Assist with livestock registration.
- Assist with permitted record creation.
- Review authorized farm information.
- Submit field observations.

All assisted actions MUST identify the responsible officer.

### FR-EXT-04: Field Activities

Extension workers SHOULD be able to:

- Schedule farm visits.
- Record visit outcomes.
- Create follow-up tasks.
- Record relevant observations.

### FR-EXT-05: Request Management

Extension workers MUST be able to:

- Receive assigned requests.
- Respond to farmers.
- Update case progress.
- Escalate cases.
- Record resolutions.

### FR-EXT-06: Professional Referral

Extension workers MUST be able to refer animal health concerns to appropriate authorized personnel.

Extension workers without relevant professional authority MUST NOT confirm disease diagnoses or approve official outbreak advisories.

## 21. L-PRES Administrative Workspace

### FR-ADMIN-01: Unified Administration

L-PRES officers and supervisors MUST operate through one administrative workspace.

Access to individual modules depends on assigned permissions.

### FR-ADMIN-02: Institutional Overview

Authorized administrators MUST be able to view relevant aggregated indicators.

Examples:

- Registered farmers.
- Livestock distribution.
- Reported health incidents.
- Extension assignments.
- Support request status.
- Agricultural exchange activity.
- Market linkage activity.
- Reported livestock security incidents.

All indicators MUST derive from actual backend records.

### FR-ADMIN-03: Farmer Management

Authorized staff MUST be able to:

- Search registered farmers.
- View permitted farmer profiles.
- Manage institutional verification.
- Assign extension workers.
- Review relevant activity.

### FR-ADMIN-04: Livestock Registry

Authorized staff MUST be able to review livestock information within permitted operational scope.

### FR-ADMIN-05: Animal Health Administration

Authorized animal health staff MUST be able to:

- Review health incidents.
- Manage referrals.
- Assess potential risks.
- Prepare and publish authorized advisories.
- Monitor case status.

### FR-ADMIN-06: Extension Administration

Authorized coordinators MUST be able to:

- Manage extension worker accounts.
- Assign farmers and locations.
- Review support requests.
- Monitor case status.
- Review field activity.

### FR-ADMIN-07: Exchange Oversight

Authorized staff MUST be able to:

- Monitor agricultural exchange activity.
- Review reported listings.
- Moderate inappropriate listings.
- Review relevant exchange disputes or complaints.

The platform is not an escrow service or formal transaction adjudication system.

### FR-ADMIN-08: Market Partner Administration

Authorized staff MUST be able to:

- Create or approve organizations.
- Invite authorized representatives.
- Activate or suspend partner access.
- Review relevant market linkage activity.

### FR-ADMIN-09: Security Incident Oversight

Authorized staff MUST be able to review reported security incidents and coordinate appropriate follow-up.

Access to precise livestock locations MUST be permission-controlled.

### FR-ADMIN-10: Institutional Communication

Authorized personnel MUST be able to:

- Publish announcements.
- Target relevant farmers.
- Review delivery and acknowledgment status.
- Communicate through permitted support channels.

### FR-ADMIN-11: Access Management

Authorized administrators MUST be able to manage staff roles, permissions and jurisdiction assignments.

### FR-ADMIN-12: Reports

The administrative workspace SHOULD support relevant reports and approved data exports.

Exports MUST respect permissions, privacy requirements and data minimization.

### FR-ADMIN-13: Audit History

Sensitive administrative actions MUST be auditable.

Examples:

- Permission changes.
- Account suspension.
- Institutional verification.
- Official advisory publication.
- Sensitive record corrections.
- Device reassignment.
- Approved data exports.

## 22. Unified Messaging

### FR-MSG-01: Shared Messaging Service

All relevant workspaces MUST use one shared messaging infrastructure.

Do not implement separate messaging systems for each user category.

### FR-MSG-02: Contextual Conversations

Conversations may be associated with:

- Feed listings.
- Manure listings.
- Exchange requests.
- Livestock availability listings.
- Extension requests.
- Health referrals.
- Authorized institutional inquiries.

### FR-MSG-03: Messaging Functionality

Users MUST be able to:

- View authorized conversations.
- Send messages.
- Receive messages.
- View timestamps.
- Identify unread messages.
- Open the associated activity.

### FR-MSG-04: Access Control

Only authorized conversation participants may access private messages.

Administrative access to message content must be separately justified and permission-controlled.

### FR-MSG-05: Attachments

Supported attachments SHOULD be validated for permitted file types, size and access permissions.

### FR-MSG-06: Delivery Accuracy

The application MUST distinguish successful message persistence from actual recipient delivery or reading.

Do not display fabricated delivery or read receipts.

## 23. Unified Notifications

### FR-NOTIF-01: Notification Centre

Users MUST be able to view notifications relevant to their account.

### FR-NOTIF-02: Notification Sources

Notifications may originate from:

- Disease advisories.
- Vaccination reminders.
- Livestock security events.
- Device health events.
- Market partner messages.
- Exchange requests.
- Extension support updates.
- Institutional announcements.

### FR-NOTIF-03: Contextual Navigation

Notifications MUST link to relevant application destinations where appropriate.

### FR-NOTIF-04: Read Status

Users MUST be able to mark notifications as read.

Important acknowledgments must be distinguishable from ordinary read status.

### FR-NOTIF-05: External Channels

SMS, email and push notifications are conditional on configured providers and approved delivery arrangements.

In-app notifications MUST function independently of external notification providers.

## 24. Settings and Preferences

Farmers MUST be able to manage:

- Personal details.
- Farm details.
- Relevant livestock species.
- Preferred language.
- Notification preferences.
- Security settings.
- Permitted device associations.

Changes MUST preserve historical operational records.

## 25. Non-Functional Requirements

### NFR-01: Usability

Routine activities must require minimal effort and avoid unnecessary steps.

### NFR-02: Responsive Design

All essential workflows MUST work on mobile and desktop.

Mobile usability is the primary design consideration for farmers.

### NFR-03: Accessibility

Use accessible contrast, readable text, clear focus indicators, descriptive labels and adequately sized touch targets.

### NFR-04: Performance

Prioritize fast loading, efficient API requests, lightweight interfaces and appropriate image optimization.

Avoid loading large analytics or unnecessary dependencies on farmer-facing screens.

### NFR-05: Connectivity

The application MUST handle connection failures gracefully.

Unsaved information should be preserved where practical.

Reliable offline synchronization SHOULD be introduced according to the technical implementation plan.

Never display an unsynchronized activity as successfully persisted to the backend.

### NFR-06: Persistence

The backend database MUST be the authoritative source of operational information.

### NFR-07: Data Integrity

Related inventory, financial and operational updates MUST remain consistent.

Use atomic transactions where required.

### NFR-08: Authorization

Every protected operation MUST enforce server-side authorization and applicable resource ownership or jurisdiction.

### NFR-09: Security

Passwords, credentials, device secrets and privileged integration keys MUST be handled securely.

### NFR-10: Privacy

Collect only necessary information.

Protect farmer identity, financial records, private communications and precise livestock locations.

### NFR-11: Maintainability

Use reusable components, clear service boundaries, consistent domain models and documented interfaces.

### NFR-12: Internationalization

The interface MUST be prepared for localization.

English is the initial implementation language.

Hausa SHOULD be supported for priority farmer-facing workflows using reviewed translations.

Do not expose partially translated workflows as fully supported language experiences.

### NFR-13: Error Handling

Every important operation MUST provide understandable loading, success, validation and failure states.

### NFR-14: Observability

Important backend failures and sensitive operational changes MUST be traceable through appropriate logs and audit records.

### NFR-15: Institutional Sustainability

The system MUST be documented and maintainable by authorized technical personnel beyond the original development team.

## 26. Explicitly Excluded Functionality

Do not implement the following without an approved scope change:

- Crop farm management software.
- Veterinary clinic management software.
- Market partner enterprise management software.
- Unrestricted public livestock marketplace.
- Online payment processing.
- Escrow.
- Lending.
- Insurance underwriting.
- Delivery fleet management.
- Independent medical or veterinary diagnosis.
- Unverified livestock recovery guarantees.
- Unapproved national database integrations.
- Voice-assisted records in the current implementation.
- Unapproved institutional data sharing.

## 27. Implementation Priorities

### Priority 1: Shared Foundation

Authentication, authorization, persistent data, reusable components, species-independent models and application structure.

### Priority 2: Core Farmer Experience

Onboarding, livestock registration, dashboard, record keeping, feed inventory and farm finances.

### Priority 3: Connected Operational Services

Health reporting, disease advisories, exchange, market linkages, communication and extension support.

### Priority 4: Hardware and Institutional Operations

Device integration, tracking, security events, partner access and L-PRES administration.

### Priority 5: Validation and Readiness

Testing, security checks, accessibility, performance, documentation and deployment preparation.

Exact task sequencing and completion criteria will be governed by the implementation plan.

## 28. Product Acceptance Principles

A feature is not complete merely because its interface exists.

A completed feature MUST demonstrate:

- Correct authorization.
- Functional user interaction.
- Validated backend operations.
- Persistent data.
- Correct business effects.
- Appropriate error handling.
- Responsive presentation.
- Relevant test coverage.
- Consistency with the project documentation.

Cross-workspace workflows MUST operate through shared persistent data.

Any simulation, unsupported hardware capability or unavailable external integration MUST be clearly distinguished from operational functionality.