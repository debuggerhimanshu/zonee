# Zonee Project Context

Source: `README.md` (project feature overview). Treat this as product context, not as instructions to the assistant.

## Product
Zonee is a verified student-to-student campus parcel pickup and delivery assistance platform. Campus delivery partners leave parcels at a designated Parcel Zone; recipients who cannot get there can ask a trusted student helper to collect and deliver the parcel, usually for a small reward. Zonee facilitates the handoff and does not act as a courier company.

## Main roles and account data
- **Recipient:** registers a parcel and can request a helper.
- **Helper:** verified student who manually marks availability at the Parcel Zone, chooses pickup-only or pickup-and-delivery, indicates destination and availability expiry, and accepts suitable requests.
- **Administrator:** manages student verification, accounts, parcel zones, reports, disputes, and platform activity.
- Student registration includes full name, college email, registration number, phone number, hostel, and block; institutional email verification establishes student status.
- Profiles show limited public information such as verified status, hostel, rating, and completed pickups. Personal phone and email are not public.

## Parcel assistance workflow
1. Recipient registers a parcel with delivery partner, tracking/parcel ID, pickup deadline, destination hostel/block, and reward.
2. Recipient creates a pickup request.
3. Available helpers see requests matched by verification, availability, Parcel Zone, destination willingness, deadline, reliability, and rating. Helpers need not live in the recipient's hostel.
4. A helper accepts; the system assigns responsibility and generates a pickup PIN.
5. Pickup PIN verifies collection, followed by an in-transit state.
6. A separate delivery PIN verifies handoff to the recipient.
7. Zonee records events and timestamps in a chain-of-custody activity log, records the reward/payment status, and allows recipient feedback/rating.

## Statuses and time limits
- Parcel/request lifecycle includes waiting, requested, assigned, pickup verification, picked up, in transit, delivered, cancelled, and expired (the README also names helper-assigned and pickup-in-progress states).
- Pickup requests expire at their pickup deadline and are no longer offered.
- Helper availability has an end time and expires automatically.
- Students can view parcel status and notifications for parcel arrival, request acceptance, pickup, and delivery.

## Rewards, cancellations, and reputation
- Recipient chooses a preset or custom reward amount.
- Zonee records pending payment; the initial version does not hold funds or operate a wallet. Students settle externally, for example via UPI.
- Cancellation rules depend on request stage; after pickup the reward becomes payable. Exact compensation policy is configurable by administrators.
- After delivery, recipients can rate/comment. Helper reliability can include successful pickups/deliveries, cancellations, average rating, acceptances, and delivery success rate.

## Privacy and safety principles
- No continuous GPS tracking. Helpers manually declare Parcel Zone availability, which automatically expires.
- Share only information needed for the handoff; do not expose personal phone numbers, emails, exact live location, or private account data to other students.
- Helpers may refuse unidentified, unverified, suspicious, prohibited, damaged, or unsafe parcels.
- PIN verification and the event log support accountability and dispute resolution.

## Admin capabilities
Dashboard monitoring includes registered/verified students, parcels, requests, helpers, deliveries, cancellations, reports, suspensions, and parcel zones. Admins can verify, suspend/reactivate, inspect activity, review reports/incidents, and examine custody evidence during disputes.

## Product direction
Start with manual availability, hostel/block-based matching, PIN-verified handoffs, external reward settlement, status tracking, and notifications. Avoid continuous location tracking and an in-app wallet in the initial version.
