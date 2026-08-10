# App Shell v0.1 Account Security Policy

Last updated: 2026-06-06

Scope: App Shell v0.1 account access, onboarding, and account-security gates. This is a code-backed local policy record, not public production smoke evidence.

## Policy Decisions

- Verified email: signup creates a session and issues an email verification token. Email verification is required before changing MFA settings and before onboarding can persist invite emails, but v0.1 does not block every authenticated route solely because `isEmailVerified` is false.
- MFA: MFA is user-preference driven for v0.1. Login challenges are required when `twoFactorAuth` is enabled for the user; otherwise password login can create a session. Authenticator setup, authenticator enable/disable, and recovery-code rotation require a verified email.
- Onboarding: onboarding state is a protected workspace policy signal. Registry and admin/control-plane APIs return `onboarding_required` for onboarding-gated sessions, while auth, verification, and onboarding routes remain available so users can complete setup.
- Fresh auth and step-up: v0.1 does not implement a separate session-age based fresh-auth window. Sensitive account mutations use current-password confirmation for password change, account deactivation, and account deletion. MFA management uses active session plus verified-email and code verification when enabling TOTP.

## Verification Map

- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/RegistrationService.kt` issues verification email during signup.
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/EmailVerificationService.kt` marks verified tokens as used and marks users email-verified.
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/AuthController.kt` challenges login only when user preferences enable `twoFactorAuth`, and requires current password for account-sensitive mutations.
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/MfaService.kt` requires verified email before MFA setup, enable, disable, and recovery-code rotation.
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionController.kt` exposes `isEmailVerified`, `onboardingStatus`, and MFA status from `/backend/session/check`.
- `apps/app-shell-next/src/app/api/registry/route.ts` and `apps/app-shell-next/src/app/api/admin/identity_route.ts` enforce `onboarding_required` for registry and admin/control-plane APIs.
- `apps/app-shell-next/src/app/components/OnboardingPage.tsx` disables security-step actions that need verified email until `isEmailVerified` is true.
