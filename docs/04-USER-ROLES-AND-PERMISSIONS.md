
# L-PRES ILMS — User Roles and Permissions

## 1. Purpose

This document defines user categories, workspace access, resource ownership, institutional permissions and authorization boundaries.

ILMS must use one shared authentication system with server-side role-based and resource-based authorization.

Frontend visibility is a usability feature, not a security boundary.

## 2. Core User Categories

| User Category | Workspace |
|---|---|
| Livestock Farmer | Farmer Workspace |
| Crop Farmer | Agricultural Exchange Workspace |
| Market Partner Representative | Market Partner Workspace |
| Extension Worker | Extension Worker Workspace |
| L-PRES Staff | Administrative Workspace |

Veterinary professionals are supporting participants rather than users of a dedicated veterinary management product.

Authorized L-PRES animal health personnel receive appropriate administrative permissions.

External veterinary professionals may participate through approved referral and communication arrangements.

## 3. Authorization Model

Authorization MUST evaluate:

1. Whether the user is authenticated.
2. Whether the account is active.
3. Whether the user has the required role or capability.
4. Whether the user owns the resource or has authorized access.
5. Whether institutional jurisdiction permits the operation.
6. Whether the current resource state permits the operation.

Default behavior MUST be denial.

A user must not obtain access merely by knowing a record identifier or navigating directly to a protected route.

## 4. Account Capabilities

The implementation SHOULD distinguish primary user category from granted capabilities.

A livestock farmer may also participate in crop-related exchange activities.

A crop-only participant may activate livestock management through approved onboarding.

Institutional roles and permissions must be assigned only through authorized administrative operations.

Public registration must never grant privileged institutional access.

## 5. Livestock Farmer

### Allowed

- Manage their own profile.
- Manage their own farm.
- Select livestock species.
- Register animals and groups.
- Maintain their own farm records.
- Manage their own feed inventory.
- View their own financial records.
- Generate their own farm reports.
- Report animal illness.
- View relevant authorized disease advisories.
- Request extension assistance.
- Access approved veterinary support.
- Register and manage authorized tracking devices.
- View their own supported livestock location information.
- Report missing livestock.
- Create feed and manure listings.
- Discover relevant agricultural resources.
- Submit and respond to exchange requests.
- Mark their livestock available for sale.
- Communicate with approved market partners.
- Confirm eligible completed transactions.
- View their own notifications and conversations.

### Restricted

- Accessing another farmer's private records.
- Accessing another farmer's precise animal locations.
- Viewing private institutional information.
- Approving official disease advisories.
- Assigning institutional staff roles.
- Verifying their own records as institutionally verified.
- Approving market organizations.
- Changing protected audit records.
- Assigning devices belonging to another farmer without authorization.

## 6. Crop Farmer

Crop farmers are exchange participants only.

### Allowed

- Manage their own profile.
- Create and manage suitable agricultural by-product listings.
- Discover suitable manure listings.
- Submit manure requests.
- Respond to feed requests.
- Manage their own exchange requests.
- Communicate with relevant participants.
- Record exchange outcomes.
- View their relevant notifications.

### Restricted

- Livestock management without completing livestock onboarding.
- Animal registration under a crop-only account.
- Livestock financial analytics.
- Livestock health records.
- Tracking and device management.
- Private livestock records.
- Institutional administration.
- Extension worker operations.
- Market partner operations.

The system must not expose unnecessary crop management features.

## 7. Market Partner Representative

Market partners are approved organizations that facilitate livestock market access.

### Allowed

- View their own organization and account information.
- View livestock explicitly marked available to approved partners.
- Search and filter available livestock.
- View permitted livestock availability information.
- View limited relevant farmer profile information.
- Initiate contextual conversations with participating farmers.
- View their own authorized conversations.
- Record permitted market linkage updates.
- View relevant notifications.

### Restricted

- Viewing livestock that has not been made available.
- Viewing another organization's private conversations.
- Viewing farmer financial records.
- Viewing private animal health records.
- Viewing feed consumption histories.
- Viewing precise animal locations.
- Editing livestock inventory.
- Confirming sales on behalf of farmers without explicit authorization.
- Accessing unrelated farmer support requests.
- Accessing internal L-PRES operations.
- Approving other market organizations.

### Partner Organization Isolation

Each representative belongs to an approved market organization.

Representatives may only access organization-level resources for which they have been authorized.

Suspended organizations or representatives must lose protected partner access.

PLACOM is a proposed partner, not a special hardcoded role.

## 8. Extension Worker

### Allowed

Within assigned farmers or approved jurisdiction:

- View relevant farmer profiles.
- Assist with farmer onboarding.
- Assist with livestock registration.
- Assist with approved record creation.
- View permitted farm records.
- Receive assigned support cases.
- Communicate with assigned farmers.
- Schedule and record field visits.
- Submit field observations.
- Update support case status.
- Escalate animal health concerns.
- Refer cases to authorized professionals.
- Share approved extension resources.
- View relevant notifications.

### Restricted

- Unrestricted access to all farmers.
- Viewing unrelated private financial records.
- Viewing unrelated precise livestock locations.
- Assigning themselves to unauthorized jurisdictions.
- Publishing official disease advisories without the required permission.
- Confirming veterinary diagnoses without appropriate professional authority.
- Approving market organizations.
- Assigning administrative roles.
- Performing undisclosed actions on behalf of farmers.

### Assisted Actions

Actions performed on behalf of farmers must record:

- The affected farmer.
- The responsible extension worker.
- The action performed.
- The date and time.
- Applicable authorization or consent reference.

An extension worker must not log in by using the farmer's password.

## 9. L-PRES Administrative Workspace

L-PRES staff share one administrative application.

Permissions determine which administrative modules and operations are available.

The following profiles are proposed operational permission groups. They are not claims about the official L-PRES organizational structure.

### 9.1 System Administrator

Responsible for approved system configuration and institutional access management.

Potential permissions:

- Staff account management.
- Role assignment.
- Permission management.
- Jurisdiction configuration.
- Partner organization approval.
- Account activation and suspension.
- Approved system settings.
- Administrative audit review.

Administrative authority does not automatically grant unrestricted access to every sensitive farmer record.

### 9.2 Institutional Supervisor

Responsible for approved operational oversight.

Potential permissions:

- Aggregated institutional reporting.
- Farmer oversight.
- Extension performance review.
- Operational case monitoring.
- Authorized report exports.
- Review of relevant institutional activities.

### 9.3 Value Chain Officer

Responsible for market and agricultural exchange oversight.

Potential permissions:

- Review agricultural exchange activity.
- Moderate relevant listings.
- Review market linkage activity.
- Manage approved partner relationships.
- Review value chain reports.
- Communicate with relevant participants.

### 9.4 Animal Health Officer

Responsible for animal health operations within approved professional authority.

Potential permissions:

- Review illness reports.
- Assess reported health risks.
- Manage veterinary referrals.
- Record professional assessments.
- Prepare advisories.
- Publish advisories when authorized.
- Review health follow-up.
- Review relevant disease surveillance information.

Advisory drafting and publication should be separate permissions.

### 9.5 Extension Coordinator

Responsible for extension worker assignments and operational coordination.

Potential permissions:

- Manage extension assignments.
- Review assigned farmers.
- Review support requests.
- Reassign cases.
- Review field reports.
- Monitor response and resolution activity.

### 9.6 Security Focal Officer

Responsible for authorized livestock security incident coordination.

Potential permissions:

- Review reported missing livestock incidents.
- Review relevant device events.
- Access precise locations when necessary and authorized.
- Coordinate incident follow-up.
- Record authorized incident updates.

These permissions must be carefully restricted because animal location data is sensitive.

## 10. Veterinary Professional Participation

ILMS must not introduce veterinary clinic management software.

### Internal Veterinary or Animal Health Personnel

Authorized professionals working within L-PRES may receive appropriate animal health permissions inside the administrative workspace.

### External Veterinary Professionals

External professionals may participate through:

- Approved contact directories.
- Institutional referral arrangements.
- Restricted case-specific communication.
- Authorized professional response mechanisms.

If external account access becomes necessary, it must be limited to explicitly assigned referrals and separately approved.

External professionals must not receive unrestricted access to livestock or farmer information.

## 11. High-Level Permission Matrix

Legend:

- OWN: Own resources only.
- ASSIGNED: Explicitly assigned or authorized jurisdiction.
- LIMITED: Restricted information required for the workflow.
- PERM: Appropriate institutional permission required.
- NO: No access.

| Capability | Livestock Farmer | Crop Farmer | Market Partner | Extension Worker | L-PRES Staff |
|---|---|---|---|---|---|
| Farm management | OWN | NO | NO | ASSIGNED | PERM |
| Livestock registration | OWN | NO | NO | ASSIGNED | PERM |
| Farm records | OWN | NO | NO | ASSIGNED | PERM |
| Financial records | OWN | NO | NO | LIMITED | PERM |
| Feed inventory | OWN | NO | NO | ASSIGNED | PERM |
| Health reporting | OWN | NO | NO | ASSIGNED | PERM |
| Professional health assessment | NO | NO | NO | NO unless qualified and separately authorized | PERM |
| Official advisory publication | NO | NO | NO | NO by default | PERM |
| Disease advisory viewing | LIMITED | NO by default | NO by default | ASSIGNED | PERM |
| Tracking devices | OWN | NO | NO | LIMITED | PERM |
| Precise animal locations | OWN | NO | NO | NO by default | PERM |
| Missing livestock reports | OWN | NO | NO | ASSIGNED | PERM |
| Feed and manure exchange | OWN | OWN | NO by default | LIMITED | PERM |
| Livestock availability creation | OWN | NO | NO | ASSIGNED if authorized | PERM |
| Available livestock discovery | OWN | NO | LIMITED | ASSIGNED | PERM |
| Market partner approval | NO | NO | NO | NO | PERM |
| Extension assignments | NO | NO | NO | NO | PERM |
| Farmer support cases | OWN | LIMITED | LIMITED | ASSIGNED | PERM |
| Messaging | PARTICIPANT | PARTICIPANT | PARTICIPANT | PARTICIPANT | PARTICIPANT or specifically authorized |
| Staff permission management | NO | NO | NO | NO | PERM |
| Institutional reports | NO | NO | NO | LIMITED | PERM |
| Audit log review | NO | NO | NO | NO by default | PERM |

## 12. Resource Ownership

Every protected resource must have an explicit ownership or authorization relationship.

Examples:

- Farm belongs to an authorized farmer or farm membership.
- Animal belongs to a farm.
- Livestock group belongs to a farm.
- Farm record belongs to the relevant farm.
- Device association belongs to an authorized owner.
- Exchange listing belongs to its creator.
- Market availability belongs to the participating livestock farmer.
- Conversation belongs to its authorized participants.
- Support request belongs to the requesting user and assigned personnel.
- Institutional record belongs to its authorized operational scope.

Authorization must be checked whenever a resource is accessed or modified.

## 13. Geographic and Institutional Jurisdiction

L-PRES staff and extension workers may operate within different geographic scopes.

Examples:

- National.
- State.
- Local Government Area.
- Assigned community.
- Explicitly assigned farmers.

Geographic scope must be enforced by the backend.

Changing a frontend location filter must not grant broader access.

## 14. Sensitive Information

The following information requires restricted access:

- Farmer contact details.
- Private farm records.
- Financial information.
- Precise farm coordinates.
- Animal tracking locations.
- Private communications.
- Health incident details.
- Device credentials.
- Administrative audit records.

Public or partner-facing interfaces should expose only information necessary to complete their intended workflow.

## 15. Account Lifecycle

Supported account states should distinguish:

- Active.
- Pending approval where applicable.
- Suspended.
- Disabled.

Institutional verification status must be separate from account activation status.

An active farmer is not automatically institutionally verified.

Account suspension must restrict protected access and invalidate relevant sessions according to security policy.

Historical records must remain available to appropriately authorized personnel.

## 16. Permission Enforcement Requirements

The backend must:

- Validate authorization for every protected endpoint.
- Prevent unauthorized direct object access.
- Prevent privilege escalation.
- Reject client-supplied privileged role changes.
- Enforce organization isolation.
- Enforce farm ownership.
- Enforce geographic jurisdiction.
- Protect sensitive exports.
- Record significant administrative changes.

The frontend must:

- Display only authorized navigation.
- Prevent confusing unavailable actions.
- Handle unauthorized responses gracefully.
- Avoid caching sensitive information across account changes.
- Clear appropriate session state on logout.

## 17. Validation Requirements

Authorization tests must cover:

- Farmer access to another farmer's records.
- Crop-only access to livestock management.
- Market partner access to unpublished livestock.
- Market partner access to precise locations.
- Extension worker access outside assignments.
- Unauthorized advisory publication.
- Unauthorized staff role changes.
- Suspended account access.
- Unauthorized conversation access.
- Unauthorized device association.
- Cross-organization partner access.

Permission requirements remain mandatory even when interfaces are hidden.

## 18. Institutional Validation

The exact L-PRES permission groups, staff responsibilities, geographic scopes and professional approval procedures require institutional confirmation.

Changes must be documented without weakening the default-deny authorization model.