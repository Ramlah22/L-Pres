
# L-PRES ILMS — User Journeys and Application Flows

## 1. Purpose

This document defines the expected end-to-end experience of users interacting with ILMS.

Each workflow must have:

- A clear entry point.
- A recognizable user action.
- Minimal required input.
- Appropriate authorization.
- Backend persistence.
- Understandable feedback.
- A meaningful completion state.
- Appropriate failure handling.

Do not implement isolated screens without their connected workflows.

## 2. Journey Index

| Journey | Description |
|---|---|
| UJ-01 | Livestock farmer registration |
| UJ-02 | Crop farmer registration |
| UJ-03 | Farmer dashboard and species navigation |
| UJ-04 | Individual livestock registration |
| UJ-05 | Group livestock registration |
| UJ-06 | Individual identification within a group |
| UJ-07 | Daily farm record creation |
| UJ-08 | Feed purchase and consumption |
| UJ-09 | Farm finances and reports |
| UJ-10 | Illness reporting and professional review |
| UJ-11 | Disease advisory publication and delivery |
| UJ-12 | Vaccination recording and reminders |
| UJ-13 | Feed listing and exchange |
| UJ-14 | Manure listing and exchange |
| UJ-15 | Livestock availability and institutional market linkage |
| UJ-16 | Completed livestock sale |
| UJ-17 | Tracking device registration |
| UJ-18 | Livestock monitoring and security events |
| UJ-19 | Missing livestock reporting |
| UJ-20 | Farmer extension support request |
| UJ-21 | Extension-assisted farmer management |
| UJ-22 | Institutional announcements |
| UJ-23 | Contextual communication |
| UJ-24 | Market partner onboarding |
| UJ-25 | L-PRES staff and permission management |
| UJ-26 | Institutional monitoring and reporting |
| UJ-27 | Future voice-assisted record creation |

## 3. UJ-01: Livestock Farmer Registration

### Actor

New livestock farmer.

### Entry Point

Public registration page.

### Primary Flow

1. Select "I rear livestock".
2. Enter name, phone number and password.
3. Complete configured account verification, where applicable.
4. Enter basic farm details.
5. Select state, LGA and community.
6. Select all livestock species currently reared.
7. Select a supported preferred language.
8. Confirm farm setup.
9. Enter the personalized dashboard.
10. Register the first animal or group when ready.

### Experience Requirements

- Allow multiple livestock selections.
- Keep setup short.
- Do not require full animal inventory during onboarding.
- Do not require exact breed, farm size or livestock weight.
- Do not force institutional verification before basic permitted usage.
- Allow the farmer to update relevant preferences later.

### Completion

The farmer has an authenticated account, an associated farm and saved livestock preferences.

### Alternative and Failure Paths

- Existing phone number: provide a sign-in or recovery path.
- Invalid details: highlight the relevant field.
- Network failure: preserve available input and allow retry.
- Unsupported language: explain available language options.
- Incomplete setup: allow resumption after sign-in.

## 4. UJ-02: Crop Farmer Registration

### Actor

Crop farmer participating in the agricultural exchange.

### Primary Flow

1. Select "I grow crops".
2. Enter name, phone number and password.
3. Complete configured verification where applicable.
4. Enter general location.
5. Enter the agricultural exchange homepage.
6. Choose to sell crop residues or find manure.

### Completion

The participant can use relevant feed and manure exchange services.

### Constraints

Do not request crop inventory, farmland dimensions, planting schedules or crop management information.

Do not route crop-only users to the livestock management dashboard.

A livestock farmer who grows crops should use their existing account rather than register again.

## 5. UJ-03: Farmer Dashboard and Species Navigation

### Actor

Authenticated livestock farmer.

### Primary Flow

1. Open Home.
2. View relevant urgent alerts.
3. View farm livestock summary.
4. View recorded income and expenses summary.
5. Select a livestock species.
6. View the corresponding animals and groups.
7. Open an animal or group profile.
8. Review recent activities or add a record.

### Empty State

If the farmer has no registered livestock:

- Display zero registered animals.
- Show a clear Add Livestock action.
- Avoid displaying sample financial activity or fictitious animals.

If no tracking device is connected:

- Display a Connect Device action.
- Do not display a fictional animal map.

## 6. UJ-04: Individual Livestock Registration

### Actor

Livestock farmer or authorized assisting extension worker.

### Entry Points

- Home quick action.
- My Livestock.
- Species-specific page.
- Tracking device association flow.

### Primary Flow

1. Select Add Livestock.
2. Select the species.
3. Select One Animal.
4. Enter known identification information.
5. Optionally add breed, sex, age, weight or photograph.
6. Select an existing group if appropriate.
7. Confirm registration.
8. Save the animal.
9. Display the animal profile.
10. Update relevant livestock counts.

### Important Distinction

The user must indicate whether the animal is newly added to the farm inventory or already counted within an existing livestock group.

If the animal is already counted, follow UJ-06 instead of increasing the population.

### Completion

The animal has a unique internal identity and a valid farm association.

### Failure Paths

- Duplicate external identification: request review or correction.
- Invalid ownership association: reject.
- Failed save: retain entered information and allow retry.

## 7. UJ-05: Group Livestock Registration

### Actor

Livestock farmer or authorized assisting extension worker.

### Primary Flow

1. Select Add Livestock.
2. Select livestock species.
3. Select Group of Animals.
4. Enter group name or accept generated name.
5. Enter the number of animals.
6. Optionally enter additional group information.
7. Confirm registration.
8. Save the group.
9. Display group profile and population.

### Example

A farmer registers 50 cattle as Herd A.

The system creates a group containing 50 group-only animals.

No individual animal identities are required at this stage.

### Completion

The farm inventory reflects the registered population.

### Failure Paths

- Quantity is zero, negative or fractional: reject.
- Unsupported species: provide a valid selection.
- Save fails: do not display an increased inventory.

## 8. UJ-06: Individual Identification Within a Group

### Actor

Livestock farmer or authorized assisting extension worker.

### Scenario

A farmer registered 50 cattle as a herd and wants to identify five animals individually.

### Primary Flow

1. Open the existing herd.
2. Select Identify Animal.
3. Enter available identification information.
4. Confirm that the animal already belongs to the herd.
5. Save its individual profile.
6. Repeat for additional animals if necessary.

### System Result

Before:

- Group-only cattle: 50.
- Individually identified cattle: 0.
- Total cattle: 50.

After identifying five animals:

- Group-only cattle: 45.
- Individually identified cattle: 5.
- Total cattle: 50.

### Completion

Individual identities exist without duplicating livestock inventory.

### Failure Paths

- No unidentified animals remain: prevent additional identification from that group.
- Species mismatch: reject.
- Existing tag already assigned: require resolution.

## 9. UJ-07: Daily Farm Record Creation

### Actor

Livestock farmer.

### Primary Flow

1. Select Add Record.
2. Choose what happened.
3. Select the relevant animal, group or entire farm.
4. Enter the necessary activity-specific information.
5. Review the record when additional consequences require confirmation.
6. Select Save.
7. Persist the activity and associated business updates.
8. Show a short success message.
9. Return to the relevant record history or previous screen.

### Examples

- Feeding cattle.
- Paying for transportation.
- Recording milk production.
- Recording births.
- Recording vaccination.
- Recording animal weight.

### Requirements

- Prefill known context.
- Default the activity date appropriately.
- Keep notes optional.
- Do not require unrelated fields.
- Prevent duplicate submission.
- Avoid unnecessary confirmation steps for routine activities.

### Completion

The activity is saved once and all required related updates are applied.

### Failure Paths

- Required information missing: identify the field.
- Insufficient stock or livestock quantity: explain the problem.
- Network failure: preserve the draft.
- Duplicate submission: return the existing result rather than duplicate records.

## 10. UJ-08: Feed Purchase and Consumption

### Feed Purchase

1. Open Add Record.
2. Select Feed Purchase.
3. Select or create the feed type.
4. Enter quantity and unit.
5. Enter purchase amount where applicable.
6. Confirm the purchase.
7. Update feed stock.
8. Create the associated expense.
9. Display the updated inventory.

### Feed Consumption

1. Open Add Record.
2. Select Feeding.
3. Select animal or group.
4. Select feed type.
5. Enter quantity consumed.
6. Save the activity.
7. Reduce recorded feed stock.
8. Display the updated remaining quantity.

### Example

A farmer purchases five 50 kg bags of feed.

Recorded stock increases by 250 kg.

The farmer later records feeding 20 kg.

Recorded stock becomes 230 kg.

The purchase expense is recorded once.

### Failure Paths

- Unknown bag weight: do not invent a kilogram conversion.
- Incompatible units: request a valid quantity.
- Insufficient stock: prompt the farmer to record missing purchases or correct inventory through an approved workflow.

## 11. UJ-09: Farm Finances and Reports

### Primary Flow

1. Open Records or the financial summary on Home.
2. View recorded income and expenses.
3. Select a date range.
4. Review transactions.
5. Open an originating activity where available.
6. Generate a relevant farm report.
7. Export the report where supported.

### Completion

The farmer receives a summary derived from their actual recorded activities.

### Constraints

Do not label recorded net income as a bank balance.

Do not claim that a generated report guarantees financing or insurance approval.

## 12. UJ-10: Illness Reporting and Professional Review

### Actors

Livestock farmer, assigned extension worker and authorized animal health personnel.

### Farmer Flow

1. Select Report Illness.
2. Select affected animal or livestock group.
3. Select observable symptoms.
4. Enter number affected.
5. Enter approximate symptom onset.
6. Enter any recorded deaths.
7. Optionally attach photographs or notes.
8. Submit the report.
9. Receive a reference and status.

### System Flow

1. Validate the report.
2. Save the health incident.
3. Apply configured risk flagging rules.
4. Route the incident to appropriate authorized personnel.
5. Notify the responsible officer.
6. Display the incident in the farmer's request history.

### Officer Flow

1. Open assigned or authorized health reports.
2. Review the submitted information.
3. Request additional information if needed.
4. Refer the case or record an authorized assessment.
5. Provide appropriate guidance.
6. Record follow-up or resolution.

### Completion

The farmer receives relevant support and the incident retains an auditable history.

### Constraints

A submitted report is a suspected health incident, not a confirmed disease outbreak.

A risk flag is not a diagnosis.

The system must not autonomously prescribe veterinary medication.

If urgent professional help is needed, provide a clear escalation path.

## 13. UJ-11: Disease Advisory Publication and Delivery

### Actor

Authorized L-PRES animal health personnel.

### Primary Flow

1. Open Animal Health administration.
2. Create an advisory draft.
3. Enter official source and approved guidance.
4. Select affected species.
5. Select target geographic areas.
6. Set severity and relevant validity dates.
7. Obtain required authorization.
8. Publish the advisory.
9. Generate notifications for relevant farmers.
10. Monitor acknowledgment and available delivery information.

### Farmer Flow

1. Receive the relevant notification.
2. Open the advisory.
3. Review source, affected livestock and approved actions.
4. Acknowledge the advisory where required.
5. Report observed symptoms or request support if necessary.

### Failure Paths

- Missing official source: prevent publication.
- Unauthorized publisher: reject.
- Invalid targeting: correct before publication.
- Advisory requires correction: issue an authorized update or withdrawal.

### Completion

Relevant farmers can access the verified advisory.

In-app availability must not be confused with confirmed SMS delivery or farmer acknowledgment.

## 14. UJ-12: Vaccination Recording and Reminders

### Primary Flow

1. Select Add Record.
2. Select Vaccination.
3. Select relevant animal or group.
4. Enter vaccine information.
5. Enter vaccination date.
6. Enter number vaccinated where applicable.
7. Enter approved next due date if known.
8. Save the record.
9. Update health history.
10. Create the appropriate reminder.

### Completion

The vaccination is recorded and relevant reminders become available.

### Constraint

The application must not invent vaccine schedules or treat a reminder as confirmation that vaccination occurred.

## 15. UJ-13: Feed Listing and Exchange

### Actors

Crop farmer or other eligible feed supplier and livestock farmer.

### Supplier Flow

1. Open the agricultural exchange.
2. Select Create Feed Listing.
3. Enter resource type.
4. Enter available quantity and unit.
5. Enter price or negotiable status.
6. Enter general location.
7. Describe condition and relevant storage information.
8. Optionally add photographs.
9. Publish the listing.

### Livestock Farmer Flow

1. Open Exchange.
2. Select Find Feed.
3. Search or filter available resources.
4. Open a relevant listing.
5. Review quantity, condition, price and location.
6. Request a quantity or contact the supplier.
7. Communicate through the associated conversation.

### Exchange Flow

1. Supplier accepts or declines the request.
2. Participants agree on price and collection arrangements.
3. Participants complete the exchange independently.
4. Record the transaction outcome.
5. Update the remaining listing quantity.
6. Allow the livestock farmer to confirm creation of associated feed stock and expense records.

### Example

A crop farmer lists 500 kg of groundnut haulms.

A livestock farmer requests 100 kg.

The participants complete the exchange.

The listing reflects the remaining available quantity according to the reservation and completion rules.

### Constraints

The platform does not collect payment.

The platform must not certify unverified feed quality.

The feed inventory update requires a confirmed acquisition, not merely a request.

## 16. UJ-14: Manure Listing and Exchange

### Actors

Livestock farmer and crop farmer.

### Livestock Farmer Flow

1. Open Exchange.
2. Select Manure.
3. Select Create Listing.
4. Enter manure source.
5. Enter processing or condition information.
6. Enter quantity and unit.
7. Enter price or negotiable status.
8. Enter general location.
9. Publish the listing.

### Crop Farmer Flow

1. Open the agricultural exchange.
2. Select Find Manure.
3. Discover a relevant listing.
4. Review available information.
5. Submit a request or contact the farmer.
6. Coordinate collection or delivery independently.

### Completion

The exchange outcome is recorded.

Listing quantities are updated.

The livestock farmer may confirm an associated income record where applicable.

### Constraints

The system must not present unverified manure as certified fertilizer.

Do not introduce crop production or soil management software.

## 17. UJ-15: Livestock Availability and Institutional Market Linkage

### Actors

Livestock farmer and approved market partner.

### Farmer Flow

1. Open Exchange.
2. Select Sell Livestock.
3. Select existing livestock.
4. Enter the available quantity.
5. Enter expected price or choose negotiable.
6. Provide relevant optional information.
7. Confirm visibility to approved market partners.
8. Publish availability.

### Partner Flow

1. Sign in to the approved market partner workspace.
2. Open Available Livestock.
3. Filter by species, quantity or general location.
4. Open a relevant availability listing.
5. Select Contact Farmer.
6. Start a conversation linked to the listing.

### Negotiation Flow

1. Farmer receives the message.
2. Both parties communicate.
3. Participants coordinate the transaction independently.
4. Farmer updates the listing status where appropriate.

### Completion

The farmer and approved institution are connected through the platform.

### Constraints

Publishing availability does not constitute a sale.

The farmer's livestock population remains unchanged.

Private farm information remains inaccessible to the market partner.

## 18. UJ-16: Completed Livestock Sale

### Primary Flow

1. Open the relevant animal, group or market listing.
2. Select Record Sale or Complete Sale.
3. Select the animals or quantity actually sold.
4. Enter sale date.
5. Enter the financial details that are known.
6. Review inventory and financial consequences.
7. Confirm completion.
8. Save the sale atomically.
9. Update animal status or group population.
10. Update relevant availability listings.
11. Create associated financial records.
12. Resolve or update device associations where relevant.

### Example

A farmer owns 35 cattle and lists 20 for sale.

The market partner arranges a purchase of 10 cattle.

After the farmer confirms the transaction:

- Remaining farm inventory: 25 cattle.
- Remaining sale availability: up to 10 cattle.
- Sales and financial records reflect the actual transaction.

### Failure Paths

- Quantity exceeds eligible animals: reject.
- Animal already sold: reject.
- Conflicting concurrent update: refresh availability and request confirmation.
- Transaction fails: do not partially update inventory or finances.

## 19. UJ-17: Tracking Device Registration

### Actor

Livestock farmer.

### Primary Flow

1. Open Tracking.
2. Select Connect Device.
3. Scan the device QR code or enter an activation code.
4. Validate device eligibility and ownership claim.
5. Display actual supported capabilities.
6. Select an existing animal or relevant monitored location.
7. Confirm association.
8. Wait for a valid supported device event.
9. Display current device status.

### Alternative Flow

If the animal is only registered within a group:

1. Select the existing group.
2. Create an individual animal identity.
3. Confirm that the animal is already counted.
4. Continue the device association.

### Failure Paths

- Invalid activation code: reject.
- Device already claimed by another owner: require authorized resolution.
- Unsupported device type: explain the limitation.
- Device has not reported: display Awaiting First Update.
- Network unavailable: do not claim a successful connection without backend confirmation.

### Completion

A valid authorized device association exists.

Actual monitoring becomes available when supported telemetry or movement events are received.

## 20. UJ-18: Livestock Monitoring and Security Events

### Farmer Monitoring Flow

1. Open Tracking.
2. View connected devices.
3. View current supported monitoring information.
4. Select an animal or device.
5. Review latest event and update time.
6. Review relevant device health indicators.
7. View movement history or last known location where supported.

### Hardware Event Flow

1. Device or authorized gateway submits an event.
2. Backend authenticates the source.
3. Backend validates the event.
4. Backend associates the event with the correct device and resource.
5. Backend persists the event.
6. Supported rules evaluate whether an alert is necessary.
7. Appropriate notifications are created.
8. Farmer opens the relevant security event.

### Constraints

- GPS coordinates are displayed only when actually supplied.
- Gate events are displayed as gate events.
- Device disconnection produces an unknown or stale monitoring state.
- Boundary events do not independently establish theft.
- Simulated events must be clearly labeled.

## 21. UJ-19: Missing Livestock Reporting

### Primary Flow

1. Open Tracking or the affected animal profile.
2. Select Report Missing Animal.
3. Select animal or affected group.
4. Enter the number affected.
5. Enter approximate last known information.
6. Add optional notes.
7. Confirm the report.
8. Create a security incident.
9. Restrict relevant market availability.
10. Notify authorized personnel according to configured procedures.
11. Display incident status to the farmer.

### Follow-up

The farmer or authorized personnel may record:

- New information.
- Last known location updates.
- Animal recovered.
- Confirmed loss.
- Report withdrawn or corrected through an approved process.

### Constraints

Missing is not equivalent to deceased, sold or permanently lost.

The application should advise safe reporting and authorized assistance rather than personal confrontation.

## 22. UJ-20: Farmer Extension Support Request

### Primary Flow

1. Open Support.
2. Select Request Assistance or Contact Officer.
3. Select a relevant request category.
4. Describe the problem.
5. Attach relevant farm information where appropriate.
6. Submit the request.
7. Receive a request reference.

### Officer Flow

1. Receive the assigned request.
2. Review relevant information.
3. Respond to the farmer.
4. Record progress.
5. Schedule a visit or refer the case if necessary.
6. Resolve the request when appropriate.

### Completion

The farmer receives assistance and can review request status and history.

## 23. UJ-21: Extension-Assisted Farmer Management

### Actor

Authorized extension worker.

### Primary Flow

1. Open Assigned Farmers.
2. Search for the relevant farmer.
3. Open the authorized profile.
4. Select an approved assistance action.
5. Confirm the affected farm.
6. Enter the required information.
7. Save through the normal backend service.
8. Record the officer as the responsible assisting actor.
9. Make the resulting record available to the farmer.

### Constraints

The officer must not access unassigned farmers without authorization.

The officer must not bypass normal business rules.

Assisted activity must not be represented as farmer-entered activity.

## 24. UJ-22: Institutional Announcements

### Primary Flow

1. Authorized officer opens Communications.
2. Creates an announcement.
3. Selects relevant audience and location.
4. Reviews content and targeting.
5. Publishes the announcement.
6. Relevant users receive in-app notifications.
7. Users open the announcement.
8. Required acknowledgments are recorded.

### Constraints

Announcements must identify the publishing institution and publication time.

External delivery status may be shown only where supported by actual provider information.

## 25. UJ-23: Contextual Communication

### Primary Flow

1. User opens a relevant activity.
2. Selects Contact or Message.
3. Backend validates participant eligibility.
4. Creates or opens an appropriate conversation.
5. User sends a message.
6. Message is persisted.
7. Recipient receives an appropriate in-app notification.
8. Recipient opens the conversation.
9. Both participants retain access to the associated activity.

### Supported Contexts

- Feed listing.
- Manure listing.
- Exchange request.
- Livestock sale availability.
- Extension case.
- Health referral.
- Authorized institutional inquiry.

### Constraints

Private conversations must not be accessible to unrelated users.

Repeated contact actions should reuse the appropriate existing conversation rather than generate unnecessary duplicates.

## 26. UJ-24: Market Partner Onboarding

### Actor

Authorized L-PRES administrator.

### Primary Flow

1. Open Market Partners.
2. Create or approve an organization.
3. Enter organization identity and authorized representative details.
4. Assign approved access.
5. Invite the representative.
6. Representative completes secure account setup.
7. Representative enters the Market Partner workspace.
8. Representative can discover available livestock and contact farmers.

### Completion

The organization has authorized, restricted partner access.

### Constraints

The partner must not receive unrestricted farmer management or institutional administration privileges.

## 27. UJ-25: L-PRES Staff and Permission Management

### Primary Flow

1. Authorized administrator opens Staff Management.
2. Creates or invites a staff member.
3. Assigns approved permissions.
4. Assigns geographic jurisdiction where applicable.
5. Confirms the assignment.
6. Staff member completes secure account setup.
7. Staff member receives the appropriate administrative navigation.
8. Permission assignment is recorded in the audit history.

### Failure Paths

- Attempted unauthorized privilege assignment: reject.
- Invalid jurisdiction: reject.
- Duplicate account conflict: resolve without creating unnecessary identities.
- Suspended account: deny protected access.

## 28. UJ-26: Institutional Monitoring and Reporting

### Actor

Authorized L-PRES officer or supervisor.

### Primary Flow

1. Open the administrative overview.
2. Select an authorized geographic scope.
3. View actual aggregated indicators.
4. Open a relevant operational module.
5. Filter records by appropriate criteria.
6. Review permitted details.
7. Generate an approved report where required.
8. Export permitted information if authorized.

### Constraints

Do not expose data outside the officer's jurisdiction.

Do not present demonstration data as real institutional statistics.

Sensitive exports must be appropriately restricted and auditable.

## 29. UJ-27: Future Voice-Assisted Record Creation

### Status

Deferred.

### Proposed Flow

1. Farmer selects Record by Voice.
2. Records a voice note.
3. Audio is securely processed.
4. Speech is transcribed.
5. Relevant structured fields are extracted.
6. Missing information is identified.
7. Farmer reviews the proposed record.
8. Farmer corrects or confirms the information.
9. The standard record creation service validates and saves the activity.
10. Relevant business updates occur.

### Example

Farmer says:

"I bought five bags of feed today for sixty thousand naira."

The system identifies:

- Activity: Feed purchase.
- Quantity: Five bags.
- Amount: NGN 60,000.
- Date: Current local date.

If the feed type or bag weight is required and missing, the system requests clarification.

### Constraints

Do not invent missing information.

Do not save extracted records automatically without farmer confirmation.

Do not create a separate financial or inventory system for voice-generated records.

## 30. Shared Failure and Recovery Requirements

All relevant journeys must support:

- Clear validation errors.
- Unauthorized access handling.
- Loading and submission states.
- Network failure handling.
- Duplicate submission prevention.
- Recovery from interrupted actions.
- Accurate success confirmation.
- Preservation of applicable drafts.
- Consistent navigation.

The application must not display a successful operation before the authoritative backend confirms it.

## 31. Journey Acceptance

A journey is complete only when:

1. Its primary actor can perform the intended action.
2. Required permissions are enforced.
3. Relevant information is persisted.
4. Associated business updates are correct.
5. Other authorized participants can access the resulting information.
6. Important failure conditions are handled.
7. The interface remains understandable on mobile devices.
8. Appropriate tests verify the workflow.