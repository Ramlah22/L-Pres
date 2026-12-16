
# L-PRES ILMS — Business Logic and Domain Rules

## 1. Purpose

This document defines the core business rules governing the behavior of ILMS.

All frontend and backend implementations must comply with these rules.

The backend is the authoritative enforcement layer.

Frontend calculations may improve presentation and user experience, but they must not replace backend validation, authorization or transactional business logic.

## 2. Fundamental Invariants

The following rules must always hold:

1. Every protected operational record belongs to an authorized resource owner or institutional scope.
2. Livestock inventory must never become negative.
3. Feed inventory must never become negative through ordinary consumption operations.
4. Individually identifying an animal already counted in a group must not increase total livestock population.
5. Declaring livestock available for sale must not reduce livestock inventory.
6. Only completed and confirmed livestock sales affect sale-related inventory.
7. Automatically generated financial records must not be duplicated.
8. Related operational updates must remain consistent.
9. Historical records must not be silently destroyed.
10. Unauthorized users must not access protected records.
11. Device monitoring information must reflect actual supported capabilities.
12. Suspected disease incidents must remain distinct from confirmed diagnoses or outbreaks.
13. Operational success must not be reported before backend confirmation.
14. Simulated functionality must remain distinguishable from real functionality.
15. Administrative actions affecting sensitive information must be auditable.

## 3. Account and Farm Rules

### BL-ACC-01: Unique User Identity

Every user must have a stable internal identifier.

Phone numbers used for account identification must be normalized consistently.

The implementation must prevent unintended duplicate accounts.

### BL-ACC-02: Account Participation

A livestock farmer account includes livestock management and agricultural exchange capabilities.

A crop-only account includes relevant agricultural exchange capabilities.

A mixed crop and livestock farmer must not require duplicate accounts.

### BL-ACC-03: Institutional Privileges

Privileged roles may only be granted by appropriately authorized institutional administrators.

A role submitted by the public registration client must not determine institutional privileges.

### BL-ACC-04: Farm Ownership

Every farm must have an explicit ownership or authorized membership relationship.

All farm operations must validate the user's relationship to the farm.

The initial implementation may support one primary farm per farmer while preserving a reasonable path to authorized farm membership expansion.

### BL-ACC-05: Location

State, LGA and community information supports:

- Farmer organization.
- Extension assignments.
- Disease advisory targeting.
- Agricultural resource discovery.
- Institutional reporting.

General location must remain distinguishable from precise coordinates.

Location data must not be exposed beyond authorized purposes.

### BL-ACC-06: Verification

Account activation and institutional verification are separate concepts.

Verification must identify the responsible verifier, relevant verification type and verification time.

Verification must not automatically imply that every farmer-entered record has been independently inspected.

## 4. Livestock Species Rules

### BL-SP-01: Species Independence

The livestock domain must not be designed exclusively around poultry.

All supported livestock species must share a common livestock foundation.

Species-specific attributes and activity types should extend that foundation without requiring unrelated duplicate systems.

### BL-SP-02: Supported Species

Initial species include:

- Cattle.
- Goats.
- Sheep.
- Poultry.
- Pigs.
- Rabbits.
- Other supported livestock.

The species catalogue must be extensible.

An Other category must retain sufficient descriptive information rather than treating all unknown animals identically.

### BL-SP-03: Species Preferences

Onboarding selections personalize the application.

They do not create livestock inventory.

A farmer selecting Cattle and Goats during onboarding has zero registered livestock until actual animals or groups are registered.

### BL-SP-04: Adding and Removing Preferences

Farmers may add species preferences.

Removing a preference must not delete registered animals, groups or historical records.

Species with existing relevant livestock records must remain appropriately accessible.

### BL-SP-05: Activity Compatibility

Species-specific activities must be validated against relevant livestock characteristics.

Examples:

- Egg production is relevant to applicable egg-producing livestock.
- Milk production is relevant to appropriate dairy animals.
- Individual animal tracking requires an individual identity.
- Group-level feeding is valid for livestock groups.

Do not assume a particular production activity simply from species alone.

## 5. Livestock Identity and Population

### BL-LIVE-01: Individual Identity

Every individually registered animal must have a unique internal identifier.

External identifiers, including ear tags and approved national identifiers, must be stored separately from internal identifiers.

An internal ILMS identifier must not be represented as an officially issued NAITS identifier.

### BL-LIVE-02: External Identifiers

External identifiers should be unique within their applicable identification system and scope.

The system must distinguish identifier issuer or namespace where required.

Conflicting identifiers require resolution.

### BL-LIVE-03: Group Identity

Every group must have:

- Unique internal identifier.
- Farm association.
- Species.
- Display name.
- Relevant population information.

Groups must not contain incompatible species.

### BL-LIVE-04: Population Accounting Model

A livestock group consists of:

- Group-only animals without separate individual profiles.
- Individually identified animals associated with that group.

The total group population is:

    Group population =
        Group-only population
        + Count of eligible individually identified group members

The total farm population is:

    Farm population =
        Sum of eligible group-only populations
        + Count of eligible individual animals belonging to the farm

Individually registered animals must be counted once, whether associated with a group or not.

Do not add both a group's complete population and its individually identified members to the total farm population.

### BL-LIVE-05: Initial Group Registration

Example:

A farmer registers a group of 50 cattle.

Result:

- Group-only population: 50.
- Identified members: 0.
- Group population: 50.
- Farm population increase: 50.

### BL-LIVE-06: Identification Within Existing Group

Example:

The farmer individually identifies five cattle already counted in the group.

Result:

- Group-only population: 45.
- Identified members: 5.
- Group population: 50.
- Farm population change: 0.

Each identification operation must atomically reduce the group-only population and create the corresponding individual association.

The operation must fail if insufficient unidentified animals remain.

### BL-LIVE-07: Adding a New Animal to a Group

If an animal is genuinely new to the farm:

- Create the individual animal record or relevant group-only increment.
- Associate it with the group if applicable.
- Increase the farm population once.
- Record the originating acquisition or birth activity.

This differs from identifying an animal already counted in the group.

The interface must distinguish these operations.

### BL-LIVE-08: Group Transfers

Transferring an animal between groups within the same farm must not change total farm population.

The source and destination populations must update consistently.

Species compatibility must be enforced.

### BL-LIVE-09: Farm Transfers

A transfer between farms must update ownership or custody according to an authorized transfer workflow.

The originating and receiving farm counts must remain consistent.

History must remain available according to approved access rules.

Do not implement an unverified cross-owner transfer by silently changing a farm identifier.

### BL-LIVE-10: Historical Animals

Sold, deceased, permanently lost and transferred-out animals must retain historical information.

Their inclusion in current livestock counts depends on their lifecycle and ownership status.

## 6. Livestock Lifecycle and Security Status

### BL-STATUS-01: Lifecycle State

The livestock domain must distinguish appropriate lifecycle states such as:

- Active.
- Sold.
- Deceased.
- Transferred out.
- Permanently lost.
- Archived where appropriate.

The exact technical enumeration is defined in the database specification.

### BL-STATUS-02: Independent Operational States

Do not use a single overloaded status field to represent unrelated conditions.

Separate concerns include:

- Lifecycle status.
- Health incident status.
- Market availability status.
- Missing livestock status.
- Device connectivity status.
- Institutional verification status.

An animal may be active, receiving health follow-up and connected to a tracker at the same time.

### BL-STATUS-03: Missing Animals

A missing animal is not automatically deceased or permanently lost.

A missing report must create a security incident.

The animal remains part of the farmer's recorded ownership until an authorized outcome establishes otherwise.

The interface should distinguish:

- Recorded active ownership.
- Confirmed present animals where information supports it.
- Reported missing animals.

Missing livestock must not be represented as physically present merely because it remains in the ownership inventory.

### BL-STATUS-04: Missing Livestock Availability

Reported missing animals must become ineligible for new sale availability.

Existing affected availability must be restricted, adjusted or suspended according to the relevant listing rules.

### BL-STATUS-05: Recovery

Recovering a missing animal clears or resolves its missing incident as appropriate.

If the animal was never removed from the ownership inventory, recovery must not increase the population.

If an animal was previously recorded as permanently lost, recovery requires an explicit, auditable reinstatement.

### BL-STATUS-06: Permanent Loss

A confirmed permanent loss may reduce the relevant recorded inventory.

The system must preserve the loss reason, date and originating incident reference where applicable.

## 7. Inventory Movement Rules

### BL-INV-01: Population-Changing Events

Population may change through:

- Initial inventory registration.
- Birth.
- Purchase.
- Authorized transfer.
- Sale.
- Death.
- Confirmed permanent loss.
- Authorized correction.

All changes must be traceable to an originating activity.

### BL-INV-02: Positive Events

Birth and purchase activities increase livestock population by the actual recorded quantity.

For individually registered animals, population must not be incremented separately after creating identities already included in the operation.

### BL-INV-03: Negative Events

Completed sales, deaths and confirmed permanent losses decrease eligible inventory by the actual quantity.

An operation must not remove more animals than are eligible and available for that operation.

### BL-INV-04: Identified Animal Selection

When selling, transferring or recording the death of an individually identified animal, the system must preserve the specific animal identity and update its lifecycle.

Do not silently remove an arbitrary identified animal from a group.

### BL-INV-05: Group-Only Reductions

For bulk operations involving unidentified animals, the reduction must come from the eligible group-only population.

If the requested quantity exceeds the group-only population, the farmer must identify any affected individually registered animals explicitly.

### BL-INV-06: Inventory History

Inventory must have an auditable movement history.

At minimum, retain:

- Originating activity.
- Affected resource.
- Quantity.
- Movement type.
- Effective activity date.
- Recorded time.
- Responsible actor.

### BL-INV-07: Inventory Corrections

Corrections require an explicit reason.

Do not expose unrestricted editing of calculated stock balances or population totals.

A correction must create an appropriate adjustment or controlled correction record.

## 8. Farm Record Rules

### BL-REC-01: Unified Activity Service

Manual records, assisted records and future voice-generated records must use the same business validation and record creation services.

Do not implement different inventory or financial logic for different input methods.

### BL-REC-02: Record Scope

A record must identify its relevant scope:

- Entire farm.
- Livestock species where appropriate.
- Livestock group.
- Individual animal.

Only compatible record types may use a given scope.

### BL-REC-03: Required Information

Each record type must define its required and optional information.

Unknown information must not be fabricated.

Optional fields must not prevent saving valid activities.

### BL-REC-04: Activity Date and Recorded Time

The system must distinguish:

- When the activity occurred.
- When the activity was entered.
- Who entered the activity.

Historical activities may be entered subject to applicable validation and reconciliation rules.

Do not assume all activities happened at the time they were submitted.

### BL-REC-05: Assisted Record Creation

Records created by extension workers must identify the affected farm and responsible assisting officer.

The action must comply with normal ownership, assignment and business rules.

### BL-REC-06: Duplicate Submission Prevention

Operations that create records must support appropriate duplicate submission prevention.

A retried request must not unintentionally create another livestock movement, financial record or feed adjustment.

Use an appropriate idempotency mechanism for operations with side effects.

### BL-REC-07: Atomic Updates

When a record affects multiple domains, related changes must succeed or fail together.

Example:

A livestock sale must not reduce livestock population while failing to create its required sale record.

Use database transactions for applicable operations.

### BL-REC-08: Corrections and Reversals

Corrections must account for all effects of the original activity.

Do not edit an originating record without reconciling affected inventory and financial entries.

Sensitive or finalized activities should use controlled correction or reversal workflows.

Historical changes must remain auditable.

### BL-REC-09: Deletion

Do not allow ordinary deletion of records that have meaningful inventory, financial or institutional effects without appropriate reversal and authorization.

Where applicable, use voiding or archival instead of destructive deletion.

## 9. Record Type Effects

| Activity | Livestock Effect | Feed Effect | Financial Effect |
|---|---|---|---|
| Initial livestock registration | Increase once | None | None unless acquisition cost is explicitly recorded |
| Livestock purchase | Increase | None | Purchase expense where applicable |
| Livestock birth | Increase | None | None by default |
| Livestock sale | Decrease after confirmation | None | Sale income according to payment status |
| Animal death | Decrease | None | No automatic expense |
| Missing animal report | No ownership count change | None | None |
| Animal recovery | Depends on prior inventory state | None | None |
| Feed purchase | None | Increase | Expense according to payment status |
| Feeding | None | Decrease when stock-tracked | No duplicate expense |
| Vaccination | None | None | Expense only if a cost is explicitly recorded |
| Illness report | None | None | None by default |
| Treatment | None | None | Expense where explicitly recorded |
| Production | None by default | None | None until sale or receipt is recorded |
| Weight measurement | None | None | None |
| Internal group transfer | No farm population change | None | None |
| Manure sale | None | None | Income where applicable |
| Feed exchange acquisition | None | Increase after confirmation | Expense where applicable |
| General expense | None | None | Expense |
| General income | None | None | Income |

The implementation must prevent duplicate financial or inventory effects when activities are connected.

## 10. Feed Inventory Rules

### BL-FEED-01: Feed Identity

Feed inventory items must belong to the appropriate farm.

Feed items should have:

- Feed name or type.
- Measurement unit.
- Current recorded stock.
- Relevant metadata where known.

### BL-FEED-02: Stock Movements

Feed inventory changes must originate from auditable stock activities.

Examples:

- Initial stock.
- Purchase.
- Confirmed exchange acquisition.
- Consumption.
- Spoilage or loss.
- Authorized adjustment.

### BL-FEED-03: Measurement Units

Quantities must use explicit units.

Do not add incompatible measurements directly.

Example:

- 20 kg + 30 kg = 50 kg.
- Five bags of unknown weight cannot automatically be converted into kilograms.

Where a valid conversion is known:

- Five bags at 50 kg per bag = 250 kg.

Where no conversion is available, retain the original measurement unit or request the required information.

### BL-FEED-04: Feed Purchase

A confirmed purchase increases the corresponding feed inventory.

A financial entry is created according to the actual recorded cost and payment status.

The same purchase must not create duplicate expenses.

### BL-FEED-05: Feed Consumption

Consumption reduces the relevant recorded stock.

The quantity must be positive and compatible with the stored unit.

If recorded stock is insufficient, the system must reject the ordinary stock deduction and provide a clear correction or missing-purchase workflow.

Do not silently create negative inventory.

### BL-FEED-06: Non-Stock Feeding

Farmers may feed animals through grazing or other resources that are not held in recorded inventory.

Such feeding activities may be recorded without deducting unrelated feed stock.

### BL-FEED-07: Low Stock

Low-stock alerts must depend on recorded quantities and configured thresholds.

Do not estimate remaining feeding days without sufficient consumption information.

### BL-FEED-08: Resource Recommendations

Feed listings may be recommended based on availability, location and relevant category.

A recommendation must not imply verified nutritional adequacy or safety.

## 11. Financial Rules

### BL-FIN-01: Financial Record Ownership

Every financial record must belong to the appropriate authorized farm or participant context.

Financial records must not be publicly accessible.

### BL-FIN-02: Monetary Representation

Money must use an appropriate exact representation, such as integer minor units or fixed-precision decimal values.

Do not use binary floating-point arithmetic for authoritative monetary calculations.

Store currency explicitly.

The initial currency is NGN.

### BL-FIN-03: Income and Expenses

The farmer financial experience focuses on recorded income and expenses.

The recorded cash difference is:

    Recorded cash difference =
        Recorded money received - Recorded money paid

This is not automatically:

- A bank account balance.
- Available physical cash.
- Formal accounting profit.
- Net asset value.

### BL-FIN-04: Amount and Payment Status

The financial value of a transaction and the amount actually paid or received may differ.

The system must not assume all sales and purchases are fully paid unless the user confirms that fact.

Where credit or partial payment is supported, distinguish:

- Total transaction amount.
- Amount paid or received.
- Remaining outstanding amount.

If detailed credit management is deferred, avoid treating an unknown payment as completed cash movement.

### BL-FIN-05: Unknown Cost

A missing acquisition cost is unknown, not automatically zero.

Zero must represent an explicitly recorded zero-value transaction where applicable.

### BL-FIN-06: Linked Financial Records

Automatically generated financial records must reference their originating activity.

A source activity must not generate unintended duplicate entries.

### BL-FIN-07: Feed Expense Duplication

Buying feed creates the appropriate purchase expense.

Consuming the same feed does not create another purchase expense.

Consumption-based cost analytics may be introduced separately if approved.

### BL-FIN-08: Production and Revenue

Producing milk, eggs or other livestock products does not automatically create revenue.

Income is recorded when a relevant sale or actual receipt is recorded.

### BL-FIN-09: Corrections

Financial corrections must preserve auditability.

If an originating activity is corrected or reversed, its associated financial effects must be reconciled.

### BL-FIN-10: Financial Reports

Financial reports must state:

- Covered date range.
- Currency.
- Recorded income.
- Recorded expenses.
- Applicable data limitations.

Do not claim audited financial accuracy or verified profitability unless appropriate processes support that claim.

## 12. Animal Health Rules

### BL-HEALTH-01: Farmer Observations

Farmer-entered symptoms are observations.

They are not confirmed veterinary diagnoses.

### BL-HEALTH-02: Affected Quantity

Affected animal counts must be positive and compatible with the relevant livestock population or historical context.

If historical population differs from current population, the system must support appropriate review rather than silently accepting impossible counts.

### BL-HEALTH-03: Health Incident Creation

A submitted illness report must create an identifiable health incident.

The incident must reference:

- Reporting user.
- Relevant farm.
- Affected animal or group.
- Reported symptoms.
- Relevant dates.
- Affected quantity.
- Current workflow status.

### BL-HEALTH-04: Incident Status

The workflow should distinguish appropriate states such as:

- Submitted.
- Under Review.
- Additional Information Required.
- Referred.
- In Progress.
- Resolved.
- Closed.

The technical state machine must enforce permitted transitions.

### BL-HEALTH-05: Severity

Severity indicators may originate from approved rules or authorized personnel.

Automated severity indicators must not be represented as professional diagnosis.

### BL-HEALTH-06: Professional Assessment

Professional assessments require relevant authorization.

The system must record the responsible professional and assessment time.

### BL-HEALTH-07: Mortality Information

Deaths reported during illness assessment must not automatically create duplicate inventory reductions.

A mortality observation and a confirmed livestock death record are related but distinct activities.

If a reported death is converted into an inventory-affecting death record, link the records and prevent duplication.

### BL-HEALTH-08: Treatment Records

Farmers may record known treatment information.

The system must not autonomously prescribe medication.

### BL-HEALTH-09: Vaccination Reminders

Vaccination reminders must derive from recorded due dates or approved schedules.

A reminder does not establish that vaccination has occurred.

Recording a completed vaccination must update or resolve the appropriate reminder without deleting historical vaccination information.

## 13. Disease Surveillance and Advisory Rules

### BL-DISEASE-01: Risk Detection

Configured rules may flag concerning patterns, including:

- Multiple affected animals.
- Unusual reported mortality.
- Approved urgent symptoms.
- Geographic concentrations of related reports.

The source data and applicable rule should be identifiable.

### BL-DISEASE-02: Suspected Versus Confirmed

Do not convert a cluster of reports into a confirmed outbreak automatically.

Professional assessment and relevant institutional procedures are required.

### BL-DISEASE-03: Advisory Authorization

Only authorized users may publish official disease advisories.

Drafting, approval and publication permissions must be distinguishable.

### BL-DISEASE-04: Advisory Information

A published advisory must include:

- Title.
- Approved content.
- Official source.
- Publisher.
- Publication time.
- Relevant target criteria.
- Severity where applicable.
- Current publication status.

### BL-DISEASE-05: Targeting

Advisories may target:

- State.
- LGA.
- Community.
- Relevant livestock species.
- Other approved criteria.

Eligibility should consider registered livestock and relevant farmer species preferences.

Targeting must be evaluated consistently at publication.

The system must preserve sufficient information to explain why a user received an advisory.

### BL-DISEASE-06: Advisory History

Corrections, withdrawals and replacements must preserve appropriate publication history.

Do not silently rewrite important previously published safety information.

### BL-DISEASE-07: Delivery

Distinguish:

- Advisory published.
- Notification created.
- Delivery confirmed by supported channel.
- Notification viewed.
- Advisory acknowledged.

Do not treat all five events as equivalent.

### BL-DISEASE-08: External Sources

External surveillance information must retain appropriate source attribution and verification status.

Unavailable integrations must not be represented as live data feeds.

## 14. Agricultural Exchange Rules

### BL-EXCH-01: Supported Resource Types

The exchange supports relevant:

- Agricultural by-products for animal feed.
- Other approved feed resources.
- Appropriately processed livestock manure.

It must not become a general commercial product marketplace.

### BL-EXCH-02: Listing Ownership

Listings belong to their authorized creators.

Only owners or appropriately authorized moderators may modify listings.

### BL-EXCH-03: Listing Information

Every listing must contain sufficient information for a participant to understand:

- Resource type.
- Available quantity.
- Measurement unit.
- General location.
- Availability.
- Price or negotiation status.

Relevant condition or processing information must be collected according to resource type.

### BL-EXCH-04: Listing State

Supported conceptual states include:

- Draft.
- Active.
- Paused.
- Exhausted.
- Closed.
- Removed by authorized moderation.

Only eligible active listings with available quantities should appear in ordinary discovery.

### BL-EXCH-05: Quantity Tracking

The system must distinguish:

- Total listed quantity.
- Reserved quantity.
- Completed quantity.
- Remaining available quantity.

A possible accounting model is:

    Available quantity =
        Current offered quantity
        - Reserved quantity
        - Completed quantity

The selected database representation must avoid subtracting completed quantities twice.

### BL-EXCH-06: Exchange Request

A request must reference:

- The listing.
- Requesting participant.
- Requested quantity.
- Current request status.
- Relevant timestamps.

A request alone must not create a completed sale or inventory purchase.

### BL-EXCH-07: Request Acceptance

Accepting a request may reserve the agreed quantity.

Reservations must be enforced consistently.

Concurrent requests must not reserve more resources than are available.

### BL-EXCH-08: Request States

Conceptual states include:

- Pending.
- Accepted.
- Declined.
- Cancelled.
- Completed.
- Disputed or requiring support where applicable.

Permitted transitions must be validated by the backend.

### BL-EXCH-09: Cancellation

Cancelling an accepted request before completion must release the reserved quantity where appropriate.

Do not release the same reservation more than once.

### BL-EXCH-10: Completion

Completion must record the actual exchanged quantity.

The reservation and remaining listing availability must be reconciled atomically.

If the completed quantity differs from the original request, validate and record the difference.

### BL-EXCH-11: Quantity Example

A crop farmer lists 500 kg of groundnut haulms.

A livestock farmer requests 100 kg.

After acceptance:

- Reserved: 100 kg.
- Available to other participants: 400 kg.

After completion:

- Reserved: 0 kg.
- Completed: 100 kg.
- Remaining available: 400 kg.

After cancellation instead of completion:

- Reserved: 0 kg.
- Completed: 0 kg.
- Remaining available: 500 kg.

### BL-EXCH-12: Farm Record Integration

A confirmed feed acquisition may create a linked feed stock addition and relevant financial entry.

A confirmed manure sale may create a linked financial entry.

Do not automatically create records for both participants without appropriate confirmation and ownership.

The same completed exchange must not generate duplicate inventory or financial effects.

### BL-EXCH-13: Feed Suitability

Listings must not be represented as nutritionally approved or safety-certified without an appropriate verification process.

The application may present relevant safety information and encourage professional guidance.

### BL-EXCH-14: Manure Safety

Manure listings should include relevant processing or condition information.

Do not present raw or unverified manure as certified safe agricultural fertilizer.

### BL-EXCH-15: Payment and Delivery

ILMS facilitates communication and transaction recording.

It does not process payments, hold funds or manage a delivery fleet.

A platform completion status does not constitute independently verified payment settlement.

## 15. Institutional Market Linkage Rules

### BL-MARKET-01: Explicit Opt-In

Market partners may discover only livestock explicitly made available by authorized farmers.

Registration of an animal does not make it visible to market partners.

### BL-MARKET-02: Existing Inventory

Market availability must reference existing eligible livestock records or group quantities.

Do not create duplicate animals when publishing availability.

### BL-MARKET-03: Availability Eligibility

Animals must not be listed if they are:

- Sold.
- Deceased.
- Transferred out.
- Confirmed permanently lost.
- Reported missing.
- Restricted by an applicable authorized movement or sale restriction.

Other restrictions may be introduced through approved institutional procedures.

### BL-MARKET-04: Availability Quantity

The quantity offered must not exceed eligible livestock.

Overlapping availability listings must not unintentionally offer the same identified animal or group-only quantity multiple times.

The system should track offered and reserved livestock quantities appropriately.

### BL-MARKET-05: Availability States

Conceptual listing states include:

- Available.
- Paused.
- Reserved where applicable.
- Partially Sold.
- Completed.
- Withdrawn.
- Restricted.

Negotiations may exist independently of the listing's overall availability state.

### BL-MARKET-06: Publication Effects

Publishing livestock availability changes market visibility.

It does not change livestock ownership, population or income.

### BL-MARKET-07: Partner Contact

Only approved active market partner accounts may initiate partner-specific availability conversations.

Conversations must reference the relevant availability listing.

### BL-MARKET-08: Negotiation

Negotiation is not equivalent to a sale.

Do not reduce livestock counts or generate sale revenue merely because a partner expresses interest.

### BL-MARKET-09: Reservation

A supported reservation may temporarily allocate relevant livestock to an agreed transaction.

A reservation must not reduce the farmer's actual ownership inventory.

Reservations must be released or completed according to validated status transitions.

### BL-MARKET-10: Completed Sale

After farmer confirmation of the actual sale:

1. Validate livestock ownership and eligibility.
2. Validate actual sale quantity.
3. Validate relevant individual animal identities.
4. Record the sale.
5. Update livestock population.
6. Update lifecycle status.
7. Reconcile market availability.
8. Create appropriate financial effects.
9. Resolve relevant hardware associations.
10. Generate necessary activity or notification records.

Related authoritative updates must occur atomically where appropriate.

### BL-MARKET-11: Partial Sale Example

Initial inventory: 35 cattle.

Published availability: 20 cattle.

Partner arranges purchase of 10 cattle.

After confirmed completion:

- Remaining inventory: 25 cattle.
- Completed quantity: 10 cattle.
- Remaining availability: 10 cattle, assuming no other restrictions or reservations.

Do not mark the entire listing sold when only part has been completed.

### BL-MARKET-12: Off-Platform Sale

A farmer may record a completed sale arranged outside ILMS.

Any overlapping availability must be reconciled to prevent unavailable animals remaining advertised.

### BL-MARKET-13: Changing Eligibility

Death, permanent loss, missing status, transfer or other relevant restrictions must update or restrict affected availability.

### BL-MARKET-14: Market Partner Boundaries

Market partners receive only relevant livestock availability information and authorized communication access.

They do not control farmer inventory or private farm records.

### BL-MARKET-15: Partner Generalization

All partner organizations follow the same approved participation model.

PLACOM must not be implemented as an exclusive hardcoded system dependency.

## 16. Hardware and Device Rules

### BL-DEV-01: Device Identity

Every registered hardware device must have a unique internal identity and appropriate external hardware identifiers.

### BL-DEV-02: Device Ownership

A device must have an authorized ownership or management relationship.

Users must not claim a device merely by knowing a public identifier.

Use an appropriate secure activation or authorized provisioning process.

### BL-DEV-03: Device Capabilities

Each device type must explicitly define its supported capabilities.

Examples:

- Identification.
- Gate event detection.
- Location reporting.
- Battery reporting.
- Connectivity reporting.
- Supported tamper detection.

The application must expose only supported monitoring features.

### BL-DEV-04: Animal-Specific Association

An animal-specific tracking device must reference an individually identified animal.

A group-only population cannot directly identify a particular tracked animal.

### BL-DEV-05: Location or Infrastructure Association

Gate readers and other fixed monitoring devices may be associated with authorized farm locations or monitored infrastructure rather than individual animals.

Do not force every hardware type into an animal collar data model.

### BL-DEV-06: Association History

Device assignments must retain historical information.

Reassigning a device must not silently move previous telemetry to the newly associated animal.

### BL-DEV-07: Association Conflicts

Incompatible simultaneous device assignments must be prevented.

Any supported multiple-device arrangement must be explicitly modeled.

### BL-DEV-08: Sale and Transfer

When an animal is sold or transferred, its active device association must be reviewed and resolved according to device ownership and actual transaction arrangements.

Selling an animal does not automatically transfer ownership of the associated hardware.

The previous owner must not continue receiving private tracking information about the transferred animal without authorization.

### BL-DEV-09: Device Removal

Removing an association must not delete historical telemetry or incident records.

### BL-DEV-10: Device Credentials

Device secrets and activation credentials must be handled separately from publicly displayed identifiers.

Never expose device secrets through ordinary farmer-facing responses.

## 17. Telemetry and Security Event Rules

### BL-TRACK-01: Event Authentication

Every hardware event must originate from an authenticated device or authorized gateway.

Unauthenticated events must be rejected.

### BL-TRACK-02: Event Validation

Events must be validated against:

- Device identity.
- Supported event type.
- Expected schema.
- Relevant timestamps.
- Valid data ranges.
- Authorized association.

### BL-TRACK-03: Event Time

Distinguish:

- Time the device observed an event.
- Time the backend received the event.
- Time the event was processed.

A delayed device event must not automatically replace more recent valid information.

### BL-TRACK-04: Duplicate Events

Repeated or retried device events must not generate duplicate authoritative events or repeated alerts unnecessarily.

Use a suitable event identifier or deduplication mechanism.

### BL-TRACK-05: Last Known Location

The latest valid location must be selected using appropriate event ordering.

Display its timestamp and freshness.

Invalid or older coordinates must not overwrite a more recent valid location.

### BL-TRACK-06: Device Freshness

A device may be:

- Awaiting its first report.
- Reporting within its expected update interval.
- Reporting stale information.
- Offline or unreachable according to configured criteria.

Freshness thresholds must depend on supported hardware behavior.

Do not invent a universal update interval for every device type.

### BL-TRACK-07: Unknown Location

If location information is unavailable or stale:

- Clearly identify the limitation.
- Preserve the last known position where appropriate.
- Do not imply current confirmed location.
- Do not represent the animal as safe solely because no new event was received.

### BL-TRACK-08: Gate Events

Gate detection indicates an observed event at a monitored location.

It does not establish continuous animal position.

### BL-TRACK-09: GPS Monitoring

GPS-capable devices may provide reported coordinates.

Only supported location events may be used for location display or geofence evaluation.

### BL-TRACK-10: Geofences

Geofence evaluation must use valid supported location data and an appropriately configured boundary.

Boundary crossings should consider available position accuracy and suitable event handling to reduce false alerts.

### BL-TRACK-11: Alert Generation

Alerts may arise from:

- Supported boundary crossing.
- Unexpected gate movement.
- Low battery.
- Device disconnection.
- Supported tamper events.
- Other approved security conditions.

Alerts must identify their originating event and affected resource.

### BL-TRACK-12: Alert Deduplication

Repeated reports of the same ongoing condition should not continuously generate identical urgent notifications.

Use appropriate incident grouping, transitions or notification cooldown rules.

### BL-TRACK-13: Security Incident Distinction

A device-generated movement alert is not proof of theft.

Missing reports, suspected theft and confirmed incident outcomes must remain distinguishable.

### BL-TRACK-14: Sensitive Location Data

Precise locations must be visible only to the animal's authorized owner and other explicitly authorized personnel.

Public exchange and market listing responses must not expose private tracking coordinates.

### BL-TRACK-15: Simulation Isolation

Simulated hardware events must be explicitly identified.

Test events must not be mixed with production telemetry without clear separation.

A simulation must not generate misleading real-world emergency notifications.

## 18. Missing Livestock Incident Rules

### BL-SEC-01: Incident Creation

A missing livestock report must reference the affected animal or group, reporting farmer, relevant quantity and last known information.

### BL-SEC-02: Multiple Reports

The system should prevent unintended duplicate active incidents for the same missing animal or event.

Additional information should update the existing relevant incident where appropriate.

### BL-SEC-03: Incident States

Conceptual states include:

- Reported.
- Under Review.
- Follow-up in Progress.
- Recovered.
- Confirmed Loss.
- Closed.
- Withdrawn with reason.

### BL-SEC-04: Recovery and Loss

Recovery or confirmed loss must apply the appropriate livestock inventory rules.

An incident resolution must not duplicate an earlier inventory adjustment.

### BL-SEC-05: Safety

Security workflows must encourage appropriate verification, safe reporting and authorized assistance.

The application must not instruct farmers to confront or pursue suspected thieves.

## 19. Extension and Support Rules

### BL-EXT-01: Farmer Assignment

An extension worker may access farmers through explicit assignments or approved jurisdiction.

Assignment changes must be traceable.

### BL-EXT-02: Request Ownership

Every support request must belong to its requesting participant and applicable authorized service scope.

### BL-EXT-03: Request Routing

Support requests should be routed according to:

- Request category.
- Farmer assignment.
- Relevant jurisdiction.
- Required professional authority.
- Configured institutional procedures.

If no eligible officer is assigned, the request must remain visible to the appropriate authorized coordination queue.

### BL-EXT-04: Request States

Conceptual states include:

- Submitted.
- Assigned.
- In Progress.
- Awaiting Farmer Response.
- Referred.
- Resolved.
- Closed.

### BL-EXT-05: Case Assignment

Only authorized personnel may assign or reassign cases.

The previous assignment history must remain available.

### BL-EXT-06: Case Resolution

A resolved request must retain an appropriate outcome, responsible actor and resolution time.

Resolution must not delete the conversation or supporting records.

### BL-EXT-07: Professional Boundaries

Extension workers must not exceed their authorized professional responsibilities.

Animal health cases requiring veterinary assessment must be referred appropriately.

### BL-EXT-08: Existing Resources

Learning and advisory content must retain its source and applicable approval status.

Do not present unapproved generated content as official L-PRES guidance.

## 20. Messaging Rules

### BL-MSG-01: Conversation Participants

Every conversation must identify its authorized participants.

Only participants and specifically authorized personnel may access conversation content.

### BL-MSG-02: Conversation Context

Where applicable, a conversation must reference:

- Exchange listing.
- Exchange request.
- Market availability listing.
- Support request.
- Health referral.
- Authorized institutional inquiry.

### BL-MSG-03: Conversation Reuse

Repeated contact actions for the same context and participants should reuse an appropriate existing conversation.

Avoid creating unnecessary duplicate threads.

### BL-MSG-04: Message Persistence

A message must be persisted before the system reports it as successfully sent.

### BL-MSG-05: Delivery and Read Status

Do not treat database persistence as proof that the recipient read the message.

Only show delivery and read states supported by actual application events.

### BL-MSG-06: Context Authorization

A participant must have authorized access to the relevant context before initiating a contextual conversation.

### BL-MSG-07: Historical Communication

Closing a listing or resolving a request must not automatically delete authorized conversation history.

Future communication eligibility should follow the appropriate moderation and access rules.

### BL-MSG-08: Attachments

Attachments must be associated with an authorized conversation.

File access must not be granted merely through knowledge of an internal storage path.

## 21. Notification Rules

### BL-NOTIF-01: Notification Ownership

Every notification must belong to the intended recipient or appropriately defined authorized audience.

### BL-NOTIF-02: Event Origin

Operational notifications should reference their originating activity or event.

### BL-NOTIF-03: Notification Creation

Notifications should be generated only after the originating authoritative operation succeeds.

Use a reliable mechanism for asynchronous notification processing where applicable.

### BL-NOTIF-04: Recipient Eligibility

Recipients must be determined using ownership, participation, assignment, role or approved targeting rules.

### BL-NOTIF-05: Read and Acknowledgment

Read status and explicit acknowledgment are separate.

Acknowledgment should retain its relevant timestamp.

### BL-NOTIF-06: External Delivery

External provider delivery information must be stored and displayed accurately.

Do not fabricate successful SMS or push delivery.

### BL-NOTIF-07: Duplicate Notifications

Retries of the same originating event must not create unnecessary duplicate notifications.

### BL-NOTIF-08: Notification Navigation

Notifications should link to relevant authorized application resources.

Opening a notification must still enforce current resource access permissions.

## 22. Institutional Administration Rules

### BL-ADMIN-01: Institutional Scope

Administrative queries must respect staff permissions and jurisdiction.

A frontend location filter must not be used as the only institutional access control.

### BL-ADMIN-02: Aggregated Statistics

Institutional metrics must derive from actual eligible records.

Examples:

- Registered farmer count.
- Active farmer count.
- Livestock population by species.
- Reported health incident count.
- Resolved support requests.
- Active market availability.
- Completed resource exchanges.

### BL-ADMIN-03: Metric Definitions

Every important metric should have a consistent definition.

Registered farmers and institutionally verified farmers are different metrics.

Reported incidents and confirmed outbreaks are different metrics.

Published availability and completed sales are different metrics.

Connected devices and currently reporting devices are different metrics.

### BL-ADMIN-04: Partner Approval

Only authorized institutional personnel may approve market partners.

Organization suspension must restrict partner-specific access.

### BL-ADMIN-05: Moderation

Moderation actions must identify the responsible officer and relevant reason.

Removing a listing from discovery must not silently delete legitimate transaction history.

### BL-ADMIN-06: Exports

Exports must enforce the same authorization and jurisdiction rules as ordinary queries.

Sensitive exports should retain appropriate audit information.

### BL-ADMIN-07: Staff Privileges

Administrative privileges must be explicitly assigned.

Administrators must not grant privileges they are not authorized to grant.

### BL-ADMIN-08: Official Communications

Official announcements and disease advisories must identify their publishing authority.

Draft, published, corrected and withdrawn content must remain distinguishable.

## 23. Audit and Historical Integrity

### BL-AUDIT-01: Audit Events

Significant activities requiring audit history include:

- Institutional verification.
- Role assignment.
- Permission changes.
- Account suspension.
- Sensitive record correction.
- Livestock inventory adjustment.
- Confirmed livestock sale.
- Device assignment and reassignment.
- Official advisory publication.
- Sensitive report export.
- Security incident resolution.

### BL-AUDIT-02: Audit Information

Audit records should include:

- Responsible actor.
- Action.
- Affected resource.
- Relevant timestamp.
- Appropriate change details.
- Reason where required.

Avoid placing unnecessary secrets or sensitive content in logs.

### BL-AUDIT-03: Historical Preservation

Business-critical history must not be silently overwritten.

Authorized deletion, anonymization and retention procedures must account for applicable privacy and institutional requirements.

## 24. Data Consistency and Concurrency

### BL-DATA-01: Authoritative Backend

The backend database is the authoritative operational source.

Frontend state and browser caches are temporary representations.

### BL-DATA-02: Concurrent Operations

The system must protect against conflicting operations.

Examples:

- Two partners attempting to reserve the same livestock.
- Two exchange requests consuming the same available quantity.
- Two sales affecting the same animal.
- Concurrent feed consumption exceeding recorded stock.
- Repeated hardware events generating duplicate alerts.

Use suitable database constraints, transactions, locking or version checks.

### BL-DATA-03: Validation

The backend must validate all important inputs regardless of frontend validation.

### BL-DATA-04: Failed Operations

A failed operation must not leave partially updated authoritative data.

The response must communicate failure accurately.

### BL-DATA-05: Retried Operations

Retries must not create unintended duplicate effects.

### BL-DATA-06: Offline Synchronization

If offline functionality is introduced, pending activities must remain distinguishable from synchronized activities.

Server-side conflicts must be resolved through explicit business rules.

Do not silently overwrite newer authoritative information.

## 25. Time and Date Rules

### BL-TIME-01: Storage

Store authoritative timestamps consistently, preferably in UTC.

### BL-TIME-02: Presentation

Display dates and times using appropriate user or institutional locale settings.

The initial operating timezone is Africa/Lagos.

### BL-TIME-03: Activity Dates

Preserve the actual reported activity date independently of record creation time.

### BL-TIME-04: Scheduled Activities

Reminders and scheduled activities must respect configured local dates and timezones.

### BL-TIME-05: Event Ordering

Device telemetry and operational events may arrive late or out of order.

Processing must account for this without incorrectly replacing more recent valid states.

## 26. Numerical and Measurement Rules

- Animal counts must be integers.
- Ordinary livestock additions and reductions must use positive quantities.
- Monetary values must use exact arithmetic.
- Feed quantities must use appropriate precision.
- Weight must have explicit units.
- Production quantities must have explicit units.
- Unit conversions must be known and validated.
- Unknown values must remain unknown.
- Division by zero must not produce misleading statistics.
- Percentages must identify an appropriate denominator.
- Empty datasets must not generate invented averages or totals.

## 27. Future Voice-Assisted Records

Voice-assisted record creation is deferred.

When introduced, it must follow these rules:

1. Transcribed speech is untrusted input.
2. Extracted information is a draft.
3. Missing values must not be invented.
4. Ambiguous references must be clarified.
5. The farmer must confirm the structured record.
6. The standard backend validation must run.
7. Normal inventory and financial rules must apply.
8. Duplicate submission prevention must apply.
9. Audio and transcription data must follow approved privacy and retention policies.

The voice feature must not become a separate authoritative record system.

## 28. Reference Business Scenarios

### Scenario A: Multi-Species Farmer

A farmer registers:

- 20 cattle.
- 15 goats.
- 100 chickens.

Expected farm population: 135 animals.

The dashboard displays all relevant species independently.

### Scenario B: Individual Identification

A herd contains 20 group-only cattle.

Three cattle receive individual identities.

Expected:

- Group-only population: 17.
- Identified animals: 3.
- Total group population: 20.

### Scenario C: Feed Purchase and Feeding

A farmer purchases 200 kg of feed for NGN 60,000 and confirms full payment.

The farmer later records consumption of 30 kg.

Expected:

- Remaining feed: 170 kg.
- Purchase expense: NGN 60,000.
- No duplicate feeding expense.

### Scenario D: Livestock Sale

A farmer owns 20 cattle and lists five for sale.

An approved partner contacts the farmer.

Expected before completion:

- Farm inventory: 20.
- Listed availability: 5.
- Sale income: unchanged.

The farmer later confirms selling three cattle for NGN 900,000, fully received.

Expected after completion:

- Farm inventory: 17.
- Remaining availability: 2.
- Recorded income increase: NGN 900,000.

### Scenario E: Missing Animal

A farmer owns 20 cattle.

One animal is reported missing.

Expected:

- Recorded ownership population: 20.
- Reported missing: 1.
- Missing animal unavailable for new market listing.
- Security incident created.

If recovered without a prior permanent loss adjustment:

- Recorded ownership population remains 20.
- Missing incident is resolved.

### Scenario F: Health Report

A farmer reports five sick goats.

Expected:

- Health incident created.
- Authorized support personnel notified.
- Appropriate risk flag evaluated.
- No automatic diagnosis.
- No automatic livestock population change.

### Scenario G: Feed Exchange

A crop farmer lists 500 kg of suitable crop residues.

A livestock farmer requests 100 kg.

After acceptance:

- 100 kg reserved.
- 400 kg available to other participants.

After completion:

- 100 kg recorded as exchanged.
- 400 kg remains available.
- Relevant farmer inventory and expense records are created only through confirmed integration.

### Scenario H: Hardware Event

A registered gate reader reports a supported exit event.

Expected:

- Authenticated event persisted.
- Associated animal or monitored location identified where supported.
- Relevant movement alert evaluated.
- No invented GPS coordinates.
- No automatic confirmation of theft.

### Scenario I: GPS Device Disconnection

A location-capable tracker stops reporting.

Expected:

- Last valid location retained.
- Last update time displayed.
- Current monitoring status identified as stale or unavailable.
- Animal not automatically classified as safe.

### Scenario J: Unauthorized Market Partner Access

A market partner attempts to retrieve a farmer's private financial records.

Expected:

- Backend rejects the operation.
- No protected information is returned.
- Appropriate security logging occurs where required.

### Scenario K: Duplicate Sale Submission

A farmer submits a sale and retries the same request because of a network interruption.

Expected:

- One authoritative sale.
- One corresponding population reduction.
- One corresponding financial effect.

### Scenario L: Failed Related Update

A confirmed sale cannot complete its required financial or inventory update.

Expected:

- The authoritative transaction is rolled back.
- No partially completed sale is presented as successful.
- The farmer receives an appropriate failure response.

## 29. Business Logic Implementation Standard

Every important domain operation must establish:

1. Required authorization.
2. Input validation.
3. Resource ownership and eligibility.
4. Permitted status transition.
5. Authoritative data changes.
6. Related domain effects.
7. Transaction boundaries.
8. Duplicate submission prevention.
9. Audit requirements.
10. Appropriate notifications.
11. Failure behavior.
12. Relevant tests.

Business rules must not exist exclusively inside frontend components.

Database constraints and transactional services must enforce critical invariants.

## 30. Change Management

If a proposed implementation conflicts with this document:

- Identify the conflict.
- Determine the affected requirements and workflows.
- Do not silently weaken data integrity or authorization.
- Obtain an appropriate product or architectural decision.
- Update the relevant specifications.
- Add or update regression tests.

Technical implementation details may evolve, but the defined business outcomes must remain consistent.