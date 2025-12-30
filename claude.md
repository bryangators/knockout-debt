# Knockout Debt - Project Context

## Project Overview
Knockout Debt is a debt payoff application using the snowball method to help users systematically eliminate debt.

## Tech Stack

### Frontend
- **Framework**: Ionic React with TypeScript
- **Build Tool**: Vite
- **Mobile**: Capacitor (iOS, Android, Web)
- **Package Manager**: Bun

### Backend
- **Runtime**: Bun
- **Cloud**: AWS
- **Functions**: Lambda (Node.js 20.x)
- **API**: API Gateway (REST)
- **Database**: DynamoDB
- **Authentication**: AWS Cognito (Email/Password only)

## Project Structure
This is a monorepo using Bun workspaces:
- `app/` - Ionic React frontend
- `backend/` - AWS Lambda functions
- `shared/` - Shared TypeScript types and models

## Development Commands
```bash
bun install              # Install all dependencies
bun dev:app             # Run frontend dev server
bun dev:backend         # Run backend locally
bun build:app           # Build frontend
bun build:backend       # Build backend
```

## Authentication Strategy
- Email/Password authentication via AWS Cognito
- No social login (Google/Apple) for MVP

## Database Schema (DynamoDB)
- **Users Table**: User profiles
- **Debts Table**: User debts with GSI on userId
- **Payments Table**: Payment history with GSI on debtId and userId

## Key Features to Implement
1. User authentication (sign up, login, logout)
2. Debt tracking (add, edit, delete debts)
3. Payment recording
4. Snowball method calculation
5. Progress visualization
6. Payoff timeline

## Coding Preferences
- Use TypeScript for all code
- Follow AWS best practices for serverless
- Keep components simple and focused
- Avoid over-engineering
- Use shared types from `@knockout/shared` package
