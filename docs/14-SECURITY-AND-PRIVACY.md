# Security and Privacy

## 1. Purpose

This document establishes the security, privacy, data protection, and institutional access requirements for the L-PRES Integrated Livestock Management System (ILMS).

The system will handle sensitive information relating to farmers, livestock, agricultural activities, financial records, animal health, institutional operations, communication, and GPS-enabled livestock tracking.

Security and privacy must therefore be treated as fundamental engineering requirements.

All implementation decisions must comply with this document and the other approved project documentation.

The implementing agent must inspect the existing security implementation, identify weaknesses, and establish appropriate protections before introducing dependent functionality.

---

## 2. Security Objectives

The system must protect:

- Confidentiality of sensitive information.
- Integrity of operational records.
- Availability of essential services.
- Authenticity of user and device identities.
- Accountability for sensitive operations.
- Privacy of farmers and institutional participants.
- Reliability of livestock tracking information.
- Institutional ownership and control of authorized data.

Security controls must protect against both external threats and unauthorized internal access.

A trusted institutional account must not automatically receive unrestricted access to the entire system.

---

## 3. Security Principles

The following principles are mandatory:

1. Security by design.
2. Privacy by design.
3. Least privilege.
4. Deny access by default.
5. Defense in depth.
6. Server-side enforcement.
7. Data minimization.
8. Secure configuration by default.
9. Explicit authorization.
10. Accountability and auditability.
11. Controlled data retention.
12. Responsible disclosure of security limitations.

The system must not rely on a single security control to protect critical information.

Security decisions must be proportional to the sensitivity of the information and the potential consequences of unauthorized access.

---

## 4. Threat Model

The implementing agent must consider threats relevant to the actual operating environment.

These include:

- Unauthorized account access.
- Account takeover.
- Credential theft.
- Password guessing.
- Session hijacking.
- Unauthorized privilege escalation.
- Cross-account data access.
- Unauthorized institutional access.
- API abuse.
- Malicious file uploads.
- Injection attacks.
- Cross-site scripting.
- Cross-site request forgery.
- Sensitive information disclosure.
- Unauthorized livestock tracking.
- Fraudulent device registration.
- Forged GPS telemetry.
- Replayed hardware events.
- Unauthorized device reassignment.
- Manipulation of livestock inventory.
- Manipulation of financial records.
- False disease reporting.
- Unauthorized disease alert publication.
- Messaging abuse.
- Data loss.
- Infrastructure misconfiguration.
- Exposure of application secrets.
- Vulnerable software dependencies.
- Unauthorized external data sharing.

The threat model must be reviewed whenever consequential architectural changes are introduced.

Detailed threat analysis must reflect actual implementation rather than hypothetical infrastructure that the project does not use.

---

## 5. Data Classification

Application information must be classified according to its sensitivity.

### 5.1 Public Information

Information explicitly approved for public access.

Examples:

- Public platform information.
- Approved public educational materials.
- Public institutional contact information.
- Approved public announcements.

Public information must not contain unnecessary personal or operational details.

### 5.2 Restricted Operational Information

Information accessible only to authorized participants.

Examples:

- Livestock availability.
- Agricultural resource listings.
- Exchange requests.
- Market engagement records.
- Extension assignments.
- Operational activity summaries.

Visibility must depend on user roles, ownership, institutional assignments, and applicable sharing preferences.

### 5.3 Confidential Information

Information requiring stronger access restrictions.

Examples:

- Farmer personal information.
- Private contact information.
- Farm records.
- Financial records.
- Individual livestock records.
- Health reports.
- Private messages.
- Institutional case records.
- Supporting attachments.
- Farm locations.

Confidential information must not be publicly accessible.

### 5.4 Highly Sensitive Information

Information whose unauthorized disclosure could create significant security, privacy, financial, or physical risks.

Examples:

- Password credentials.
- Authentication tokens.
- Device credentials.
- Infrastructure secrets.
- Exact GPS locations.
- Detailed livestock movement histories.
- Sensitive livestock theft incidents.
- Privileged institutional information.
- Sensitive personal identification information.

Access must be strictly controlled, justified, and appropriately monitored.

---

## 6. Identity and Account Management

Every user must have an identifiable and appropriately authorized account.

Account management must support:

- Secure registration.
- Secure authentication.
- Account activation.
- Account deactivation.
- Account suspension.
- Session management.
- Appropriate account recovery.
- Controlled role assignment.
- Profile management.

The system must distinguish between publicly accessible registration and restricted institutional account creation.

Public users must not be able to assign themselves privileged institutional roles.

Account identities must remain distinguishable even when users perform more than one authorized operational responsibility.

Shared institutional accounts should be avoided because they reduce accountability.

---

## 7. Authentication

Authentication must be implemented through established, secure mechanisms.

The agent must inspect the existing authentication implementation before deciding whether to retain, improve, or replace specific components.

Authentication must provide:

- Secure credential verification.
- Appropriate session expiration.
- Protection against repeated failed login attempts.
- Secure logout.
- Protection against session theft.
- Appropriate account recovery.
- Server-side identity verification.
- Controlled session revocation.

Do not introduce custom authentication protocols or custom cryptographic algorithms.

Authentication failures must not disclose unnecessary account information.

Public authentication responses should avoid revealing whether a particular account exists.

---

## 8. Password Security

Where password-based authentication is used, passwords must be protected using established password-hashing algorithms.

Appropriate options include:

- Argon2id.
- bcrypt.
- Other established password-hashing mechanisms with suitable security parameters.

Passwords must never be:

- Stored in plaintext.
- Stored using reversible encryption as a substitute for hashing.
- Written to application logs.
- Returned through API responses.
- Included in analytics events.
- Exposed to administrative users.
- Shared through insecure communication channels.

Password requirements must balance security and accessibility.

The system should:

- Support sufficiently long passwords.
- Permit password managers.
- Avoid unnecessary password composition restrictions.
- Reject commonly compromised passwords where practical.
- Apply appropriate protections against automated guessing.

Password recovery must use secure, time-limited, single-use mechanisms.

Privileged institutional accounts should support stronger authentication controls, including multi-factor authentication where feasible.

Production use of privileged accounts must be subject to an appropriate multi-factor authentication policy.

---

## 9. Session and Token Security

Authentication sessions must be securely managed.

Session mechanisms must support:

- Appropriate expiration.
- Secure issuance.
- Session revocation.
- Logout.
- Account suspension enforcement.
- Protection against unauthorized reuse.
- Appropriate refresh mechanisms where applicable.

If cookie-based authentication is used, configure appropriate:

- HttpOnly attributes.
- Secure attributes in HTTPS environments.
- SameSite policies.
- Cookie domain restrictions.
- Cookie expiration.
- CSRF protection.

If token-based authentication is used:

- Tokens must be cryptographically protected.
- Token signatures must be validated.
- Expiration must be enforced.
- Applicable issuer and audience restrictions must be validated.
- Token privileges must not exceed the user's current authorization.
- Refresh mechanisms must be protected against unauthorized reuse.

Long-lived sensitive authentication credentials must not be stored in browser local storage.

Token storage and session architecture must be selected deliberately and documented.

Deactivated or suspended accounts must lose access within an appropriately controlled period.

---

## 10. Authorization

Authorization must be enforced by the backend for every protected operation.

The system must combine:

- Role-based access control.
- Resource-level access control.
- Ownership verification.
- Institutional assignment verification.
- Operation-specific permissions.
- Appropriate data-sharing restrictions.

Authentication establishes who the user is.

Authorization determines what the user is permitted to do.

A successfully authenticated user must not automatically receive access to unrelated application resources.

Frontend route protection is not a substitute for backend authorization.

Hidden buttons, disabled controls, and restricted navigation do not constitute security boundaries.

---

## 11. Role-Based Access Control

The system must support the user roles established in the approved product documentation.

These include:

- Livestock farmers.
- Crop farmers.
- Approved institutional market partners.
- Extension workers.
- L-PRES officers.
- Authorized system administrators.

Permissions must reflect actual operational responsibilities.

Institutional accounts must support appropriate permission groups rather than one unrestricted administrative role.

Potential institutional responsibilities include:

- Institutional supervision.
- Value chain coordination.
- Animal health oversight.
- Extension coordination.
- Livestock security oversight.
- System administration.

The final permission structure must follow approved user roles and operational requirements.

The agent must not invent additional privileged roles without a documented justification.

---

## 12. Resource-Level Access Control

Role membership alone is insufficient to authorize access to a resource.

Every protected resource must be associated with appropriate ownership, assignment, participation, or institutional authorization.

For example:

- A livestock farmer may manage their own livestock records.
- A crop farmer may manage their own agricultural resource listings.
- An extension worker may access relevant assigned farmer information.
- A market partner may access eligible livestock made available to authorized partners.
- An animal health officer may access cases within their authorized responsibilities.
- A livestock security officer may access relevant authorized security incidents.
- An institutional supervisor may access appropriate operational summaries.

The system must not grant access merely because a user knows or guesses a resource identifier.

Every protected API operation must verify the relationship between the requesting identity and the requested resource.

These requirements apply to both individual resource endpoints and collection endpoints.

---

## 13. Institutional Account Governance

Institutional accounts must be created, activated, and assigned privileges through controlled processes.

The system must prevent:

- Unauthorized institutional registration.
- Self-assignment of privileged roles.
- Unauthorized permission changes.
- Unapproved access to sensitive information.
- Privilege inheritance without justification.
- Continued access after account suspension.
- Unauthorized creation of additional administrators.

Institutional privilege changes must be recorded in the audit system.

The initial administrative account must be provisioned securely.

Default administrative credentials must not be committed to the repository or reused across environments.

Administrative permissions must be granted according to institutional responsibilities.

System administration access must not automatically imply unrestricted access to private farmer information.

Where exceptional access is necessary, it must be appropriately authorized and auditable.

---

## 14. Farmer Data Ownership and Privacy

Farmers must retain appropriate control over their personal and operational information, subject to authorized institutional processing arrangements.

The platform must clearly distinguish between:

- Private farmer records.
- Information shared with assigned extension workers.
- Information shared with authorized institutional officers.
- Information shared with approved market partners.
- Information intentionally published as exchange listings.
- Aggregated institutional reporting information.

Farmer participation in one platform feature must not automatically expose unrelated information.

For example:

Publishing livestock availability must not automatically expose:

- Complete farm financial records.
- Detailed livestock health history.
- Exact GPS coordinates.
- Private conversations.
- Unrelated livestock records.

Data-sharing controls must be consistent with the relevant operational purpose.

Legal ownership, data controller responsibilities, and processing authority must be established through appropriate institutional arrangements before production adoption.

---

## 15. Personal Data Protection

The system must collect only personal information necessary to provide the approved functionality.

Potential personal information includes:

- Names.
- Telephone numbers.
- Email addresses.
- Farm information.
- Relevant location information.
- Account identifiers.
- Institutional affiliations.

Do not collect sensitive personal identification information without a demonstrated operational requirement and appropriate authorization.

The application must not introduce biometric identification, national identity verification, or unrelated personal profiling simply because such capabilities are technically available.

Personal information must be:

- Collected for defined purposes.
- Protected against unauthorized access.
- Used only for appropriate operational purposes.
- Retained only as necessary.
- Correctable through appropriate mechanisms.
- Shared only with authorized parties.

Personal information must not be sold or repurposed for unrelated commercial activities.

---

## 16. GPS Location Privacy

GPS-enabled livestock tracking is a mandatory first-version capability.

Exact livestock locations and detailed movement histories must be treated as highly sensitive information.

Unauthorized disclosure could expose farmers and livestock to theft, surveillance, harassment, or other security risks.

Exact GPS information must only be accessible to:

- The authorized livestock owner.
- Explicitly authorized account representatives.
- Authorized institutional personnel with a legitimate operational requirement.

Institutional access to GPS information must be appropriately scoped.

The system must not provide every L-PRES officer with unrestricted access to every tracked animal.

Market partners and agricultural exchange participants must not receive exact livestock GPS locations merely because they are communicating with a farmer.

Public resource listings must not automatically expose exact farm or livestock coordinates.

Use an appropriate general location, such as a community or Local Government Area, when exact coordinates are unnecessary.

---

## 17. Location Access Controls

GPS location protection must be enforced at the backend and data-query levels.

The system must protect:

- Latest reported coordinates.
- Historical coordinates.
- Movement paths.
- Device association information.
- Tracking timestamps.
- Farm geofences.
- Missing livestock locations.
- Security incident locations.

Do not return restricted GPS information through generic livestock APIs when the requesting user does not require it.

Sensitive location data must not be inadvertently included in:

- Public listing responses.
- General dashboard statistics.
- Unrestricted exports.
- Public map views.
- Notification previews.
- Debug information.
- Application analytics.
- Error messages.
- Publicly accessible media.

Sensitive location information must not be placed in URLs or query parameters where it can unnecessarily enter browser history, access logs, or third-party monitoring services.

Third-party mapping services must be evaluated for the privacy implications of sending sensitive coordinates.

---

## 18. GPS Information Integrity

The system must distinguish actual device-reported locations from assumptions and simulations.

Location information must include appropriate timestamp and device association information.

The tracking interface must distinguish between:

- Current reported location.
- Last known location.
- Stale location information.
- Unavailable location.
- Simulated location information.

A previously reported coordinate must not be represented as a confirmed live location.

Location accuracy must reflect supported hardware capabilities.

The system must not claim to guarantee:

- Continuous tracking.
- Prevention of livestock theft.
- Recovery of stolen livestock.
- Precise location under every operating condition.

GPS information must support informed security decisions without overstating hardware reliability.

---

## 19. Hardware Device Identity

Every supported hardware device must have a unique system identity.

The backend must distinguish between:

- Device identity.
- Device authentication credentials.
- Device ownership.
- Device registration.
- Device association with livestock.
- Device activation status.

A device identifier must not automatically function as an authentication secret.

Knowing a serial number, QR code, or public device identifier must not permit unauthorized telemetry submission.

Device credentials must be protected throughout provisioning, communication, storage, and maintenance.

Avoid using one shared credential across all deployed devices.

Individual device compromise should not automatically compromise every other device.

---

## 20. Secure Device Registration and Pairing

Device registration and pairing must require appropriate authorization.

The system must prevent:

- Pairing devices to another farmer's livestock.
- Unauthorized device ownership changes.
- Unauthorized device reassignment.
- Pairing inactive or revoked devices.
- Duplicate active associations where unsupported.
- Reuse of expired or invalid pairing credentials.
- Unauthorized access to previously associated livestock.

Where pairing codes are used, they must be appropriately protected.

Pairing credentials should be:

- Difficult to guess.
- Time-limited where appropriate.
- Single-use where appropriate.
- Rate-limited.
- Revocable.

A successful pairing operation must establish the correct relationship between the device, livestock identity, and authorized owner.

Historical device associations must be retained where operationally necessary.

---

## 21. Device Authentication

The backend must authenticate hardware devices before accepting operational telemetry.

The authentication mechanism must be selected according to actual hardware capabilities.

Potential approaches include:

- Unique device credentials.
- Cryptographically signed requests.
- Appropriate keyed authentication.
- Device certificates where supported.
- Other established device authentication mechanisms.

Do not create custom cryptographic protocols.

The selected implementation must consider:

- Hardware processing limitations.
- Connectivity limitations.
- Credential provisioning.
- Credential protection.
- Credential rotation.
- Credential revocation.
- Communication security.
- Replay protection.

Device authentication must remain separate from ordinary farmer account authentication.

A compromised farmer session must not automatically permit arbitrary device telemetry injection.

---

## 22. Hardware Credential Lifecycle

Device credentials must have a defined lifecycle.

The lifecycle must address:

- Initial provisioning.
- Secure registration.
- Activation.
- Credential storage.
- Credential rotation where supported.
- Device suspension.
- Credential revocation.
- Device reassignment.
- Device replacement.
- Device retirement.

Lost, stolen, compromised, or retired devices must be capable of being deactivated.

The backend must reject telemetry from revoked or unauthorized devices.

Device credentials must not appear in:

- Public source code.
- Frontend application bundles.
- Public documentation.
- Application logs.
- Public demonstration materials.

Hardware limitations affecting credential protection must be documented honestly.

---

## 23. Telemetry Ingestion Security

All incoming hardware telemetry must be treated as untrusted input.

The ingestion layer must validate:

- Device identity.
- Device authentication.
- Device activation status.
- Payload structure.
- Supported event types.
- GPS coordinate ranges.
- Timestamp validity.
- Payload size.
- Relevant device association.
- Applicable event identifiers.

The system must handle:

- Malformed payloads.
- Duplicate events.
- Replayed events.
- Delayed events.
- Out-of-order events.
- Unauthorized device submissions.
- Excessive submission rates.
- Unsupported event types.

A successfully authenticated device must still submit valid data.

Device authentication alone does not establish that every reported location is accurate or trustworthy.

Where practical, detect inconsistent or suspicious telemetry patterns without automatically classifying them as confirmed theft.

Historical telemetry must remain associated with the livestock identity applicable at the time of the event.

---

## 24. Hardware Communication Security

Hardware communication must use secure transport where supported.

The hardware team and software team must establish appropriate communication protections.

These may include:

- TLS-protected HTTP communication.
- Secure MQTT communication.
- Authenticated message transport.
- Certificate validation.
- Appropriate message authentication.

Do not disable transport certificate validation merely to simplify development.

The production device communication mechanism must not rely on unrestricted unauthenticated telemetry endpoints.

Any hardware transport limitations must be documented and assessed before operational deployment.

Physical hardware verification must include relevant security and failure scenarios.

---

## 25. Livestock Security Incident Privacy

Missing livestock reports and suspected rustling incidents must receive appropriate access protection.

Incident information may contain:

- Farmer identities.
- Livestock identities.
- Exact locations.
- Movement history.
- Incident descriptions.
- Supporting evidence.
- Relevant contact information.

Access must be restricted to authorized owners and appropriate institutional personnel.

The platform must not automatically publish security incidents or exact livestock locations to the general public.

External security agencies must not receive unrestricted system access without appropriate institutional authorization and data-sharing arrangements.

The system must distinguish:

- Unusual movement.
- Potential security events.
- Reported missing livestock.
- Suspected theft.
- Confirmed incidents where appropriately established.

Automated alerts must not be treated as conclusive evidence of criminal activity.

---

## 26. Animal Health Information Security

Livestock health reports may contain sensitive operational, financial, geographic, and personal information.

Access must be restricted according to ownership and institutional responsibilities.

The system must protect:

- Farmer-submitted health reports.
- Supporting photographs.
- Farm locations.
- Veterinary assessments.
- Institutional case notes.
- Treatment-related records.
- Disease surveillance information.

Unauthorized users must not be able to modify health reports, verification results, or institutional assessments.

Professional verification must only be performed by appropriately qualified and authorized personnel.

The system must distinguish farmer-reported observations from professionally verified findings.

Animal health information must not be automatically shared with market partners unless the relevant information is appropriately authorized and necessary for the defined market workflow.

---

## 27. Disease Alert Publication Controls

Disease alerts must be managed through controlled institutional workflows.

Only appropriately authorized personnel may publish official disease alerts.

The system must prevent:

- Unauthorized alert publication.
- Unauthorized modification of published information.
- False representation of unverified reports.
- Accidental distribution to unrelated audiences.
- Exposure of confidential farmer information.
- Publication of unnecessary exact farm coordinates.

The system must maintain appropriate records of:

- Alert creation.
- Review.
- Approval where required.
- Publication.
- Target audience.
- Subsequent corrections.
- Withdrawal or expiration.

An automated risk flag must not automatically become a confirmed outbreak announcement.

Corrections to official disease information must be communicated through appropriate channels.

---

## 28. Farm Record Integrity

Farm records must be protected against unauthorized creation, modification, and deletion.

The backend must enforce:

- Record ownership.
- Valid livestock associations.
- Valid quantities.
- Valid measurement units.
- Appropriate timestamps.
- Valid record types.
- Valid status transitions.
- Appropriate correction permissions.

Operational records must not be manipulated through direct frontend state changes.

Changes affecting livestock inventory must be applied through authoritative backend operations.

The system must prevent:

- Negative inventory where invalid.
- Duplicate population increases.
- Unauthorized ownership changes.
- Invalid livestock transfers.
- Inconsistent group and individual counts.
- Duplicate operational submissions.
- Unauthorized historical record modification.

Corrections affecting consequential records must preserve appropriate historical and audit information.

---

## 29. Financial Record Protection

Farmer financial records must be treated as confidential information.

Access must be limited to:

- The authorized farmer.
- Explicitly authorized representatives.
- Institutional personnel with a legitimate and appropriately approved requirement.

Financial records must not be exposed to market partners simply because they are negotiating livestock purchases.

The backend must enforce:

- Valid monetary values.
- Appropriate currency handling.
- Fixed-precision monetary representation.
- Valid transaction relationships.
- Correct received and outstanding amounts.
- Appropriate transaction correction rules.
- Prevention of unauthorized financial modifications.

Financial operations affecting livestock inventory must maintain transactional consistency.

The platform must not store payment card credentials or introduce payment processing within the initial version.

The system provides operational financial record keeping, not banking, escrow, or formal audited accounting services.

---

## 30. Agricultural Exchange Privacy

Agricultural by-product and manure exchange functionality must provide controlled participant visibility.

Participants must be able to share the information necessary for legitimate exchange activities without exposing unrelated private records.

Listing information may include:

- Resource type.
- Quantity.
- Availability.
- General location.
- Relevant descriptions.
- Asking price where applicable.
- Approved contact or communication options.

The system must not automatically disclose:

- Private farm records.
- Exact residential addresses.
- Exact GPS coordinates.
- Financial history.
- Private institutional information.

Participants must only modify listings and requests they are authorized to manage.

Exchange functionality must not provide unrestricted access to all registered farmer information.

The system should support appropriate reporting and moderation mechanisms for abusive, fraudulent, or misleading listings.

---

## 31. Institutional Market Partner Privacy

Approved market partners, including potential PLACOM participants, must operate within controlled access boundaries.

Market partners may access information necessary for authorized livestock engagement.

This may include:

- Eligible livestock availability.
- Relevant livestock characteristics.
- General location information.
- Approved farmer communication options.
- Relevant engagement status.

Market partners must not automatically access:

- Complete farmer profiles.
- Financial histories.
- Private livestock records.
- Unrelated health reports.
- Extension case information.
- Exact GPS locations.
- Private conversations involving other participants.

Farmer-authorized market visibility must be respected.

Partner account suspension or revocation must terminate unauthorized continued access.

Live institutional data sharing must require the appropriate authorization.

---

## 32. Communication Privacy

Private messages must only be accessible to authorized conversation participants unless an exceptional access arrangement has been appropriately established.

The messaging system must enforce:

- Conversation membership.
- Authorized participant relationships.
- Message ownership where applicable.
- Access restrictions.
- Attachment protection.
- Appropriate message retention.
- Abuse reporting where supported.

Users must not gain access to a conversation by guessing its identifier.

Institutional administrators must not automatically receive unrestricted access to private messages.

Any exceptional institutional access must have:

- A legitimate operational purpose.
- Appropriate authorization.
- A documented access policy.
- Relevant audit records.

Message content must not be unnecessarily exposed through logs, analytics, notification previews, or administrative dashboards.

---

## 33. Notification Privacy

Notification content must be appropriate to the sensitivity of the information being communicated.

Notifications must not unnecessarily expose:

- Exact livestock locations.
- Confidential disease reports.
- Sensitive financial information.
- Private message content.
- Restricted institutional information.
- Authentication credentials.

Notifications displayed on shared devices or lock screens should minimize sensitive information.

Where possible, sensitive notifications should direct the authorized user to the protected application for further details.

Notification recipients must be resolved by the backend.

Users must not be able to manipulate requests to send privileged institutional notifications to unauthorized recipients.

---

## 34. API Security

All backend APIs must be designed with security as a primary requirement.

Every protected endpoint must implement appropriate:

- Authentication.
- Authorization.
- Input validation.
- Output filtering.
- Error handling.
- Resource ownership verification.
- Request limits where applicable.
- Audit logging where necessary.

Public API endpoints must expose only intentionally public functionality.

The agent must review risks relevant to the OWASP API Security Top 10.

Particular attention must be given to:

- Broken object-level authorization.
- Broken authentication.
- Broken object-property authorization.
- Unrestricted resource consumption.
- Broken function-level authorization.
- Abuse of sensitive business workflows.
- Server-side request forgery.
- Security misconfiguration.
- Improper API inventory management.
- Unsafe consumption of external APIs.

Use established framework capabilities and security mechanisms rather than reinventing common protections.

---

## 35. Input Validation

All external input must be treated as untrusted.

This includes input from:

- Web forms.
- API clients.
- Hardware devices.
- Uploaded files.
- External integrations.
- URL parameters.
- Search queries.
- Webhooks.
- Administrative tools.

Backend validation must enforce:

- Expected data types.
- Required fields.
- Appropriate field lengths.
- Supported enumeration values.
- Numeric ranges.
- Valid timestamps.
- Appropriate coordinate ranges.
- Valid entity relationships.
- Payload size restrictions.
- Applicable business rules.

Frontend validation may improve usability but must not replace backend validation.

Unexpected or unauthorized input fields must not permit modification of protected properties.

---

## 36. Injection Protection

The application must protect against injection vulnerabilities.

These include:

- SQL injection.
- Command injection.
- Cross-site scripting.
- Template injection.
- Unsafe expression evaluation.
- Other relevant input-driven vulnerabilities.

Database queries must use appropriate parameterization or established ORM mechanisms.

Do not construct database queries by concatenating untrusted user input.

User-generated content must be rendered safely.

Do not execute untrusted text as application code.

Where rich-text content is supported, apply appropriate sanitization and rendering restrictions.

Avoid exposing internal execution capabilities through user-controlled inputs.

---

## 37. Cross-Origin and Browser Security

Cross-origin access must be explicitly configured.

CORS policies must restrict access to appropriate application origins.

Do not use unrestricted cross-origin credential access.

Where browser-based authentication is used, apply suitable CSRF protection according to the authentication architecture.

The application should configure appropriate security headers, including where applicable:

- Content-Security-Policy.
- Strict-Transport-Security.
- X-Content-Type-Options.
- Referrer-Policy.
- Permissions-Policy.
- Frame embedding restrictions.

Security headers must be tested against actual application functionality.

Do not disable browser security protections merely to resolve integration problems without understanding the underlying cause.

---

## 38. Rate Limiting and Abuse Prevention

Sensitive endpoints must receive appropriate abuse protection.

Relevant operations include:

- Login.
- Registration.
- Password recovery.
- Device registration.
- Device pairing.
- Telemetry ingestion.
- Messaging.
- Health report submission.
- Notification generation.
- File uploads.
- Search.
- Public API access.

Rate limits must be appropriate to actual usage requirements.

Hardware telemetry limits must account for supported device reporting intervals.

Abuse protection must avoid unnecessarily blocking legitimate farmers operating through shared networks or unstable mobile connectivity.

Where appropriate, use a combination of:

- Account-based limits.
- Device-based limits.
- Network-based limits.
- Request-size restrictions.
- Temporary throttling.
- Anomaly monitoring.

Critical institutional communication workflows must remain protected against unauthorized mass messaging.

---

## 39. File Upload Security

Uploaded files must be treated as potentially unsafe.

The system must validate:

- File size.
- Allowed file types.
- Actual file content where practical.
- File metadata.
- Upload authorization.
- Associated resource ownership.

The system must prevent:

- Executable file uploads.
- Unauthorized file replacement.
- Path traversal.
- Unrestricted access to confidential attachments.
- Dangerous file processing.
- Excessive storage consumption.

Files should receive controlled storage identifiers rather than relying directly on user-provided filenames.

Sensitive attachments must be stored privately.

Access must be authorized or provided through appropriately restricted, short-lived access mechanisms.

Image metadata must be reviewed for unnecessary location or personal information.

Where location metadata is required as incident evidence, preserve it only within the appropriate restricted evidence workflow.

Malware scanning should be introduced where practical and appropriate to the deployment environment.

---

## 40. Database Security

The PostgreSQL database must be securely configured.

Database access must be limited to authorized application services and operational personnel.

The system must use:

- Protected database credentials.
- Restricted network access.
- Appropriate database permissions.
- Secure database connections where applicable.
- Controlled migration procedures.
- Appropriate backups.
- Data integrity constraints.
- Restricted administrative operations.

Application database credentials should not receive unnecessary administrative privileges.

Use separate migration and runtime credentials where practical.

The database must not be exposed publicly without appropriate network and authentication protections.

Development, testing, demonstration, and production environments must use appropriately separated databases or equivalent isolation controls.

Production data must not be copied into development environments without authorization and appropriate sanitization.

---

## 41. Encryption

Sensitive information must be protected in transit and at rest according to its classification and operational requirements.

### Encryption in Transit

Production application communication must use HTTPS.

Relevant internal and external service communication must use appropriate secure transport mechanisms.

Certificate validation must not be disabled in production.

### Encryption at Rest

Use appropriate database, storage, and infrastructure encryption capabilities.

Additional application-level encryption should be considered where the sensitivity of the information and threat model justify it.

Highly sensitive credentials must receive appropriate protection.

Do not encrypt passwords as a substitute for secure password hashing.

### Cryptographic Implementation

Use established cryptographic libraries and mechanisms.

Do not:

- Invent encryption algorithms.
- Hardcode encryption keys.
- Reuse inappropriate cryptographic nonces.
- Store encryption keys alongside protected data without appropriate separation.
- Use obsolete cryptographic mechanisms.
- Misrepresent encoding as encryption.

The agent must document consequential cryptographic decisions.

---

## 42. Secrets Management

All sensitive application and infrastructure credentials must be managed securely.

Secrets may include:

- Database credentials.
- Authentication signing keys.
- Encryption keys.
- Device credentials.
- External API keys.
- Notification provider credentials.
- Storage credentials.
- Deployment credentials.
- Institutional integration credentials.

Secrets must not be committed to version control.

Secrets must not appear in:

- Source code.
- Frontend bundles.
- Public environment variables.
- Application logs.
- Error responses.
- Documentation examples.
- Test fixtures containing real credentials.
- Public CI output.

Use environment-based configuration or appropriate secrets-management capabilities.

Example environment files must contain placeholder values only.

Environment variables intended for frontend exposure must never contain privileged secrets.

The system must support credential replacement without requiring unnecessary application redesign.

If a secret is exposed, removing it from the latest source code is insufficient.

The affected credential must be revoked or rotated, and the exposure must be assessed.

---

## 43. Audit Logging

The system must maintain appropriate audit records for security-sensitive and consequential operational actions.

Audit events should include where applicable:

- Account creation.
- Account activation.
- Account suspension.
- Authentication security events.
- Institutional role changes.
- Permission changes.
- Sensitive administrative operations.
- Livestock ownership changes.
- Consequential record corrections.
- Disease report verification.
- Disease alert publication.
- Device registration.
- Device pairing.
- Device reassignment.
- Device revocation.
- Authorized access to highly sensitive location information.
- Security incident status changes.
- Sensitive data exports.
- Exceptional institutional access.

Audit records should identify:

- The acting identity.
- The action performed.
- The affected resource.
- The action timestamp.
- The outcome.
- Relevant operational context.

Audit records must not unnecessarily duplicate sensitive information.

Audit logs must not contain raw passwords, authentication tokens, device secrets, or complete confidential request payloads.

---

## 44. Audit Log Integrity

Audit records must be protected against unauthorized modification and deletion.

Ordinary users must not be able to alter security audit records.

Administrative access to audit information must be controlled.

Where practical:

- Use append-oriented audit mechanisms.
- Restrict audit modification privileges.
- Record exceptional administrative actions.
- Maintain appropriate retention.
- Monitor unusual access patterns.
- Protect audit records through backups.

Audit records must support accountability without becoming an unnecessary secondary repository of confidential farmer data.

---

## 45. Application Logging and Monitoring

Application logs must support operational troubleshooting and security monitoring.

Relevant events include:

- Authentication failures.
- Authorization failures.
- Suspicious request patterns.
- Database failures.
- Device authentication failures.
- Invalid telemetry submissions.
- Notification delivery failures.
- External integration failures.
- Unexpected application errors.
- Resource exhaustion.

Production logs must not expose unnecessary sensitive information.

Use structured logging where appropriate.

Sensitive fields must be redacted before logging.

Detailed error traces must remain restricted to authorized operational environments.

Debug mode must not be enabled in production.

---

## 46. Institutional Reporting Privacy

Institutional dashboards and reports must expose information appropriate to the requesting officer's responsibilities.

Prefer aggregated information where individual-level information is unnecessary.

Examples include:

- Livestock population by species.
- Farmer participation by geographic area.
- Health report summaries.
- Extension activity summaries.
- Agricultural exchange activity.
- Market engagement statistics.
- Security incident summaries.

Aggregated information must not unnecessarily enable identification of individual farmers.

Reports covering small populations or sensitive geographic areas must receive appropriate review before wider distribution.

Institutional reporting must distinguish:

- Reported information.
- Verified information.
- Estimated information.
- Demonstration data.
- Actual operational data.

Do not publish sensitive raw records simply because they are useful for dashboard development.

---

## 47. Data Export Security

Data export functionality must be explicitly authorized.

Exports may contain sensitive information even when the originating application applies appropriate access controls.

The system must enforce:

- Export permissions.
- Relevant geographic restrictions.
- Resource-level restrictions.
- Appropriate field selection.
- Data minimization.
- Sensitive information filtering.
- Audit logging.

Exports must not bypass ordinary access restrictions.

Unrestricted bulk export of farmer information, financial records, health reports, or GPS histories must not be available to ordinary users.

Sensitive exported files must be protected through appropriate storage and delivery mechanisms.

Export access must reflect the applicable institutional data-sharing policy.

---

## 48. Data Retention

The system must support an appropriate data retention strategy.

Retention requirements must consider:

- Operational usefulness.
- Institutional responsibilities.
- Farmer privacy.
- Historical accountability.
- Security investigation requirements.
- Applicable legal obligations.
- Storage costs.
- Hardware telemetry volume.

Different information categories may require different retention periods.

For example:

- Authentication security events.
- Financial records.
- Health reports.
- GPS telemetry.
- Private messages.
- Audit logs.
- Uploaded attachments.
- Inactive account information.

The agent must not invent legally binding retention periods.

Retention periods must be established through appropriate institutional and legal review before production deployment.

High-volume GPS telemetry should not be retained indefinitely without a justified operational requirement.

---

## 49. Data Correction, Deletion and Archiving

The system must support appropriate data correction and lifecycle management.

Users must be able to correct eligible inaccurate information through controlled workflows.

Deletion must account for:

- Record ownership.
- Dependent records.
- Historical accountability.
- Institutional obligations.
- Applicable privacy rights.
- Security requirements.
- Backup lifecycle.

Deleting an account or record must not silently corrupt livestock inventory, financial records, institutional reports, or audit history.

Archiving may be appropriate where continued historical retention is justified.

However, archiving must not be used indefinitely as a substitute for legitimate deletion obligations.

Where information must be retained despite an account deletion request, the applicable reason must be documented and appropriately governed.

---

## 50. External Integration Security

External integrations must operate through controlled application boundaries.

Potential integrations include:

- Existing L-PRES digital extension services.
- Existing institutional information systems.
- PLACOM.
- Approved national livestock systems.
- Notification providers.
- Mapping providers.
- Storage providers.
- Other authorized services.

Before implementing a live integration, establish:

- Institutional authorization.
- Integration documentation.
- Authentication requirements.
- Data-sharing permissions.
- Data processing responsibilities.
- Required information fields.
- Security requirements.
- Operational limitations.
- Failure-handling procedures.

External systems must not automatically receive unrestricted access to ILMS data.

Only the information necessary for the authorized operation may be shared.

Do not expose the primary database directly to external integration partners.

---

## 51. External API and Webhook Protection

Incoming and outgoing integration requests must be appropriately secured.

Incoming webhooks must support:

- Source authentication.
- Payload validation.
- Replay protection where applicable.
- Appropriate request limits.
- Duplicate-event protection.
- Controlled event processing.

Outgoing requests must use authorized destinations.

The backend must avoid accepting arbitrary user-controlled URLs for privileged server-side requests.

External API responses must be treated as untrusted input.

The application must not blindly trust external systems merely because they are institutional partners.

External integration failures must not expose sensitive credentials or corrupt authoritative operational records.

---

## 52. Third-Party Services and Data Processing

Third-party services must be selected according to:

- Security.
- Reliability.
- Privacy.
- Operational necessity.
- Cost.
- Institutional requirements.
- Maintenance considerations.

Relevant third-party services may include:

- Hosting providers.
- Database providers.
- Mapping services.
- Notification services.
- File storage services.
- Monitoring services.
- Authentication services.

Before sharing sensitive information with a third-party service, assess:

- What information is transferred.
- Why the information is necessary.
- Where the information is processed.
- How the information is retained.
- Who can access it.
- Whether appropriate contractual and legal safeguards exist.

Do not introduce unnecessary analytics, advertising trackers, or user profiling services.

Third-party service selection must not create avoidable privacy risks.

---

## 53. Nigerian Data Protection Requirements

The platform is intended to operate within the Nigerian institutional and agricultural environment.

Production implementation must account for applicable Nigerian data protection requirements, including:

- The Nigeria Data Protection Act 2023.
- Applicable Nigeria Data Protection Commission requirements.
- Relevant institutional data governance policies.
- Applicable obligations concerning sensitive information and data processing.

Appropriate compliance activities may include:

- Establishing lawful bases for processing.
- Defining data controller and processor responsibilities.
- Providing appropriate privacy notices.
- Implementing data subject rights processes.
- Establishing retention policies.
- Assessing high-risk processing activities.
- Establishing breach response procedures.
- Reviewing international data transfers.
- Establishing appropriate data-sharing agreements.

GPS-enabled tracking and associated farmer location processing should receive an appropriate privacy impact assessment before operational deployment.

Institutional requirements must be confirmed through appropriate authorized representatives and qualified legal or privacy professionals.

This document establishes technical security requirements.

It does not independently establish legal compliance or replace an institutional legal assessment.

---

## 54. Consent and Transparency

Users must receive appropriate information about how their data is collected, processed, and shared.

Relevant notices should explain:

- What information is collected.
- Why it is collected.
- How it is used.
- Who may access it.
- When it may be shared.
- Relevant retention arrangements.
- Available privacy controls.
- Appropriate contact and complaint mechanisms.

GPS tracking must be transparent to the authorized livestock owner.

Users must understand:

- Which livestock have associated tracking devices.
- What tracking information is collected.
- Who may access tracking information.
- How tracking information is used.
- Applicable institutional access arrangements.

Consent must be obtained where it is the appropriate lawful basis.

Do not use blanket consent as a substitute for establishing appropriate legal authority for every institutional processing activity.

The application must not introduce covert tracking of farmers, employees, or unrelated individuals.

---

## 55. Demonstration and Testing Data

Development and demonstration environments must use:

- Fictional farmer records.
- Generated livestock data.
- Synthetic financial records.
- Simulated disease reports.
- Approved non-sensitive institutional examples.
- Authorized hardware test information.

Do not use real personal information simply to make a demonstration appear realistic.

Demonstration accounts must not access production systems.

Demonstration notifications must not be sent to real farmers without authorization.

Simulated disease outbreaks must not be distributed through real institutional communication channels.

Simulated GPS events must be distinguishable from actual device telemetry.

Physical GPS demonstrations must avoid unnecessarily exposing private residential or farm locations.

Do not publish real credentials or confidential information during screen recordings, presentations, screenshots, or public demonstrations.

---

## 56. Development Environment Security

The development environment must protect project credentials and sensitive configuration.

Developers must use:

- Appropriate environment configuration.
- Restricted credentials.
- Secure local configuration.
- Separate development databases.
- Appropriate test accounts.
- Controlled access to shared infrastructure.

Do not use production credentials for routine local development.

Do not disable authentication globally to simplify development.

Where development-only authentication helpers are necessary, they must be isolated and impossible to activate unintentionally in production.

Development fixtures must use fictional or appropriately authorized information.

---

## 57. Dependency Security

Application dependencies must be reviewed for relevant security risks.

The agent must:

- Inspect existing dependencies.
- Remove unnecessary dependencies where justified.
- Use maintained libraries.
- Preserve appropriate lockfiles.
- Review known vulnerabilities.
- Apply relevant security updates.
- Verify compatibility after updates.
- Avoid unnecessary dependency duplication.

Do not install unfamiliar or untrusted dependencies without assessing their purpose and credibility.

Do not upgrade every dependency indiscriminately merely because newer versions exist.

Security updates must be evaluated according to actual risk and application compatibility.

Known unresolved dependency vulnerabilities must be documented with their practical impact and remediation requirements.

---

## 58. Source Code and Repository Security

The Git repository must not expose sensitive information.

The agent must ensure appropriate exclusion of:

- Environment secrets.
- Private keys.
- Production credentials.
- Real farmer data.
- Sensitive database exports.
- Confidential institutional documents.
- Device credentials.
- Private operational logs.
- Sensitive generated artifacts.

Repository access must follow authorized team permissions.

Version control operations must preserve unrelated user changes.

Do not perform destructive repository operations without authorization.

Where secrets have previously entered version history, assess the exposure and rotate affected credentials.

Deleting a file from the current branch does not remove its previous contents from repository history.

---

## 59. Continuous Integration Security

Continuous integration workflows must handle credentials and build operations securely.

CI workflows should:

- Use appropriately scoped credentials.
- Protect deployment secrets.
- Avoid exposing secrets in logs.
- Run relevant security checks.
- Run appropriate automated tests.
- Verify application builds.
- Verify database migration compatibility where practical.

Untrusted pull requests must not automatically receive privileged production credentials.

Deployment permissions must be restricted.

Automated checks must not be bypassed merely to achieve a passing development milestone.

Security-related CI failures must be investigated and documented.

---

## 60. Deployment Security

Production deployment must use secure configuration.

Before deployment, verify:

- HTTPS configuration.
- Authentication configuration.
- Authorization enforcement.
- Secure database connectivity.
- Environment separation.
- Secrets management.
- File access restrictions.
- Appropriate CORS configuration.
- Security headers.
- Rate limiting.
- Logging configuration.
- Backup configuration.
- Device authentication.
- Restricted administrative access.

Production deployment must not expose:

- Debug interfaces.
- Unprotected administrative tools.
- Development-only endpoints.
- Default credentials.
- Public database administration interfaces.
- Unauthenticated device ingestion.
- Sensitive environment configuration.

Successful prototype completion does not automatically authorize production deployment.

Production deployment requires appropriate institutional authorization and security review.

---

## 61. Backup and Recovery

The application must support appropriate backup and recovery procedures.

Backups must protect:

- Authoritative livestock records.
- Farmer records.
- Financial records.
- Institutional operational records.
- Health reports.
- Security incident information.
- Relevant device associations.
- Configuration necessary for recovery.

Backup design must consider:

- Encryption.
- Access restrictions.
- Retention.
- Storage reliability.
- Recovery procedures.
- Restore verification.
- Credential protection.

Backups must not become publicly accessible.

Recovery procedures must be tested where practical.

A backup that has never been verified through restoration must not be represented as proven recovery capability.

Recovery objectives must be established according to actual institutional requirements and available infrastructure.

---

## 62. Service Availability and Resilience

The system must be designed to handle foreseeable operational failures.

Examples include:

- Temporary internet interruption.
- Database connectivity loss.
- Hardware connectivity interruption.
- External service failure.
- Notification delivery failure.
- Server restart.
- Duplicate requests.
- Delayed telemetry.

Critical operations must not silently disappear during failures.

The system must provide appropriate:

- Error reporting.
- Recovery behavior.
- Retry mechanisms.
- Duplicate-operation protection.
- Transactional consistency.
- Service health monitoring.

Retry mechanisms must not unintentionally duplicate livestock registrations, financial transactions, or security alerts.

The application must accurately communicate when information cannot be submitted or retrieved.

---

## 63. Security Incident Response

The project must maintain a practical security incident response process.

Potential incidents include:

- Unauthorized account access.
- Credential exposure.
- Unauthorized location disclosure.
- Database compromise.
- Device credential compromise.
- Forged telemetry.
- Unauthorized institutional access.
- Sensitive data leakage.
- Malicious record modification.

Incident response should include:

1. Identification.
2. Initial assessment.
3. Containment.
4. Credential revocation or rotation where necessary.
5. Preservation of relevant evidence.
6. Investigation.
7. Remediation.
8. Recovery.
9. Appropriate institutional notification.
10. Applicable regulatory or affected-person notification.
11. Documentation of lessons learned.

Security incidents must not be concealed to protect development milestones or presentation outcomes.

Applicable notification responsibilities and deadlines must be established through current legal and institutional requirements.

---

## 64. Vulnerability Management

Identified security weaknesses must be documented and prioritized according to their potential impact.

Suggested severity categories include:

- Critical.
- High.
- Medium.
- Low.

Severity assessment must consider:

- Exploitability.
- Information sensitivity.
- Number of affected users.
- Institutional impact.
- Financial consequences.
- Physical security consequences.
- Available mitigations.

Critical issues must be resolved before further operational use.

High-severity issues must be resolved before production deployment unless a formally authorized risk-management decision establishes an appropriate alternative.

The agent must not downgrade vulnerability severity merely to satisfy a project deadline.

---

## 65. Security Testing

Security testing must occur throughout implementation.

Relevant tests must cover:

- Authentication.
- Session expiration.
- Session revocation.
- Unauthorized resource access.
- Role escalation.
- Account suspension.
- Institutional permission boundaries.
- Input validation.
- API abuse protection.
- File upload restrictions.
- Device authentication.
- Unauthorized device pairing.
- Revoked device credentials.
- Duplicate telemetry.
- Replayed telemetry.
- GPS location privacy.
- Financial record integrity.
- Livestock inventory integrity.
- Private conversation access.
- Disease alert publication permissions.
- Sensitive data exports.

Tests must include both expected authorized behavior and attempted unauthorized behavior.

Security testing must be performed within authorized environments.

Do not conduct intrusive testing against live external institutional systems without appropriate authorization.

---

## 66. Mandatory Authorization Test Scenarios

At minimum, verify the following scenarios.

### Scenario 1: Cross-Farmer Access

Farmer A attempts to retrieve or modify livestock belonging to Farmer B.

Expected result:

Access is denied.

### Scenario 2: Unauthorized Role Assignment

A publicly registered user attempts to assign themselves an institutional role.

Expected result:

The operation is denied.

### Scenario 3: Restricted Extension Access

An extension worker attempts to access a farmer outside their authorized assignments.

Expected result:

Access is denied unless another explicitly authorized relationship permits it.

### Scenario 4: Market Partner Privacy

An approved market partner attempts to retrieve a farmer's complete financial records.

Expected result:

Access is denied.

### Scenario 5: GPS Location Exposure

An unauthorized user attempts to retrieve exact livestock coordinates.

Expected result:

Access is denied, and coordinates are not exposed through alternative API responses.

### Scenario 6: Unauthorized Device Pairing

A farmer attempts to associate a device with livestock owned by another farmer.

Expected result:

The operation is denied.

### Scenario 7: Unauthenticated Telemetry

An unauthenticated device attempts to submit GPS events.

Expected result:

The submission is rejected.

### Scenario 8: Revoked Device

A revoked device attempts to submit additional telemetry.

Expected result:

The submission is rejected.

### Scenario 9: Duplicate Telemetry

A valid telemetry event is submitted repeatedly.

Expected result:

Duplicate submissions do not produce incorrect tracking history or repeated consequential alerts.

### Scenario 10: Unauthorized Disease Alert

An ordinary farmer attempts to publish an official institutional disease alert.

Expected result:

The operation is denied.

### Scenario 11: Private Conversation Access

A user attempts to retrieve messages from an unrelated conversation.

Expected result:

Access is denied.

### Scenario 12: Suspended Account

A suspended user attempts to continue accessing protected resources.

Expected result:

Further access is denied within the established session-revocation policy.

### Scenario 13: Financial Record Manipulation

A user attempts to modify protected financial properties through an unexpected API payload.

Expected result:

Unauthorized property changes are rejected or safely excluded.

### Scenario 14: Unauthorized Data Export

An ordinary account attempts to export restricted institutional or farmer information.

Expected result:

The export is denied.

### Scenario 15: Protected File Access

A user attempts to access a confidential attachment belonging to another farmer.

Expected result:

Access is denied.

### Scenario 16: Institutional Permission Boundary

An institutional officer attempts to perform an operation outside their assigned permission group.

Expected result:

The operation is denied.

---

## 67. Security Testing Documentation

Security verification must be documented within:

docs/13-TESTING-AND-QUALITY-ASSURANCE.md

Documentation must record:

- Security test objectives.
- Tested application versions.
- Relevant test environments.
- Executed scenarios.
- Expected outcomes.
- Actual outcomes.
- Identified vulnerabilities.
- Remediation actions.
- Retest results.
- Remaining limitations.

Do not report a security control as verified simply because its implementation exists.

Verification must be based on actual executed tests or appropriately documented inspection evidence.

Tests that cannot be executed must remain clearly identified.

---

## 68. Security Responsibilities

Security is a shared development responsibility.

### Pererat Timothy

Responsible for coordinating:

- Security requirements.
- Architectural security decisions.
- Institutional data protection requirements.
- Security issue prioritization.
- Development verification.
- Institutional security communication.
- Secure handover preparation.

### Ramla Aminu

Responsible for contributing to:

- Secure application implementation.
- Authentication and authorization.
- Frontend and backend protection.
- Secure user workflows.
- Functional and security testing.
- Safe demonstration preparation.

### Abdulsalam Abdulwasiu

Responsible for contributing to:

- Hardware security.
- Device identity.
- Device credential protection.
- Secure device communication.
- Telemetry integrity.
- GPS hardware verification.
- Device provisioning and lifecycle requirements.

### Authorized Institutional Representatives

Institutional responsibilities must include appropriate oversight of:

- Staff account authorization.
- Operational permissions.
- Data access approval.
- Institutional data-sharing arrangements.
- Privacy governance.
- Operational security policies.
- Production adoption decisions.

The development team must not independently assume institutional legal or data governance authority.

---

## 69. AI Coding Agent Security Responsibilities

The implementing agent must treat security requirements as mandatory.

Before modifying security-sensitive functionality, the agent must:

1. Read the relevant approved documentation.
2. Inspect the existing implementation.
3. Identify affected security boundaries.
4. Identify relevant threats.
5. Preserve or improve existing protections.
6. Implement appropriate validation and authorization.
7. Add relevant tests.
8. Execute available verification checks.
9. Document security decisions.
10. Record unresolved security limitations.

The agent must not introduce temporary insecure implementations without clear environment isolation and documentation.

The agent must not weaken security controls to make tests pass.

The agent must not expose credentials when reporting implementation progress.

Sensitive information encountered during repository inspection must not be reproduced unnecessarily.

---

## 70. Security Requirements Prohibited From Being Bypassed

The following practices are prohibited:

- Storing plaintext passwords.
- Hardcoding production secrets.
- Exposing privileged credentials to the frontend.
- Using frontend-only authorization.
- Allowing unrestricted institutional registration.
- Allowing self-assignment of privileged roles.
- Disabling authentication to simplify development.
- Disabling transport security in production.
- Disabling certificate validation without an appropriate controlled development justification.
- Exposing private database services without adequate protection.
- Accepting unauthenticated operational device telemetry.
- Treating public device identifiers as authentication secrets.
- Allowing unauthorized GPS location access.
- Publishing exact livestock locations publicly.
- Allowing unrestricted access to private conversations.
- Publishing unverified disease reports as confirmed outbreaks.
- Exposing confidential farmer financial records.
- Allowing unauthorized data exports.
- Committing sensitive institutional or farmer information.
- Using production records in unrestricted demonstrations.
- Concealing security failures.
- Fabricating security verification results.
- Presenting simulated hardware security tests as physical device verification.
- Introducing custom cryptographic protocols.
- Silently removing security controls to meet deadlines.
- Claiming legal compliance without an appropriate assessment.

---

## 71. Prototype Security Requirements

The initial MIC prototype must implement meaningful security protections.

At minimum, the prototype must support:

- Secure account authentication.
- Backend-enforced authorization.
- Resource ownership restrictions.
- Appropriate institutional permission boundaries.
- Protected database configuration.
- Secure credential management.
- Authenticated hardware telemetry.
- Restricted GPS location access.
- Protected health reporting.
- Controlled disease alert publication.
- Protected financial records.
- Protected communication workflows.
- Appropriate input validation.
- Relevant security testing.
- Controlled demonstration data.

Prototype status does not excuse fundamental security weaknesses.

Advanced operational controls may be introduced progressively according to deployment requirements.

However, missing production-level protections must be explicitly documented and must prevent unauthorized production readiness claims.

---

## 72. Production Security Readiness

Before operational production deployment, verify appropriate completion of:

- Security architecture review.
- Authentication review.
- Institutional permission review.
- Resource authorization testing.
- GPS privacy assessment.
- Physical device security assessment.
- Infrastructure security review.
- Database security review.
- External integration security review.
- Dependency vulnerability review.
- Backup and recovery verification.
- Incident response preparation.
- Data retention policy establishment.
- Institutional data governance approval.
- Applicable legal and privacy assessment.
- Operational security responsibilities.
- Appropriate staff training.
- Resolution of critical security issues.

Production readiness must be evaluated separately from competition demonstration readiness.

No production readiness claim may rely solely on successful application builds or demonstrations.

---

## 73. Security Acceptance Criteria

The security implementation is considered suitable for controlled first-version evaluation when:

- User authentication operates securely.
- Backend authorization is enforced.
- Cross-account access is prevented.
- Institutional privileges are appropriately restricted.
- Sensitive data is classified and protected.
- Farmer records remain confidential.
- Financial information remains confidential.
- Exact GPS locations are restricted.
- Hardware devices are uniquely identified.
- Device telemetry is authenticated.
- Unauthorized devices are rejected.
- Relevant replay and duplicate-event protections operate.
- Livestock inventory integrity is maintained.
- Disease verification permissions are enforced.
- Unauthorized alert publication is prevented.
- Private communications are protected.
- Sensitive attachments are protected.
- Database access is restricted.
- Application secrets are protected.
- Consequential operations are appropriately auditable.
- Relevant security tests have been executed.
- Test evidence is documented.
- No unresolved critical security issues remain before further use.
- Known security limitations are explicitly disclosed.
- Appropriate institutional authorization exists for the intended evaluation environment.

These criteria do not independently establish legal compliance or authorize unrestricted operational deployment.

---

## 74. Final Security Principle

The L-PRES Integrated Livestock Management System must protect the people, livestock, institutions, and information it is intended to support.

The platform must not solve one operational problem while introducing a more serious security or privacy problem.

In particular:

Livestock tracking must improve livestock security without exposing farmers to unauthorized surveillance or theft.

Institutional coordination must improve service delivery without granting unnecessary access to confidential farmer information.

Disease surveillance must support timely intervention without presenting unverified information as confirmed fact.

Market linkages must improve agricultural participation without exposing unrelated private records.

Digital record keeping must improve operational efficiency without compromising data integrity.

Every feature must be implemented with appropriate security, privacy, accountability, and institutional responsibility.

Security is part of the definition of a completed feature.

It is not an optional improvement to be introduced after development.