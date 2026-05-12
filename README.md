# Bank Ledger API

A backend banking ledger system built with Node.js, Express, and MongoDB.  
This API supports secure user authentication, account management, inter-account fund transfers, and double-entry ledger bookkeeping.

The project follows core accounting principles by recording every transaction as paired debit and credit ledger entries.

---

# Features

- User registration and login
- JWT-based authentication
- Secure password hashing using bcrypt
- Logout with token blacklisting
- Create and manage bank accounts
- Transfer funds between accounts
- Double-entry ledger system
  - Debit entry
  - Credit entry
- Transaction history management
- Dynamic balance calculation using ledger entries
- System-generated initial fund transfer
- MongoDB database integration
- RESTful API architecture

---

# Tech Stack

## Backend

- Node.js
- Express.js

## Database

- MongoDB
- Mongoose

## Authentication & Security

- JWT (jsonwebtoken)
- bcryptjs
- cookie-parser

## Utilities

- dotenv
- nodemon

---

# Ledger System

Each transfer creates:

- One debit ledger entry
- One credit ledger entry

This ensures:

- transaction traceability
- balance consistency
- accounting accuracy

---

# Dynamic Balance Calculation

Account balances are not stored as hardcoded values in the database.

The balance of an account is calculated dynamically using ledger entries:

- Credit entries increase balance
- Debit entries decrease balance

The system computes the final balance by aggregating all ledger records associated with an account.

This approach ensures:

- Accounting consistency
- Accurate transaction history
- Auditability
- Elimination of balance desynchronization issues
