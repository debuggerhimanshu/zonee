# Campus Parcel Assistance

> A verified student-to-student parcel pickup and delivery platform designed to solve the problem of long-distance parcel collection inside college campuses.

---

## 📌 Overview

In many college campuses, e-commerce delivery partners are allowed to deliver parcels only to a designated **Parcel Zone**.

The problem is that:

- The Parcel Zone may be far from student hostels.
- Delivery personnel may have a limited amount of time inside the campus.
- Students may be attending classes, studying, or staying in their hostels.
- A student may have to travel a significant distance just to collect a single parcel.
- Multiple students may already be traveling between the Parcel Zone and hostels every day.

**Campus Parcel Assistance** solves this problem by creating a trusted student-to-student parcel assistance network.

A student who cannot reach the Parcel Zone can create a **Pickup Request**. Another verified student who is currently available at the Parcel Zone, or is willing to go there and travel toward the recipient's hostel, can accept the request, collect the parcel, and deliver it to the recipient.

The helper receives a small reward for completing the task.

---

# 🎯 Problem Statement

Consider the following situation:

```text
                    ACADEMIC BLOCK
                         │
                         │
                    PARCEL ZONE
                         │
                         │
                  ───────┴───────
                         │
              Student Hostels
          C Block   D Block   E Block
```

A student's parcel arrives at the Parcel Zone.

The student is currently in the hostel.

Instead of walking all the way to the Parcel Zone:

```text
Student
   │
   │ cannot reach parcel zone
   ▼
Create Pickup Request
   │
   ▼
Verified Helper
   │
   ▼
Collect Parcel
   │
   ▼
Deliver to Student
   │
   ▼
Reward
```

This creates a simple **campus micro-logistics network**.

---

# 💡 Core Concept

The platform connects two types of students:

### 📦 Recipient

A student whose parcel has arrived at the Parcel Zone but cannot collect it personally.

### 🛵 Helper

A verified student who is already at the Parcel Zone, going toward the recipient's hostel, or is willing to collect and deliver the parcel.

The complete workflow is:

```text
Parcel Arrives
      ↓
Recipient Registers Parcel
      ↓
Pickup Request Created
      ↓
Available Helpers Discovered
      ↓
Helper Accepts Request
      ↓
Secure Pickup Verification
      ↓
Parcel Collected
      ↓
Parcel Delivered
      ↓
Delivery Verification
      ↓
Reward Recorded
      ↓
Rating
```

---

# 🚀 Features

## 1. College Student Registration

Students must create an account before using the platform.

### Registration information

- Full Name
- College Email
- Registration Number
- Phone Number
- Hostel
- Block

### Verification

The system verifies the student's college identity through institutional email verification.

```text
College Email
      ↓
Email Verification
      ↓
Registration Number
      ↓
Hostel / Block
      ↓
Verified Student
```

The objective is to ensure that only genuine college students can participate.

---

# 2. Student Profile

Every verified student has a profile containing basic information required by the platform.

Example:

```text
Aman Sharma

✓ Verified Student

Hostel: C Block
Rating: 4.9 ⭐
Completed Pickups: 32
```

Sensitive information such as the student's personal phone number should **not** be publicly visible to other users.

---

# 3. Parcel Registration

When a student's parcel reaches the campus Parcel Zone, the recipient can register the parcel inside the application.

### Parcel information

- Delivery Partner
- Tracking / Parcel ID
- Pickup Deadline
- Destination Hostel / Block
- Reward Amount

Example:

```text
Delivery Partner:
Amazon

Tracking ID:
A82F21

Pickup Deadline:
11:00 AM

Destination:
Hostel C

Reward:
₹20
```

After registration, the parcel enters:

```text
WAITING FOR PICKUP
```

---

# 4. My Parcels

Students can view all parcels associated with their account.

Possible parcel states:

- Waiting for Pickup
- Pickup Requested
- Helper Assigned
- Pickup in Progress
- Picked Up
- In Transit
- Delivered
- Cancelled
- Expired

---

# 5. Pickup Request

If the recipient cannot collect the parcel, they can create a pickup request.

### Request contains:

- Parcel
- Destination Hostel
- Pickup Deadline
- Reward
- Request Status

Example:

```text
Parcel:
Amazon A82F21

Destination:
Hostel C

Pickup before:
11:00 AM

Reward:
₹20

[ Find a Helper ]
```

---

# 6. Helper Mode

A verified student can voluntarily become available to help other students.

Instead of continuously tracking the student's GPS location, the student manually indicates their availability.

Example:

```text
📍 I'm at Parcel Zone

Available for:
○ Pickup Only
○ Pickup + Delivery

Destination:
Hostel C

Available Until:
10:30 AM

[ Become Available ]
```

This avoids unnecessary background location tracking.

---

# 7. Parcel Zone Availability

Students can temporarily mark themselves as available.

An availability record contains:

```text
Student
   ↓
Parcel Zone
   ↓
Destination
   ↓
Availability Duration
```

Example:

```text
Aman
✓ Available

Location:
Parcel Zone

Going to:
Hostel C

Available Until:
10:30 AM
```

The availability automatically expires after the specified time.

---

# 8. Smart Helper Matching

The system searches for students who are suitable to fulfill a pickup request.

### Primary factors

- Verified student
- Currently available
- Parcel Zone availability
- Destination hostel
- Pickup deadline

### Secondary factors

- Successful pickups
- Rating
- Cancellation history
- Previous reliability

The system should **not require helpers to be from the exact same hostel**.

A student from another hostel can also help if they are willing to travel toward the destination.

---

# 9. Helper Request Acceptance

A helper can view available pickup requests and choose whether to accept one.

Example:

```text
New Pickup Request

Recipient:
Verified Student

Destination:
Hostel C

Pickup Deadline:
11:00 AM

Reward:
₹20

[ Accept Request ]
```

Once accepted:

```text
Request Status:
ACCEPTED
```

The system records the helper responsible for the parcel.

---

# 10. Secure Pickup PIN

A pickup PIN is generated when a helper is assigned to a parcel.

Example:

```text
Pickup PIN

739214
```

The helper presents this PIN during parcel collection.

The parcel should not be considered officially transferred until the pickup verification succeeds.

---

# 11. Parcel Handover Verification

The parcel status changes through a controlled lifecycle.

```text
WAITING
   ↓
REQUESTED
   ↓
ASSIGNED
   ↓
PICKUP VERIFICATION
   ↓
PICKED UP
   ↓
IN TRANSIT
   ↓
DELIVERY VERIFICATION
   ↓
DELIVERED
```

Each important state change is recorded by the system.

---

# 12. Chain of Custody / Activity Log

The system maintains a history of important parcel events.

Example:

```text
10:02 AM
Parcel registered

10:05 AM
Pickup request created

10:07 AM
Aman accepted request

10:10 AM
Pickup PIN verified

10:11 AM
Parcel handed to Aman

10:25 AM
Aman reached Hostel C

10:26 AM
Delivery PIN verified

10:26 AM
Parcel delivered
```

This provides a clear record of who had responsibility for the parcel at each stage.

---

# 13. Delivery PIN

A second verification is performed when the parcel reaches the recipient.

The recipient receives a delivery PIN.

Example:

```text
Delivery PIN

4821
```

The helper enters the PIN.

If the PIN is correct:

```text
✓ Delivery Verified

Parcel Status:
DELIVERED
```

This protects both parties from disputes regarding whether the parcel was actually delivered.

---

# 14. Parcel Status Tracking

Students can track the current status of their parcel.

Example:

```text
📦 Amazon Parcel

✓ Parcel Registered
✓ Pickup Requested
✓ Helper Assigned
✓ Parcel Picked Up
● In Transit
○ Delivered
```

This provides visibility without requiring continuous GPS tracking.

---

# 15. Notifications

The system sends notifications for important events.

### Parcel notification

```text
📦 Your parcel has arrived

Your Amazon parcel is waiting
at the Parcel Zone.

Pickup deadline:
11:00 AM
```

### Request accepted

```text
🔔 Pickup Request Accepted

Aman has accepted your pickup request.

Pickup PIN:
739214
```

### Parcel picked up

```text
📦 Parcel Picked Up

Aman has successfully collected
your parcel.
```

### Delivery

```text
✓ Parcel Delivered

Your parcel has been delivered.
```

Notifications help students react before the pickup deadline expires.

---

# 16. Reward System

Helpers receive a reward for completing a pickup.

Example:

```text
Reward:
₹20
```

The platform records:

```text
Reward:
₹20

Payment Status:
Pending
```

For the initial version, the platform does not need to operate its own wallet or hold student funds.

Students can settle the reward through an external payment method such as UPI.

---

# 17. Flexible Reward Selection

The recipient can select an appropriate reward.

Example:

```text
Select Reward

○ ₹10
○ ₹15
○ ₹20
○ ₹25
○ Custom Amount
```

This allows students to decide how much the task is worth based on urgency and distance.

---

# 18. Cancellation Management

Requests can be cancelled according to their current state.

### Before helper accepts

```text
Free Cancellation
```

### After helper accepts

```text
Cancellation may affect
the recipient/helper record.
```

### After parcel pickup

```text
Reward becomes payable.
```

The exact compensation policy can be configured by the platform administrator.

---

# 19. Helper Reputation

After a successful delivery, the recipient can rate the helper.

Example:

```text
How was your experience?

⭐ ⭐ ⭐ ⭐ ⭐

Comment:
Very quick and reliable.
```

The helper profile can display:

```text
Aman S.

⭐ 4.9

32 Successful Pickups
2 Cancellations

✓ Verified Student
```

This helps recipients choose reliable helpers.

---

# 20. Reliability Information

The system can maintain basic helper statistics.

Possible metrics:

- Completed pickups
- Successful deliveries
- Cancellation count
- Average rating
- Number of requests accepted
- Delivery success rate

These values can later be used for helper ranking.

---

# 21. Privacy Protection

The system follows a minimal-information approach.

### Other students should NOT automatically see:

- Personal phone number
- Email address
- Exact real-time location
- Private account information

Instead, they see only the information necessary to complete the transaction.

Example:

```text
Aman S.

✓ Verified

Hostel C
⭐ 4.9
32 pickups
```

---

# 22. No Continuous GPS Tracking

The first version deliberately avoids continuous location tracking.

Instead of:

```text
Track every student continuously
```

the application uses:

```text
Student voluntarily marks:

"I'm at Parcel Zone"
```

The availability expires automatically.

This provides the information required by the system while reducing privacy and technical complexity.

---

# 23. Hostel / Destination Matching

The initial matching system primarily uses hostel/block information.

Example:

```text
Parcel Destination:
Hostel C

Available Helpers:
Aman → Hostel C
Rahul → Hostel C
Arjun → Hostel D → willing to deliver to C
```

The system does not require the helper and recipient to live in the same hostel.

---

# 24. Request Expiration

Every pickup request has a deadline.

Example:

```text
Pickup Deadline:
11:00 AM
```

After the deadline:

```text
Request → EXPIRED
```

Expired requests should no longer be offered to helpers.

---

# 25. Availability Expiration

Helper availability also has a time limit.

Example:

```text
Available Until:
10:30 AM
```

At 10:30 AM:

```text
Helper
↓
Automatically unavailable
```

This prevents stale availability records.

---

# 26. Admin Dashboard

A separate admin dashboard can be used by authorized college/platform administrators.

### Admin can monitor:

- Registered students
- Verified students
- Active parcels
- Pickup requests
- Active helpers
- Completed deliveries
- Cancelled requests
- Reported users
- Suspended accounts
- Parcel zones

Example:

```text
Dashboard

Students
1,240

Verified
1,180

Active Parcels
42

Active Requests
18

Active Helpers
27

Completed Deliveries
856
```

---

# 27. User Management

Administrators can manage student accounts.

Possible actions:

- View student
- Verify student
- Suspend student
- Reactivate student
- Review activity
- Review reported incidents

Suspended users should not be able to create or accept pickup requests.

---

# 28. Dispute Management

A dispute can occur if:

```text
Recipient:
"I didn't receive my parcel."

Helper:
"I delivered it."
```

The administrator can review:

- Parcel ID
- Recipient
- Helper
- Pickup verification
- Delivery verification
- Timestamps
- Activity history
- Rating
- Previous activity

The handover history provides evidence about the transaction.

---

# 29. Parcel Safety Rules

Helpers should be allowed to refuse suspicious or prohibited parcels.

Examples include:

- Unidentified parcels
- Packages without proper verification
- Suspicious packages
- Prohibited items
- Packages that appear damaged or unsafe

The platform should clearly state that it facilitates student-to-student pickup assistance rather than acting as a courier company.

---

# 30. Security

Security is a core component of the system.

### Authentication

- College email verification
- Secure authentication
- Phone verification where required

### Authorization

Users can only access resources they are permitted to access.

For example:

```text
Student A
   ↓
Can access
   ↓
Student A's parcels
```

Student A should not be able to modify another student's parcel.

### Database security

Row-level security policies should be used to restrict unauthorized database access.

---

# 31. Event / Audit Logging

Important actions are recorded.

Example events:

```text
USER_REGISTERED
PARCEL_CREATED
REQUEST_CREATED
REQUEST_ACCEPTED
REQUEST_CANCELLED
PICKUP_VERIFIED
PARCEL_PICKED_UP
DELIVERY_VERIFIED
PARCEL_DELIVERED
REWARD_RECORDED
REVIEW_SUBMITTED
```

This provides traceability for important operations.

---

# 32. User Roles

The system contains three primary roles.

## 👨‍🎓 Student

A student can:

- Register
- Verify account
- Add hostel information
- Register parcels
- Request pickup
- Become a helper
- View available requests
- Accept pickup requests
- Track parcels
- Complete handovers
- View activity
- Rate helpers

---

## 📦 Parcel Zone / Staff

A future version can provide a Parcel Zone interface.

Staff can:

- Register parcels
- Verify pickup
- Scan pickup codes
- Mark parcel as handed over
- View active parcel requests

This functionality can be introduced after validating the student workflow.

---

## 🛡️ Administrator

Administrators can:

- Manage students
- Manage parcel zones
- View parcels
- View requests
- Monitor deliveries
- Handle disputes
- Suspend accounts
- View system statistics

---

# 33. User Dashboard

The student dashboard provides quick access to the primary actions.

```text
┌──────────────────────────────┐
│ Hello, Himanshu              │
│                              │
│ 📦 My Parcels                │
│                              │
│ 🛵 Help Someone              │
│                              │
│ 📍 I'm at Parcel Zone        │
│                              │
│ 📋 My Requests               │
│                              │
│ ⭐ My Profile                │
└──────────────────────────────┘
```

The most frequently used functionality should remain accessible from the home screen.

---

# 34. My Requests

Students can view requests they have created or accepted.

Example:

```text
My Requests

Amazon A82F21
Status: In Transit
Helper: Aman

Flipkart F72K91
Status: Delivered
Helper: Rahul
```

Helpers can also see the requests they have accepted.

---

# 35. Activity History

Users can view previous transactions.

Example:

```text
Completed

Amazon
Hostel C
₹20
Delivered

Flipkart
Hostel D
₹15
Delivered

Myntra
Hostel C
₹20
Delivered
```

---

# 36. Future Geofencing

GPS is **not required for V1**.

A future version could use geofencing.

Example:

```text
Student enters Parcel Zone

        ↓

"You're near the Parcel Zone."

        ↓

"Want to become available
for parcel pickups?"
```

The system should still avoid exposing the student's exact location to other students.

---

# 37. Future Intelligent Matching

A later version could improve matching using:

- Destination
- Current availability
- Pickup deadline
- Helper reliability
- Previous successful deliveries
- Distance
- Travel direction

However, V1 should use simple hostel/destination matching.

---

# 38. Future Parcel Zone Integration

A future Parcel Zone interface could allow staff or delivery personnel to register parcels directly.

Potential workflow:

```text
Delivery Person
       ↓
Scan / Register Parcel
       ↓
Parcel Zone System
       ↓
Student Notification
       ↓
Student Requests Helper
       ↓
Helper Collects Parcel
```

This eliminates manual parcel registration by students.

---

# 39. Future Payment Integration

The first version can simply record:

```text
Reward: ₹20
Payment: Pending
```

Future versions could support:

- UPI integration
- Payment confirmation
- Transaction history
- Refund handling
- Escrow-style workflows

A custom wallet should not be introduced until the core system has been validated.

---

# 40. Future Campus Logistics

Once parcel pickup is validated, the platform can potentially expand into a broader campus logistics system.

Possible future services:

- Document pickup
- Printing pickup
- Food pickup
- Forgotten item delivery
- Laundry pickup
- Library book exchange
- Item exchange
- Lost & found assistance
- Academic material delivery

Example:

```text
"Can someone bring my charger
from the Academic Block to Hostel C?"
```

A student already travelling in that direction could accept the task.

This transforms the platform from a parcel pickup system into a broader **peer-to-peer campus logistics network**.

---

# 🏗️ System Architecture

The recommended initial architecture is intentionally simple.

```text
                 React Native + Expo
                         │
                         ▼
                    Supabase
                         │
          ┌──────────────┼──────────────┐
          │              │              │
       Auth          PostgreSQL      Realtime
          │              │              │
          │              │              │
       Users          Parcels        Requests
                         │
                         │
                    Edge Functions
                         │
                         ▼
                    Notifications
```

---

# 🛠️ Recommended Technology Stack

## Frontend

- React Native
- Expo
- TypeScript

## Backend

- Supabase

## Authentication

- Supabase Auth

## Database

- PostgreSQL

## Security

- Supabase Row Level Security

## Realtime

- Supabase Realtime

## Server-side logic

- Supabase Edge Functions

## Notifications

- Expo Notifications
- Firebase services where appropriate

## Payments

- External UPI/payment provider in a future version

## Maps / Location

Not required for V1.

Potential future options:

- Google Maps
- Mapbox

---

# 🗄️ Database Structure

## Users

```text
users
├── id
├── name
├── college_email
├── registration_no
├── phone
├── hostel
├── block
├── is_verified
├── rating
├── completed_pickups
├── created_at
└── updated_at
```

## Parcels

```text
parcels
├── id
├── recipient_id
├── delivery_partner
├── tracking_id
├── pickup_deadline
├── destination_hostel
├── reward
├── status
├── created_at
└── updated_at
```

## Pickup Requests

```text
pickup_requests
├── id
├── parcel_id
├── requester_id
├── helper_id
├── reward
├── status
├── accepted_at
├── cancelled_at
├── completed_at
└── created_at
```

## Availability

```text
availability
├── id
├── user_id
├── zone
├── destination_hostel
├── available_until
└── created_at
```

## Handover Events

```text
handover_events
├── id
├── parcel_id
├── actor_id
├── event_type
├── verification_method
├── timestamp
└── metadata
```

## Reviews

```text
reviews
├── id
├── parcel_id
├── reviewer_id
├── helper_id
├── rating
├── comment
└── created_at
```

---

# 🔐 Security Model

The system should follow a **least-information and least-privilege approach**.

### Students can access:

- Their own profile
- Their own parcels
- Their own requests
- Requests they are allowed to view
- Their own activity history

### Helpers can access:

Only the information necessary to complete an accepted request.

### Administrators can access:

Information required for moderation and system management.

Database-level security should enforce these permissions rather than relying only on frontend checks.

---

# 📊 Parcel State Machine

The parcel should follow a controlled lifecycle.

```text
                ┌───────────────┐
                │    CREATED    │
                └───────┬───────┘
                        ↓
                ┌───────────────┐
                │    WAITING    │
                └───────┬───────┘
                        ↓
                ┌───────────────┐
                │   REQUESTED   │
                └───────┬───────┘
                        ↓
                ┌───────────────┐
                │   ASSIGNED    │
                └───────┬───────┘
                        ↓
                ┌───────────────┐
                │    PICKED     │
                └───────┬───────┘
                        ↓
                ┌───────────────┐
                │  IN TRANSIT   │
                └───────┬───────┘
                        ↓
                ┌───────────────┐
                │   DELIVERED   │
                └───────────────┘
```

Possible alternative states:

```text
CANCELLED
EXPIRED
DISPUTED
```

---

# 🔄 Complete Example

Suppose Himanshu receives an Amazon parcel.

### Step 1

Amazon delivers the parcel to the Parcel Zone.

### Step 2

Himanshu receives a delivery notification.

### Step 3

Himanshu opens the app and registers:

```text
Amazon
A82F21
Deadline: 11:00 AM
Hostel C
Reward: ₹20
```

### Step 4

The system searches for available helpers.

```text
3 helpers available
```

### Step 5

Himanshu selects Aman.

### Step 6

Aman accepts.

```text
Pickup PIN:
739214
```

### Step 7

Aman reaches the Parcel Zone.

### Step 8

Aman verifies the pickup PIN.

```text
✓ Pickup Verified
```

### Step 9

Parcel status becomes:

```text
PICKED UP
```

### Step 10

Aman travels toward Hostel C.

### Step 11

Aman reaches Himanshu.

### Step 12

Himanshu provides delivery PIN:

```text
4821
```

### Step 13

Aman enters the PIN.

```text
✓ Delivery Verified
```

### Step 14

Parcel becomes:

```text
DELIVERED
```

### Step 15

Reward is recorded:

```text
₹20
Payment: Pending
```

### Step 16

Himanshu rates Aman.

```text
⭐⭐⭐⭐⭐
```

---

# 🎯 MVP Scope

The first version should focus only on validating the core concept.

## Must Have

- [x] Student registration
- [x] College verification
- [x] Student profile
- [x] Hostel/block information
- [x] Parcel registration
- [x] Pickup request
- [x] Helper availability
- [x] Destination matching
- [x] Request acceptance
- [x] Pickup PIN
- [x] Delivery PIN
- [x] Parcel status tracking
- [x] Notifications
- [x] Reward recording
- [x] Basic rating
- [x] Basic activity history

---

# 🚫 Not Required in MVP

The following should intentionally be excluded from the first version:

- Continuous GPS tracking
- Background location tracking
- Route optimization
- AI matching
- Live map
- Payment wallet
- Escrow
- Courier API integrations
- Amazon/Flipkart integrations
- Advanced trust algorithms
- In-app calling
- Complex chat system
- Campus-wide logistics

The goal is to validate the basic student-to-student parcel workflow first.

---

# 🔮 Future Roadmap

## Version 1 — Core Parcel Assistance

```text
Student
 ↓
Register Parcel
 ↓
Request Helper
 ↓
Helper Accepts
 ↓
Pickup PIN
 ↓
Parcel Collected
 ↓
Delivery PIN
 ↓
Delivered
 ↓
Rating
```

## Version 2 — Better Convenience

Potential additions:

- Geofencing
- Better helper matching
- UPI payment integration
- Parcel Zone staff interface
- Improved notifications
- Cancellation compensation
- Better analytics
- QR-based verification

## Version 3 — Campus Logistics

Expand beyond parcels:

- Document delivery
- Food pickup
- Printing pickup
- Item exchange
- Lost & found assistance
- Library exchange
- Hostel-to-academic-block delivery

---

# 🧪 Validation Before Development

Before building the complete system, test the idea with approximately **20–30 students**.

Ask:

1. How frequently do you receive parcels?
2. How far is the Parcel Zone from your hostel?
3. How often do you delay collecting parcels?
4. Would you trust another verified student to collect your parcel?
5. Would you be willing to pay ₹10–₹30 for the service?
6. Would you personally collect another student's parcel for ₹10–₹30?
7. What would make you distrust the system?
8. Would you be comfortable sharing your hostel/block?
9. Would you prefer UPI or another payment method?
10. What security feature would make you comfortable?

The most important questions are:

```text
Would you let another verified student
collect your parcel?

AND

Would you pay them for doing it?
```

If students strongly accept both ideas, the core product hypothesis is validated.

---

# 📈 Success Metrics

## Usage

- Registered students
- Verified students
- Active helpers
- Parcels registered
- Pickup requests created
- Completed deliveries

## Reliability

- Successful delivery rate
- Cancellation rate
- Average pickup time
- Average delivery time

## Trust

- Average helper rating
- Repeat helpers
- Repeat recipients
- Dispute rate

## Incentive

- Average reward
- Total rewards recorded
- Average reward per parcel
- Helper acceptance rate

---

# ⚠️ Risks

## 1. Trust

Students may not trust another student with their parcel.

### Solution

- College verification
- Pickup PIN
- Delivery PIN
- Activity history
- Ratings
- Verified profiles

## 2. Parcel theft or loss

A helper could fail to deliver the parcel.

### Solution

- Secure pickup verification
- Secure delivery verification
- Handover event history
- Helper reputation
- Admin dispute handling

## 3. Privacy

Students may not want their location or phone number exposed.

### Solution

- No continuous GPS
- Voluntary availability
- Minimal profile information
- No public phone number

## 4. Cancellation

A helper may accept a request and waste time if the recipient cancels.

### Solution

Introduce cancellation rules and record cancellation behavior.

## 5. Fake Accounts

Someone could pretend to be a student.

### Solution

Use college email verification and registration-number validation.

## 6. Platform Abuse

Students could attempt to use the platform for prohibited or suspicious items.

### Solution

- Clear parcel policies
- Helper refusal capability
- Reporting
- Admin moderation

---

# 🧭 Design Principles

The application should follow these principles:

### Simple

The user should be able to create a pickup request within seconds.

### Secure

Every important parcel handover should be verifiable.

### Private

Users should only see the information they need.

### Transparent

Users should always know the parcel status.

### Lightweight

Avoid unnecessary GPS, maps, AI, and infrastructure.

### Scalable

The architecture should allow future campus logistics features without rebuilding the entire system.

---

# 🏁 Project Goal

The goal of Campus Parcel Assistance is not simply to build another parcel tracking application.

The goal is to create a **trusted peer-to-peer campus logistics network**.

The first problem being solved is:

> **"My parcel is at the Parcel Zone, but I'm at my hostel and don't want to travel all the way there."**

The first solution is:

```text
Recipient
   ↓
Pickup Request
   ↓
Verified Student Helper
   ↓
Secure Parcel Pickup
   ↓
Secure Delivery
   ↓
Reward
```

If this model proves successful, the same infrastructure can eventually support many other campus-to-campus delivery use cases.

---

# 📜 Project Vision

### From:

> "Find someone to bring my parcel."

### To:

> **"Get anything delivered across campus by a verified student already going your way."**

---

# 👨‍💻 Development Philosophy

The project should follow an incremental development approach.

```text
Problem Validation
       ↓
MVP
       ↓
Student Testing
       ↓
Security Improvements
       ↓
Payment Integration
       ↓
Geofencing / Smart Matching
       ↓
Campus Logistics
```

The project should avoid building advanced infrastructure before the core student-to-student parcel workflow has been validated.

---

# 📌 Summary

Campus Parcel Assistance is a campus-focused peer-to-peer delivery platform that allows verified students to help each other collect and deliver parcels from a centralized Parcel Zone.

The system combines:

- College identity verification
- Parcel registration
- Helper availability
- Destination-based matching
- Secure pickup verification
- Secure delivery verification
- Parcel tracking
- Reward recording
- Reputation
- Notifications
- Admin monitoring

while intentionally avoiding unnecessary complexity such as continuous GPS tracking, AI matching, payment wallets, and courier integrations in the initial version.

The core objective is simple:

```text
📦 Parcel arrives
       ↓
👨‍🎓 Student can't reach Parcel Zone
       ↓
📱 Student creates request
       ↓
🧑‍🎓 Verified helper accepts
       ↓
🔐 Pickup verified
       ↓
📦 Parcel collected
       ↓
🏠 Parcel delivered
       ↓
🔐 Delivery verified
       ↓
💰 Reward recorded
       ↓
⭐ Helper rated
```

**Campus Parcel Assistance — Making campus parcel pickup easier, safer, and more convenient through verified student collaboration.**


---

## Frontend landing page (current build)

The first frontend milestone is a responsive, animated Zonee marketing landing page. It uses the product context above, mock illustration/UI only, and an early-access form that does not submit to a backend. The loading screen, login, and other app pages are future steps.

### Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Create a production build with `npm run build` and run it with `npm start`.

### Frontend structure

- `app/page.tsx` — landing page sections and client-side interactions
- `app/globals.css` — responsive layout, design tokens, and motion styling
- `app/layout.tsx` — site metadata and shared document shell
- `data/site.ts` — editable landing page name, courier logo references, feature cards, and steps
- `public/partners/` — supplied courier logo assets used in the marquee
- `ZONEE_CONTEXT.md` — concise project context for future implementation work

### Design tokens and motion

The palette uses warm off-white `#F5F1E8`, ink `#0E0E10`, deep teal `#15594D`, vivid green `#86D400`, coral `#EE2349`, and sunflower `#F6B52A`, matching the supplied visual reference. Space Grotesk and DM Sans are the display and body font choices. GSAP with ScrollTrigger handles entrance reveals and subtle parallax, while Lenis smooths wheel and touch scrolling across the page and handles in-page anchor links. Its RAF runs on the GSAP ticker so ScrollTrigger stays synchronized; reduced-motion preferences disable smoothing. Reduced-motion preferences disable looping animation and smooth scrolling. The landing page includes a custom pointer follower on fine pointers and a stacked mobile navigation.

### Backend connection points for later

- College email, registration number, hostel/block, and role form → auth and early-access endpoint
- Parcel request cards and status steps → parcel/request APIs
- Helper availability and acceptance → availability and assignment APIs
- Handoffs and in-app messages → OTP verification, chat, and activity log services
- Reward notes, ratings, and FAQ → payments (external settlement only for V1), ratings, and content APIs
