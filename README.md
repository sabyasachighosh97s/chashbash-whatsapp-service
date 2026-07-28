# ChashBash WhatsApp Integration Documentation

Developer: Sabyasachi Ghosh

Technology:

- React (Admin Panel)
- Node.js
- Express.js
- Axios
- Meta WhatsApp Cloud API

---

# 1. Project Objective

Create a WhatsApp Broadcast System where Admin can send WhatsApp messages to Farmers.

Admin can send messages

- All Farmers
- State Wise
- District Wise
- Subdivision Wise

---

# 2. Project Architecture

React Admin Panel

↓

Node.js Express Backend

↓

Company Backend API

↓

Farmer Data

↓

Meta WhatsApp Cloud API

↓

Farmer WhatsApp

---

# 3. API List

## API 1

GET /api/v1/locations/states

Purpose

Get all states.

Created By

Company Backend API

Integrated By

Node.js Backend (Wrapper API)

Called By

React Admin Panel

When Used

Page Load

Testing

Open State Dropdown

Expected Result

State List

---

## API 2

GET /api/v1/locations/districts

Purpose

Get Districts by State.

Created By

Company Backend API

Integrated By

Node.js Backend

Called By

React

When Used

After selecting State

Testing

Select State

Expected Result

District List

---

## API 3

GET /api/v1/locations/subdivisions

Purpose

Get Subdivision by District.

Created By

Company Backend API

Integrated By

Node.js Backend

Called By

React

When Used

After selecting District

Testing

Select District

Expected Result

Subdivision List

---

## API 4

POST /api/v1/whatsapp/broadcast

Purpose

Send WhatsApp Broadcast.

Created By

Node.js Backend

Called By

React Admin Panel

Uses

Meta WhatsApp Cloud API

When Used

After clicking Send Button

Testing

Postman

React UI

Expected Result

Message Sent Successfully

---

## Company Farmer API

Purpose

Get Farmer List

Created By

Company Backend Team

Used By

Node.js Backend

When Used

Before sending WhatsApp Message

Testing

Automatically Tested During Broadcast

---

## Meta WhatsApp Cloud API

Purpose

Send WhatsApp Message

Created By

Meta

Used By

Node.js Backend

When Used

During Broadcast

Testing

Automatic

Expected Result

Farmer Receives WhatsApp Message

---

# 4. Flow

React

↓

Broadcast API

↓

Node Backend

↓

Farmer API

↓

Farmer List

↓

Meta Cloud API

↓

Farmer WhatsApp

---

# 5. APIs We Created

Node.js APIs

GET /api/v1/locations/states

GET /api/v1/locations/districts

GET /api/v1/locations/subdivisions

POST /api/v1/whatsapp/broadcast

Note

Location APIs use Company Backend internally.

Broadcast API is fully developed by us.

---

# 6. API Testing

## Test 1

API

GET States

Purpose

Check State API.

Method

GET

Expected

All States should load.

Status

PASS

---

## Test 2

API

GET District

Purpose

Check District API.

Method

GET

Expected

District List

Status

PASS

---

## Test 3

API

GET Subdivision

Purpose

Check Subdivision API.

Method

GET

Expected

Subdivision List

Status

PASS

---

## Test 4

API

Broadcast ALL

Purpose

Send Message to All Farmers

Method

POST

Selection Type

ALL

Expected

All Farmers receive WhatsApp Message

Status

PASS

---

## Test 5

API

Broadcast State

Purpose

Send Message to One State

Expected

Only State Farmers receive Message

Status

PASS

---

## Test 6

Broadcast District

Purpose

District Broadcast

Expected

Only District Farmers receive Message

Status

PASS

---

## Test 7

Broadcast Subdivision

Purpose

Subdivision Broadcast

Expected

Only Selected Subdivision receives Message

Status

PASS

---

## Test 8

Invalid State

Purpose

Validation Test

Expected

Error Message

Status

PASS

---

## Test 9

Empty Payload

Purpose

Validation

Expected

400 Error

Status

PASS

---

## Test 10

Invalid Template

Purpose

Meta Validation

Expected

Meta Error

Status

PASS

---

# 7. Postman Testing

## States

Method

GET

URL

/api/v1/locations/states

Expected

State List

---

## District

Method

GET

URL

/api/v1/locations/districts?state_id=1

Expected

District List

---

## Subdivision

Method

GET

URL

/locations/subdivisions?district_id=1

Expected

Subdivision List

---

## Broadcast

Method

POST

URL

/api/v1/whatsapp/broadcast

Example Body

{
"selection_type":"ALL",
"template_name":"3p_direct_integration_test_template",
"language_code":"en_US",
"parameters":[]
}

Expected

Success Response

WhatsApp Delivered

---

# 8. React UI Testing

Open Application

↓

Select All Farmers

↓

Click Send

↓

Check WhatsApp

PASS

---

Open Application

↓

Location Wise

↓

State

↓

District

↓

Subdivision

↓

Send

↓

Check WhatsApp

PASS

---

# 9. Current Features

✔ Broadcast

✔ State Filter

✔ District Filter

✔ Subdivision Filter

✔ Admin Panel

✔ Meta Cloud API

✔ Company Backend Integration

✔ Location Integration

✔ Template Support

---

# 10. Pending Features

Image Message

PDF Message

Video Message

Document Message

Broadcast History

Delivery Status

Webhook

Two-way Chat

Read Status

Analytics Dashboard

---

# 11. localhost:5000

Meaning

Local Development Server

Created By

Node.js Express

Configured In

server.js

Example

app.listen(5000)

Purpose

Run Backend Locally

Production Example

https://api.chashbash.com

---

# 12. Frequently Asked Questions

Q. Who created Location APIs?

Answer

Company Backend Team.

We integrated them into our Node Backend.

---

Q. Who created Broadcast API?

Answer

Our Node.js Backend.

---

Q. Who sends WhatsApp Message?

Answer

Meta WhatsApp Cloud API.

---

Q. Who calls Broadcast API?

Answer

React Admin Panel.

---

Q. Why use Node Backend?

Answer

To connect React, Company Backend and Meta API securely.

---

Q. Why not call Meta API directly from React?

Answer

Access Token must remain secure.

Node Backend hides the token and handles business logic.

---

# 13. Project Status

Business Verification

In Progress

Broadcast

Completed

Admin UI

Completed

Location Filter

Completed

Meta Integration

Completed

Template

Completed

Two-way Chat

Pending

Media Support

Pending

Webhook

Pending

Production

Pending
