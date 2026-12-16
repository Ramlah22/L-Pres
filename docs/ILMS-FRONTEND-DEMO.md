# ILMS frontend demonstration

Open **/ilms** using the public header’s **Try ILMS demo** link. The default workspace is a fictional livestock farm. Use **Switch account** to access crop, market-partner, extension or institutional views. Institutional simulation profiles distinguish health, supervisor, value chain, extension coordination, security and access-control responsibilities. Reset fictional records from Settings.

## Rehearsal

1. In Registry, identify a tagged member of the North goat herd and check that total headcount is unchanged.
2. In Health, report an observation on Karu. Switch to Animal Health Desk and start review. Prepare a fictional advisory. Switch to Review Desk to publish it, then return to the farmer to see the notice and notification.
3. In Tracking, send an inside fix and then simulate a boundary exit. Inspect the timestamp, path and incident. Viewing a tagged animal’s identity is separate from seeing its location.
4. Request maize stalk residue from the crop listing. Switch to the seller to accept and complete it. Try a livestock listing followed by a demo partner’s expression of interest. This is not a sale or payment.
5. Ask for extension support, then log a follow-up from the assigned worker and send a message. Export a farmer record CSV from Records.

All new demo operations share a versioned browser store. Mutations are validated and committed once in the simulation service; roles have scoped views and guarded actions. Nothing is sent to an external service. The map uses fictitious grid coordinates and is not proof of device connectivity. Do not enter real information.

## Verification and follow-up

Verification runs in GitHub Actions only, with the existing simulated-data tests, new domain and browser tests, TypeScript and the production build. The repository has no existing ESLint configuration; no lint pass is claimed. No FastAPI or deployment changes are included. The legacy JARI routes remain available independently.

This PR is a reviewable demo slice, not full workbook acceptance. In particular, advanced institutional permission administration, professional identity approval, scheduled delivery, full feed/finance reconciliation, cross-farm transfers, and reminder delivery require follow-up. Keep the documented FastAPI and hardware integration requirements separate from the browser demo.
