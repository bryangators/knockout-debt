# Knockout Debt

A debt payoff app using the snowball method to help users eliminate debt systematically.

## Tech Stack

### Frontend
- **Ionic React** - Cross-platform UI framework
- **Capacitor** - Native runtime (iOS, Android, Web)
- **Vite** - Build tool
- **TypeScript** - Type safety

### Backend
- **AWS Lambda** - Serverless functions
- **API Gateway** - REST API
- **DynamoDB** - NoSQL database
- **Cognito** - Authentication (Email/Password, Apple Sign-In, Google)
- **Bun** - Runtime and package manager

## Project Structure

```
knockout-debt/
├── app/                    # Ionic React frontend
│   ├── src/
│   └── package.json
├── backend/                # AWS serverless backend
│   ├── lambdas/
│   │   ├── auth/
│   │   ├── debts/
│   │   └── payments/
│   ├── infrastructure/    # AWS CDK/SAM
│   └── package.json
├── shared/                 # Shared TypeScript types
│   └── package.json
└── package.json           # Workspace root
```

## Prerequisites

- [Bun](https://bun.sh) - Install: `curl -fsSL https://bun.sh/install | bash` (macOS/Linux) or `powershell -c "irm bun.sh/install.ps1|iex"` (Windows)
- [AWS CLI](https://aws.amazon.com/cli/) - For backend deployment
- [Xcode](https://developer.apple.com/xcode/) - For iOS development (macOS only)
- [Android Studio](https://developer.android.com/studio) - For Android development

## Getting Started

### Install Dependencies

```bash
bun install
```

### Development

Run the frontend:
```bash
bun dev:app
```

Run the backend locally:
```bash
bun dev:backend
```

### Build

Build frontend:
```bash
bun build:app
```

Build backend:
```bash
bun build:backend
```

## Monorepo Workspaces

This project uses Bun workspaces to manage multiple packages:
- `@knockout/app` - Frontend application
- `@knockout/backend` - Backend Lambda functions
- `@knockout/shared` - Shared types and utilities

## Authentication Strategy

- Email/Password (Cognito)
- Apple Sign-In (Required for App Store)
- Google Sign-In (Optional)

## Next Steps

1. Install Bun if not already installed
2. Run `bun install` to install all dependencies
3. Set up AWS credentials for backend deployment
4. Configure Cognito for authentication
5. Start development with `bun dev:app`
