# Fineos interview

## Prerequisites

- Node.js (v20 or higher)
- npm (v9 or higher)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## Interview Guidelines

- You are free to use the internet for research and documentation
- AI tools (ChatGPT, Copilot, etc.) are not allowed during this interview
- Use of component libraries such as Antd and MUI is allowed
- Time limit: 50 minutes

## Problem Statement

### Overview

You are building a UI for presenting transactions that have taken place over the last 30 days. The 30 days start on '2025-03-24'.

### Requirements

**Data Filtering:**
- Exclude transactions missing an amount
- Exclude transactions with a negative amount
- Exclude transactions that do not fall within the given date range
- For duplicate transaction IDs, use only the first transaction and exclude all others

**Transactions Table:**

Display all valid transactions in a table, sorted by transaction date. The table should include:
- Transaction ID
- Amount
- Details
- Transaction Date
- Full Name (firstName + lastName)

**Top Spenders Table:**

Display a separate table showing the users with the 3 largest total amounts spent. The table should include:
- User ID
- Full Name (firstName + lastName)
- Total Amount

### API

Mock API calls are available in [src/http-client.ts](src/http-client.ts):
- `getTransactions()` - Returns all transactions
- `getUsers()` - Returns all users
