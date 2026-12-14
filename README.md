
# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React and Vite as part of the Credit Samadhaan assignment.

## Project Overview

This application calculates the monthly Equated Monthly Instalment (EMI), total interest payable, and total repayment amount based on the loan amount, annual interest rate, and loan tenure.

## Features

- Enter loan amount in Indian Rupees (₹).
- Enter annual interest rate.
- Enter loan tenure in months.
- Calculate monthly EMI.
- Display total interest payable.
- Display total repayment amount.
- Input validation for invalid values.
- Supports zero-interest loans.
- Responsive and user-friendly interface.

## Technologies Used

- React.js
- JavaScript
- HTML
- CSS
- Vite

## EMI Formula

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:

- P = Principal loan amount
- R = Monthly interest rate (Annual rate / 12 / 100)
- N = Loan tenure in months

For zero-interest loans:

EMI = Principal Amount / Number of Months

## Installation and Setup

1. Clone the repository:

   git clone https://github.com/sreekanthgente/credit-samadhaan-emi-calculator.git

2. Navigate to the project folder:

   cd credit-samadhaan-emi-calculator

3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

5. Open the local URL displayed in the terminal.

## Sample Calculation

| Input | Value |
|---|---:|
| Loan Amount | ₹5,00,000 |
| Annual Interest Rate | 9% |
| Loan Tenure | 60 Months |

### Expected Results

| Output | Value |
|---|---:|
| Monthly EMI | ₹10,379.18 |
| Total Interest | ₹1,22,750.66 |
| Total Payment | ₹6,22,750.66 |

## Author

Sreekanth Gente

GitHub: https://github.com/sreekanthgente
