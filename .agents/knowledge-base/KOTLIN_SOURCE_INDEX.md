# Kotlin Source Index

_Auto-generated. 1549 `.kt` files across 12 service modules; 5573 top-level declarations indexed._

Regenerate with: `python3 scripts/gen-kotlin-index.py`. Source set = git-tracked + untracked-non-ignored `*.kt`, excluding `build/`, `generated/`, `node_modules/`, `.gradle/`, `.bun/`.

## Summary by service module

| Service module | Files |
| --- | ---: |
| [`App-Shell/app-shell`](#app-shellapp-shell) | 604 |
| [`chat/chat-gateway`](#chatchat-gateway) | 474 |
| [`creative/creative-service`](#creativecreative-service) | 84 |
| [`crm/crm-service`](#crmcrm-service) | 80 |
| [`project-management/project-mangement-service`](#project-managementproject-mangement-service) | 71 |
| [`App-Shell/model-management`](#app-shellmodel-management) | 48 |
| [`game/game-service`](#gamegame-service) | 43 |
| [`product/product-service`](#productproduct-service) | 43 |
| [`experience/experience-service`](#experienceexperience-service) | 33 |
| [`legal/legal-service`](#legallegal-service) | 29 |
| [`tech/tech-service`](#techtech-service) | 28 |
| [`customer-success/customer-success-service`](#customer-successcustomer-success-service) | 12 |

## App-Shell/app-shell

_604 files._

### `chat.gateway.access`

- [`AccessControlService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessControlService.kt) — class AccessControlService, class AccessContextException
- [`AccessModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessModels.kt) — fun defaultOrganizationPermissionsForRole, fun defaultWorkspacePermissionsForRole, fun defaultAgencyPermissionsForRole, fun agencyManagementPermissionsForRole, fun organizationRoleCatalog, fun workspaceRoleCatalog, class RoleCatalogEntry, class OrganizationMembershipSummary, … (+7)
- [`AccessRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessRepository.kt) — class AccessRepository, fun ResultSet
- [`SessionPermissionAccess.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/SessionPermissionAccess.kt) — fun AuthenticatedSession
- [`WorkspaceEntitlementService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/WorkspaceEntitlementService.kt) — class WorkspaceEntitlementService
- [`AccessControlServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/access/AccessControlServiceTest.kt) — class AccessControlServiceTest
- [`AccessModelsTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/access/AccessModelsTest.kt) — class AccessModelsTest
- [`WorkspaceEntitlementServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/access/WorkspaceEntitlementServiceTest.kt) — class WorkspaceEntitlementServiceTest

### `chat.gateway.agency`

- [`AgencyController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/agency/AgencyController.kt) — class AgencyController
- [`AgencyModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/agency/AgencyModels.kt) — class AgencyOverviewResponse, class AgencyChildAccountResponse, class AgencyMemberResponse, class AgencyInviteResponse, class AgencyChildAccessResponse, class AgencyChildAccessEntryResponse, class CreateAgencyChildRequest, class CreateAgencyInviteRequest, … (+4)
- [`AgencyRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/agency/AgencyRepository.kt) — class AgencyRepository, fun ResultSet
- [`AgencyService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/agency/AgencyService.kt) — class AgencyService
- [`AgencyServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/agency/AgencyServiceTest.kt) — class AgencyServiceTest

### `chat.gateway.appdomains`

- [`AppDomainApiModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/appdomains/AppDomainApiModels.kt) — class AppDomainContext, class AppDomainCapability, class AppDomainMetric, class AppDomainWorkflow, class AppDomainOverviewResponse, class AppDomainStatusResponse, class AppDomainCatalogResponse, class AppDomainCatalogEntry
- [`AppDomainApiService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/appdomains/AppDomainApiService.kt) — class AppDomainApiService, class AppDomainDefinition, fun capability, fun workflow, fun AuthenticatedSession, fun contextTone
- [`AppDomainCatalogController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/appdomains/AppDomainCatalogController.kt) — class AppDomainCatalogController
- [`AppDomainReadiness.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/appdomains/AppDomainReadiness.kt) — class AppDomainReadiness, class AppDomainDependencyReadiness, object AppDomainReadinessCatalog
- [`AppDomainApiServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/appdomains/AppDomainApiServiceTest.kt) — class AppDomainApiServiceTest

### `chat.gateway.architecture`

- [`AppShellRouteAuditTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/architecture/AppShellRouteAuditTest.kt) — class AppShellRouteAuditTest

### `chat.gateway.artifacts`

- [`ArtifactBlobStorage.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/artifacts/ArtifactBlobStorage.kt) — class ArtifactBlobReference, class ArtifactStorageConfiguration, interface ArtifactBlobStore, class LocalArtifactBlobStore
- [`ArtifactRedaction.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/artifacts/ArtifactRedaction.kt) — fun redactArtifactJsonContent, fun redactArtifactTextContent, fun redactJsonValue, fun String
- [`ArtifactRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/artifacts/ArtifactRepository.kt) — class ArtifactSave, class ArtifactRecord, interface ArtifactStore, class ArtifactRepository, fun ResultSet, fun java
- [`ArtifactStoreController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/artifacts/ArtifactStoreController.kt) — class ArtifactStoreController, fun ArtifactRecord, fun ServiceRunRecord, class ArtifactResolutionResponse, class ArtifactServiceRunResponse, class ArtifactSaveRequest, class ArtifactListResponse, class ArtifactResponse, … (+3)
- [`ArtifactBlobStorageTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/artifacts/ArtifactBlobStorageTest.kt) — class ArtifactBlobStorageTest
- [`ArtifactStoreControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/artifacts/ArtifactStoreControllerTest.kt) — class ArtifactStoreControllerTest
- [`ArtifactStoreTestSupport.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/artifacts/ArtifactStoreTestSupport.kt) — class InMemoryArtifactStore

### `chat.gateway.assets`

- [`AssetController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/assets/AssetController.kt) — class AssetController, class AssetUploadIntentCreateRequest, class AssetUploadIntentResponse, class AssetUploadCompleteRequest, class AssetUploadCompleteResponse, class AssetLifecycleTransitionRequest, class AssetRightsRequest, class AssetLifecycleTransitionResponse, … (+3)
- [`AssetLifecycleCleanupWorker.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/assets/AssetLifecycleCleanupWorker.kt) — class AssetLifecycleCleanupConfiguration, class AssetLifecycleCleanupWorker, fun AssetLifecycleCleanupResult
- [`AssetObjectStorage.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/assets/AssetObjectStorage.kt) — class AssetObjectReference, class AssetUploadTarget, class AssetObjectMetadata, class AssetObjectWriteRequest, interface AssetObjectStorageAdapter, class AssetObjectStorageConfiguration, class AssetObjectStorageAdapterFactory, class LocalAssetObjectStorageAdapter, … (+7)
- [`AssetRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/assets/AssetRepository.kt) — class AssetUploadIntentInsert, class AssetUploadIntentRecord, class AssetLifecycleRecord, class AssetLifecycleUpdate, class AssetDeliveryRecord, class AssetLifecycleCleanupResult, class AssetReviewQueueRecord, class AssetRepository, … (+4)
- [`AssetUploadSafetyService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/assets/AssetUploadSafetyService.kt) — class AssetMalwareScanResult, interface AssetMalwareScanner, class NoOpAssetMalwareScanner, class AssetUploadSafetyService
- [`AssetUploadService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/assets/AssetUploadService.kt) — class AssetUploadFailure, class AssetUploadService, class AssetScope, class NormalizedAssetUploadIntentCreateRequest, fun AuthenticatedSession, fun AssetUploadIntentCreateRequest, fun String, fun AssetUploadIntentRecord, … (+7)
- [`AssetVariantGenerator.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/assets/AssetVariantGenerator.kt) — class AssetVariantInsert, class AssetVariantSpec, object AssetVariantGenerator, class ImageVariantDimension, fun String
- [`AssetObjectStorageTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/assets/AssetObjectStorageTest.kt) — class AssetObjectStorageTest
- [`AssetRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/assets/AssetRepositoryTest.kt) — class AssetRepositoryTest
- [`AssetVariantGeneratorTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/assets/AssetVariantGeneratorTest.kt) — class AssetVariantGeneratorTest

### `chat.gateway.auth`

- [`AuthPublicFlowFailureContractTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/AuthPublicFlowFailureContractTest.kt) — class AuthPublicFlowFailureContractTest

### `chat.gateway.auth.login`

- [`AuthController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/AuthController.kt) — class AuthController
- [`AuthRateLimitException.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/AuthRateLimitException.kt) — class AuthRateLimitException
- [`AuthSecurityConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/AuthSecurityConfiguration.kt) — class AuthSecurityConfiguration
- [`AuthUserResponse.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/AuthUserResponse.kt) — class AuthUserResponse
- [`DevAdminAccountService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/DevAdminAccountService.kt) — class DevAdminAccountConfiguration, class DevAdminAccountService
- [`LoginAttemptThrottleRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/LoginAttemptThrottleRepository.kt) — class LoginAttemptThrottleRepository, class AuthThrottleFlow, class AuthThrottleKeyType, class AuthThrottleBucketRecord, class LoginAttemptRecord, fun ResultSet, fun java
- [`LoginAttemptThrottleService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/LoginAttemptThrottleService.kt) — class LoginAttemptThrottleService, class AuthThrottleKey
- [`LoginChallengeModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/LoginChallengeModels.kt) — class LoginChallengeRecord, class VerifyLoginCodeRequest
- [`LoginChallengeRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/LoginChallengeRepository.kt) — class LoginChallengeRepository, fun ResultSet, fun java
- [`LoginChallengeService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/LoginChallengeService.kt) — class LoginChallengeService
- [`LoginRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/LoginRequest.kt) — class LoginRequest
- [`LoginResponse.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/LoginResponse.kt) — class LoginResponse
- [`MfaEnrollmentLookup.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/MfaEnrollmentLookup.kt) — fun interface
- [`MfaModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/MfaModels.kt) — class MfaSettingsRecord, class TotpSetupResponse, class EnableTotpRequest, class RecoveryCodesResponse, class MfaStatusResponse
- [`MfaRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/MfaRepository.kt) — class MfaRepository
- [`MfaSecretBackfillStartupListener.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/MfaSecretBackfillStartupListener.kt) — class MfaSecretBackfillStartupListener
- [`MfaService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/MfaService.kt) — class MfaService
- [`PasswordPolicy.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/PasswordPolicy.kt) — object PasswordPolicy
- [`PasswordService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/PasswordService.kt) — class PasswordService
- [`UserRecord.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/UserRecord.kt) — class UserRecord
- [`UserRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/login/UserRepository.kt) — class UserRepository, class FullUserRow, class UserInsertRow, class UserProjection, class TableUserForUpdate
- [`LoginAttemptThrottleServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/login/LoginAttemptThrottleServiceTest.kt) — class LoginAttemptThrottleServiceTest, fun sha256
- [`MfaRepositorySecretEncryptionTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/login/MfaRepositorySecretEncryptionTest.kt) — class MfaRepositorySecretEncryptionTest
- [`PasswordPolicyTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/login/PasswordPolicyTest.kt) — class PasswordPolicyTest

### `chat.gateway.auth.registration`

- [`CreateProfileCommand.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/CreateProfileCommand.kt) — class CreateProfileCommand
- [`CreateUserCommand.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/CreateUserCommand.kt) — class CreateUserCommand
- [`DuplicateEmailException.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/DuplicateEmailException.kt) — class DuplicateEmailException
- [`RegistrationResult.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/RegistrationResult.kt) — class RegistrationResult
- [`RegistrationService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/RegistrationService.kt)
- [`SignupRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/SignupRequest.kt) — class SignupRequest
- [`SignupUserRolePolicy.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/registration/SignupUserRolePolicy.kt) — class SignupUserRolePolicy
- [`SignupUserRolePolicyTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/registration/SignupUserRolePolicyTest.kt) — class SignupUserRolePolicyTest

### `chat.gateway.auth.session`

- [`AccountSecurityService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/AccountSecurityService.kt) — class AccountSecurityService
- [`AuthAuditService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/AuthAuditService.kt) — class AuthAuditService
- [`AuthenticatedSession.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/AuthenticatedSession.kt) — class AuthenticatedSession, class TestAccountAdminAccessConfiguration, fun AuthenticatedSession
- [`AuthenticatedSessionRow.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/AuthenticatedSessionRow.kt) — class AuthenticatedSessionRow
- [`CreatedSession.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/CreatedSession.kt) — class CreatedSession
- [`SecurityNotificationService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SecurityNotificationService.kt) — class SecurityNotificationService
- [`SecuritySessionModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SecuritySessionModels.kt) — class SecuritySessionRecord, class SecuritySessionResponse, class SecurityOverviewResponse, class ChangePasswordRequest, class ConfirmPasswordRequest, class StepUpProof
- [`SessionAuthCache.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionAuthCache.kt) — class CachedAuthSession, class SessionAuthCache
- [`SessionAuthService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionAuthService.kt) — class SessionAuthService
- [`SessionCheckResponse.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionCheckResponse.kt) — class SessionCheckResponse
- [`SessionClientMetadata.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionClientMetadata.kt) — class SessionClientMetadata, fun buildSessionClientMetadata, fun normalizeMetadataValue, fun normalizeIpAddress, fun detectDeviceType, fun detectBrowserName, fun detectOsName
- [`SessionController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionController.kt) — class SessionController
- [`SessionCookieService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionCookieService.kt) — class SessionCookieService
- [`SessionEntity.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionEntity.kt) — class SessionEntity
- [`SessionInsertRow.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionInsertRow.kt) — class SessionInsertRow
- [`SessionLifecycleService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionLifecycleService.kt) — class SessionLifecycleService
- [`SessionLookupRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionLookupRepository.kt) — class SessionLookupRepository, class SessionRow, class UserRow, class SessionProjection, class SecuritySessionRow, class SessionContextUpdateRow
- [`SessionTokenHasher.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionTokenHasher.kt) — class SessionTokenHasher
- [`StepUpVerificationService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/StepUpVerificationService.kt) — fun interface, class UserAccountPasswordHashLookup, class StepUpVerificationService, class StepUpVerificationFactory
- [`AuthenticatedSessionTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/session/AuthenticatedSessionTest.kt) — class AuthenticatedSessionTest
- [`SecurityNotificationServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/session/SecurityNotificationServiceTest.kt) — class SecurityNotificationServiceTest, class SecurityNotificationRecordingMailService, class SecurityNotificationRecordingTemplateRenderer, class LoginAlertRenderRequest
- [`SessionCookieServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/session/SessionCookieServiceTest.kt) — class SessionCookieServiceTest, object SessionCookieServiceTestLegacyTokenFactory
- [`SessionLookupRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/session/SessionLookupRepositoryTest.kt) — class SessionLookupRepositoryTest
- [`StepUpVerificationServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/session/StepUpVerificationServiceTest.kt) — class StepUpVerificationServiceTest
- [`TestSessionAuthCache.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/session/TestSessionAuthCache.kt) — fun disabledSessionAuthCache

### `chat.gateway.auth.support`

- [`PostgresWithInstantEncoder.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/support/PostgresWithInstantEncoder.kt) — fun postgresWithInstantEncoder

### `chat.gateway.auth.verification`

- [`DevMailController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/DevMailController.kt) — class DevMailController
- [`DevSmsController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/DevSmsController.kt) — class DevSmsController
- [`EmailChangeController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/EmailChangeController.kt) — class EmailChangeController
- [`EmailChangeModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/EmailChangeModels.kt) — class EmailChangeRequest, class ConfirmEmailChangeRequest
- [`EmailChangeService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/EmailChangeService.kt) — interface EmailChangeUserStore, interface EmailChangeOperations, class EmailChangeService
- [`EmailChangeTokenRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/EmailChangeTokenRepository.kt) — interface EmailChangeTokenStore, class EmailChangeTokenRepository, class EmailChangeTokenRecord, class EmailChangeTokenRow, class EmailChangeTokenInsertRow, class EmailChangeTokenUpdateRow, class EmailChangeTokenUseRow, class EmailChangeTokenProjection
- [`EmailTemplateRenderer.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/EmailTemplateRenderer.kt) — interface EmailTemplateRenderer, class WeeklyReportMetric
- [`EmailVerificationController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/EmailVerificationController.kt) — class EmailVerificationController
- [`EmailVerificationOperations.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/EmailVerificationOperations.kt) — interface EmailVerificationOperations
- [`EmailVerificationService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/EmailVerificationService.kt) — class EmailVerificationService
- [`EmailVerificationTokenRecord.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/EmailVerificationTokenRecord.kt) — class EmailVerificationTokenRecord
- [`EmailVerificationTokenRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/EmailVerificationTokenRepository.kt) — class EmailVerificationTokenRepository, class EmailVerificationTokenRow, class EmailVerificationTokenInsertRow, class EmailVerificationTokenUpdateRow, class EmailVerificationTokenUseRow, class EmailVerificationTokenProjection
- [`InMemoryMailService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/InMemoryMailService.kt) — class InMemoryMailService
- [`InMemorySmsService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/InMemorySmsService.kt) — class InMemorySmsService
- [`MailConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/MailConfiguration.kt) — class MailConfiguration
- [`MailService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/MailService.kt) — interface MailService, class MailSendReceipt
- [`OutgoingMail.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/OutgoingMail.kt) — class OutgoingMail, class OutgoingMailAttachment
- [`OutgoingSms.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/OutgoingSms.kt) — class OutgoingSms
- [`PasswordResetModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/PasswordResetModels.kt) — class ForgotPasswordRequest, class ResetPasswordRequest
- [`PasswordResetService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/PasswordResetService.kt) — class PasswordResetService
- [`PasswordResetTokenRecord.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/PasswordResetTokenRecord.kt) — class PasswordResetTokenRecord
- [`PasswordResetTokenRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/PasswordResetTokenRepository.kt) — class PasswordResetTokenRepository, class PasswordResetTokenRow, class PasswordResetTokenInsertRow, class PasswordResetTokenUpdateRow, class PasswordResetTokenUseRow, class PasswordResetTokenProjection
- [`PhoneVerificationCodeRecord.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/PhoneVerificationCodeRecord.kt) — class PhoneVerificationCodeRecord
- [`PhoneVerificationCodeRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/PhoneVerificationCodeRepository.kt) — class PhoneVerificationCodeRepository, class PhoneVerificationCodeRow, class PhoneVerificationCodeInsertRow, class PhoneVerificationCodeUpdateRow, class PhoneVerificationCodeUseRow, class PhoneVerificationCodeAttemptRow, class PhoneVerificationCodeProjection
- [`PhoneVerificationConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/PhoneVerificationConfiguration.kt) — class PhoneVerificationConfiguration
- [`PhoneVerificationController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/PhoneVerificationController.kt) — class PhoneVerificationController
- [`PhoneVerificationOperations.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/PhoneVerificationOperations.kt) — class PhoneVerificationResult, interface PhoneVerificationOperations
- [`PhoneVerificationService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/PhoneVerificationService.kt) — interface PhoneVerificationCodeStore, interface PhoneUserStore, fun normalizeE164, class PhoneVerificationService
- [`ReactEmailRenderer.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/ReactEmailRenderer.kt) — class ReactEmailRenderer
- [`RenderedEmail.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/RenderedEmail.kt) — class RenderedEmail
- [`ResendConfirmationRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/ResendConfirmationRequest.kt) — class ResendConfirmationRequest
- [`SendPhoneCodeRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/SendPhoneCodeRequest.kt) — class SendPhoneCodeRequest
- [`SmsService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/SmsService.kt) — interface SmsService
- [`TransactionalEmailService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/TransactionalEmailService.kt) — class TransactionalEmailService
- [`VerifyEmailRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/VerifyEmailRequest.kt) — class VerifyEmailRequest
- [`VerifyEmailResponse.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/VerifyEmailResponse.kt) — class VerifyEmailResponse
- [`VerifyPhoneRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/VerifyPhoneRequest.kt) — class VerifyPhoneRequest
- [`VerifyPhoneResponse.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/verification/VerifyPhoneResponse.kt) — class VerifyPhoneResponse
- [`EmailChangeControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/verification/EmailChangeControllerTest.kt) — class EmailChangeControllerTest, class RecordingEmailChangeService
- [`EmailVerificationControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/verification/EmailVerificationControllerTest.kt) — class EmailVerificationControllerTest, class RecordingEmailVerificationService, class RecordingProfileOperations, fun profileResponse, fun sha256
- [`PhoneVerificationServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/verification/PhoneVerificationServiceTest.kt) — class PhoneVerificationServiceTest, class FakePhoneVerificationCodeStore, class FakePhoneUserStore, class CapturingSmsService
- [`TransactionalEmailServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/auth/verification/TransactionalEmailServiceTest.kt) — class TransactionalEmailServiceTest, class RecordingMailService, class RecordingTemplateRenderer, class ResetPasswordRenderRequest, class WelcomeRenderRequest, class WeeklyReportRenderRequest

### `chat.gateway.billing`

- [`OrganizationBillingController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/OrganizationBillingController.kt) — class OrganizationBillingController
- [`OrganizationBillingModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/OrganizationBillingModels.kt) — class OrganizationBillingOverviewResponse, class OrganizationPlanSummaryResponse, class OrganizationPaymentMethodResponse, class OrganizationBillingDetailsResponse, class OrganizationInvoiceResponse, class OrganizationUsageMetricResponse, class UpdateOrganizationBillingRequest, class OrganizationBillingRepairRequest, … (+7)
- [`OrganizationBillingRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/OrganizationBillingRepository.kt) — class OrganizationBillingRepository, fun ResultSet
- [`OrganizationBillingService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/OrganizationBillingService.kt) — class PlanDefinition, class PaidPlanPurchase, class OrganizationBillingService, fun UpdateOrganizationBillingRequest
- [`OrganizationSubscriptionRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/OrganizationSubscriptionRepository.kt) — class OrganizationSubscriptionRepository, fun ResultSet
- [`SubscriptionModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/billing/SubscriptionModels.kt) — class OrganizationSubscriptionRecord, class SubscriptionUpsertData, object SubscriptionStatus

### `chat.gateway.chat`

- [`JdbcFakes.kt`](../../services/App-Shell/app-shell/src/testFixtures/kotlin/chat/gateway/chat/JdbcFakes.kt) — class RecordingDataSource, class RecordingConnection, class RecordedStatement, fun emptyDataSource, fun resultSet, fun resultSetMetaData, fun databaseMetaData, fun defaultReturn, … (+2)

### `chat.gateway.companysettings`

- [`ClientEmailDomainController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/ClientEmailDomainController.kt) — class ClientEmailDomainController
- [`ClientEmailDomainModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/ClientEmailDomainModels.kt) — class ClientEmailDomainCreateRequest, class ClientEmailDomainDnsRecordsUpdateRequest, class ClientEmailDomainDnsRecordUpdate, class ClientEmailDomainResponse, class ClientEmailDomainDnsRecord, fun List, fun String
- [`ClientEmailDomainRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/ClientEmailDomainRepository.kt) — interface ClientEmailDomainStore, class ClientEmailDomainRepository, class ClientEmailDomainSnapshot, class ClientEmailDomainInboundOwner, fun ClientEmailDomainSnapshot, fun ResultSet, fun decodeDnsRecords, fun decodeRawMailgunResponse, … (+1)
- [`ClientEmailDomainService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/ClientEmailDomainService.kt) — class ClientEmailDomainService, class ClientEmailDomainInboundResolver, fun MailgunDomainDetails, fun MailgunDnsRecord, fun List, fun ClientEmailDomainSnapshot, fun ClientEmailDomainDnsRecord, fun String, … (+2)
- [`CloudflareForSaasConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CloudflareForSaasConfiguration.kt) — class CloudflareForSaasConfiguration
- [`CloudflareForSaasGateway.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CloudflareForSaasGateway.kt) — interface CloudflareForSaasGateway, class CloudflareForSaasHttpGateway
- [`CompanyCustomDomainController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CompanyCustomDomainController.kt) — class CompanyCustomDomainController
- [`CompanyCustomDomainModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CompanyCustomDomainModels.kt) — class CompanyCustomDomainProvisionRequest, class CompanyCustomDomainResponse, class CompanyCustomDomainOwnershipVerification, class CompanyCustomDomainOwnershipVerificationHttp, class CompanyCustomDomainValidationRecord, class CompanyCustomDomainDnsInstructions, class CompanyCustomDomainDnsRecordInstruction, class CompanyCustomDomainLandingPageBindingRequest, … (+15)
- [`CompanyCustomDomainRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CompanyCustomDomainRepository.kt) — interface CompanyCustomDomainStore, class CompanyCustomDomainRepository, class CompanyCustomDomainSnapshot, fun CompanyCustomDomainResponse, fun CompanyCustomDomainSnapshot, fun ResultSet, fun decodeDnsInstructions, fun decodeValidationRecords, … (+2)
- [`CompanyCustomDomainService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CompanyCustomDomainService.kt) — class CompanyCustomDomainService
- [`CompanySettingsController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CompanySettingsController.kt) — class CompanySettingsController
- [`CompanySettingsModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CompanySettingsModels.kt) — class CompanySettingsRequest, class CompanySettingsResponse, class CompanySettingsSlaProfile, fun CompanySettingsRequest, fun CompanySettingsData, class CompanySettingsData, fun String, fun Map
- [`CompanySettingsRecord.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CompanySettingsRecord.kt) — class CompanySettingsRecord
- [`CompanySettingsRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CompanySettingsRepository.kt) — class CompanySettingsRepository, fun ResultSet, fun decodeFeatureFlags
- [`CompanySettingsService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/CompanySettingsService.kt) — class CompanySettingsService, fun CompanySettingsData
- [`DomainManagementController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/DomainManagementController.kt) — class DomainManagementController
- [`DomainManagementModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/DomainManagementModels.kt) — class DomainManagementStatusResponse, class DomainManagementSummary, class DomainManagementReadinessCheck, class DomainManagementGuardrails, class DomainManagementLinks
- [`DomainManagementService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/companysettings/DomainManagementService.kt) — class DomainManagementService, fun CompanyCustomDomainResponse, fun ClientEmailDomainResponse, fun String
- [`ClientEmailDomainRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/companysettings/ClientEmailDomainRepositoryTest.kt) — class ClientEmailDomainRepositoryTest
- [`ClientEmailDomainServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/companysettings/ClientEmailDomainServiceTest.kt) — class ClientEmailDomainServiceTest, fun ownerSession, fun clientEmailDomainService, fun clientEmailSnapshot, fun emptyMailgunDomain, class RecordingMailgunDomainGateway, class InMemoryClientEmailDomainStore
- [`CompanyCustomDomainServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/companysettings/CompanyCustomDomainServiceTest.kt) — class CompanyCustomDomainServiceTest, fun previewService, class RecordingCloudflareForSaasGateway, class InMemoryCompanyCustomDomainStore
- [`CompanySettingsServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/companysettings/CompanySettingsServiceTest.kt) — class CompanySettingsServiceTest
- [`DomainManagementServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/companysettings/DomainManagementServiceTest.kt) — class DomainManagementServiceTest, fun previewServiceForDomainStatus, fun List, class DomainStatusCloudflareGateway, class DomainStatusMailgunGateway, class DomainStatusCustomDomainStore, class DomainStatusEmailDomainStore

### `chat.gateway.crm.admin`

- [`CrmPermissionsAdminController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/admin/CrmPermissionsAdminController.kt) — class CrmPermissionsAdminController

### `chat.gateway.crm.review`

- [`CrmReviewApplicationWriter.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/review/CrmReviewApplicationWriter.kt) — class CrmReviewApplicationWriteResult, class CrmReviewWriterTarget, class CrmReviewDealWriteOperation, class CrmReviewApplicationWriter
- [`CrmReviewQueueController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/review/CrmReviewQueueController.kt) — class CrmReviewQueueController, fun ServiceRunRecord, class CrmReviewQueueResponse, class CrmReviewItemResponse, class CrmReviewGroupResponse, class CrmReviewActionRequest, class CrmReviewActionResponse, class CrmReviewDecisionHistoryItem, … (+15)
- [`CrmReviewQueueControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/crm/review/CrmReviewQueueControllerTest.kt) — class CrmReviewQueueControllerTest

### `chat.gateway.events`

- [`NoOpPlatformEventPublisher.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/NoOpPlatformEventPublisher.kt) — class NoOpPlatformEventPublisher
- [`PlatformEventCatalog.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventCatalog.kt) — class PlatformEventLane, class PlatformEventOrigin, class PlatformEventRetentionClass, class PlatformEventPiiClass, class PlatformEventStatus, class PlatformEventMarketingMapping, class PlatformEventWorkflowEligibility, class PlatformEventAnalyticsEligibility, … (+4)
- [`PlatformEventConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventConfiguration.kt) — class PlatformEventConfiguration
- [`PlatformEventController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventController.kt) — class PlatformEventController
- [`PlatformEventDynamicWorkflow.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventDynamicWorkflow.kt) — class PlatformEventDynamicWorkflow
- [`PlatformEventLogRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventLogRepository.kt) — interface PlatformEventLogRepository, object DisabledPlatformEventLogRepository, class PlatformEventLogHealthSnapshot, class PlatformEventLogAppHealth, class PlatformEventLogEntry, class JdbcPlatformEventLogRepository
- [`PlatformEventModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventModels.kt) — class FrontendPlatformEventRequest, class PlatformEventAcceptedResponse, class PlatformEventStrategyResponse, class PlatformEventStrategyApp, class PlatformEventStrategyEvent, class PlatformEventHealthResponse, class PlatformEventRecentEventsResponse, class PlatformEventAcceptedHealth, … (+6)
- [`PlatformEventPublisher.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventPublisher.kt) — interface PlatformEventPublisher
- [`PlatformEventService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventService.kt) — class PlatformEventService
- [`PlatformEventServiceRunBridge.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventServiceRunBridge.kt) — class ServiceRunEventAction, class ServiceRunRecommendation, class PlatformEventServiceRunRouter, class PlatformEventServiceRunBridge, class PlatformEventServiceRunBridgeResult, class ServiceRunSourceEvent
- [`PlatformEventTemporalWorkflowRouter.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventTemporalWorkflowRouter.kt) — class TemporalWorkflowEventAction, class TemporalWorkflowRecommendation, class PlatformEventTemporalWorkflowRouter
- [`PlatformEventWorkflowCommandHandler.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventWorkflowCommandHandler.kt) — class PlatformEventWorkflowCommandHandler
- [`PlatformEventWorkflowOutboxBridge.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventWorkflowOutboxBridge.kt) — class PlatformEventWorkflowOutboxBridge, class PlatformEventWorkflowBridgeResult, class PlatformEventWorkflowCommandPayload, class PlatformEventWorkflowSourceEvent
- [`PlatformEventWorkflowRegistry.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventWorkflowRegistry.kt) — class PlatformEventWorkflowRoute, class PlatformEventWorkflowRegistry
- [`PlatformEventWorkflowWorkerModule.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventWorkflowWorkerModule.kt) — class PlatformEventWorkflowWorkerModule
- [`RedpandaPlatformEventPublisher.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/RedpandaPlatformEventPublisher.kt) — class RedpandaPlatformEventPublisher
- [`ServiceRunPlatformEventPublisher.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/ServiceRunPlatformEventPublisher.kt) — class ServiceRunPlatformEventPublisher
- [`PlatformEventCatalogTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/PlatformEventCatalogTest.kt) — class PlatformEventCatalogTest
- [`PlatformEventRecentScopeTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/PlatformEventRecentScopeTest.kt) — class PlatformEventRecentScopeTest
- [`PlatformEventServiceHealthTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/PlatformEventServiceHealthTest.kt) — class PlatformEventServiceHealthTest
- [`PlatformEventServiceRunBridgeTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/PlatformEventServiceRunBridgeTest.kt) — class PlatformEventServiceRunBridgeTest
- [`PlatformEventTemporalWorkflowRouterTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/PlatformEventTemporalWorkflowRouterTest.kt) — class PlatformEventTemporalWorkflowRouterTest
- [`PlatformEventWorkflowCommandHandlerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/PlatformEventWorkflowCommandHandlerTest.kt) — class PlatformEventWorkflowCommandHandlerTest, interface PlatformEventCommandTestWorkflow, class PlatformEventCommandTestWorkflowImpl
- [`PlatformEventWorkflowOutboxBridgeTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/PlatformEventWorkflowOutboxBridgeTest.kt) — class PlatformEventWorkflowOutboxBridgeTest
- [`PlatformEventWorkflowRegistryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/PlatformEventWorkflowRegistryTest.kt) — class PlatformEventWorkflowRegistryTest
- [`RecordingPlatformEventPublisher.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/RecordingPlatformEventPublisher.kt) — class RecordingPlatformEventPublisher
- [`ServiceRunPlatformEventPublisherTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/ServiceRunPlatformEventPublisherTest.kt) — class ServiceRunPlatformEventPublisherTest

### `chat.gateway.events.analytics`

- [`AnalyticsEventMapper.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/analytics/AnalyticsEventMapper.kt) — fun resolveDistinctId, fun occurredAtEpochSeconds, fun mapToPostHog, fun mapToMixpanel, fun mapToDatadog
- [`AnalyticsForwardingConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/analytics/AnalyticsForwardingConfiguration.kt) — class AnalyticsForwardingConfiguration
- [`AnalyticsForwardingModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/analytics/AnalyticsForwardingModels.kt) — class AnalyticsForwardingResult, class PlatformEventSinkHealth, class PostHogCaptureBody, class MixpanelTrackEvent, class DatadogLogEntry
- [`AnalyticsForwardingService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/analytics/AnalyticsForwardingService.kt) — class AnalyticsForwardingService

### `chat.gateway.events.conversions`

- [`ConversionEventMapper.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/conversions/ConversionEventMapper.kt) — fun mapPlatformEventToServerConversion, fun hashConversionValue, fun PlatformEventEnvelope, fun inferServerConversionName, fun String
- [`ConversionForwardingConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/conversions/ConversionForwardingConfiguration.kt) — class ConversionForwardingConfiguration
- [`ConversionForwardingModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/conversions/ConversionForwardingModels.kt) — class ServerConversionEvent, class ConversionForwardingResult, class GenericConversionForwardingBody, class MetaConversionsRequest, class MetaConversionEvent
- [`ConversionForwardingService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/conversions/ConversionForwardingService.kt) — class ConversionForwardingService
- [`ConversionEventMapperTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/events/conversions/ConversionEventMapperTest.kt) — class ConversionEventMapperTest

### `chat.gateway.finance`

- [`FinanceAccessPolicy.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceAccessPolicy.kt) — object FinanceAccessPolicy
- [`FinanceAccountingSupport.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceAccountingSupport.kt) — fun buildFinanceAccountingSummary, fun buildFinanceTrialBalance, fun buildFinanceAccountRollForward, fun FinanceChartAccount
- [`FinanceCardProviderWebhookNormalizer.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceCardProviderWebhookNormalizer.kt) — object FinanceCardProviderWebhookNormalizer
- [`FinanceCardRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceCardRepository.kt) — interface FinanceCardRepository, class FinanceScopedCard, class JdbcFinanceCardRepository, fun PreparedStatement, fun ResultSet, fun parseJsonArray, fun parseJsonObject, fun FinanceCardSpendControl, … (+2)
- [`FinanceCardWebhookVerifier.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceCardWebhookVerifier.kt) — object FinanceCardWebhookVerifier
- [`FinanceController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceController.kt) — class FinanceController
- [`FinanceIngestionConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceIngestionConfiguration.kt) — class FinanceIngestionConfiguration
- [`FinanceInvoicingController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceInvoicingController.kt) — class FinanceInvoicingController
- [`FinanceInvoicingModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceInvoicingModels.kt) — class FinanceInvoicesResponse, class FinanceInvoiceRecord, class FinanceReceivablesSummary, class FinanceBillsResponse, class FinanceBillRecord, class FinancePayablesSummary, class FinanceInvoicingLineItem, class FinanceInvoiceRow, … (+1)
- [`FinanceInvoicingReadRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceInvoicingReadRepository.kt) — interface FinanceInvoicingReadRepository, class JdbcFinanceInvoicingReadRepository, fun ResultSet
- [`FinanceInvoicingService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceInvoicingService.kt) — class FinanceInvoicingService, object FinanceInvoicingMath, object SeededFinanceInvoicingData
- [`FinanceMerchantDisputeRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantDisputeRepository.kt) — class FinanceMerchantDispute, class FinanceMerchantDisputeEvent, interface FinanceMerchantDisputeRepository, class JdbcFinanceMerchantDisputeRepository
- [`FinanceMerchantDisputeService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantDisputeService.kt) — fun isValidDisputeTransition, fun disputeStatusCategory, fun chargebackRatio, fun exceedsChargebackThreshold, class ChargebackRatioResult, class FinanceMerchantDisputeService
- [`FinanceMerchantFeeRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantFeeRepository.kt) — class FinanceMerchantFeeSchedule, class FinanceProviderCostRate, interface FinanceMerchantFeeRepository, class JdbcFinanceMerchantFeeRepository
- [`FinanceMerchantFeeService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantFeeService.kt) — class FeeComputation, class MarginComputation, fun percentOf, fun computeFee, fun computeProviderCost, fun computeMargin, class FinanceMerchantFeeService
- [`FinanceMerchantLedgerRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantLedgerRepository.kt) — class FinanceMerchantLedgerEntry, class FinanceMerchantBalance, class LedgerBalanceSum, fun computeMerchantBalance, interface FinanceMerchantLedgerRepository, class JdbcFinanceMerchantLedgerRepository
- [`FinanceMerchantLedgerService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantLedgerService.kt) — class LedgerEntryDraft, interface MerchantLedgerEvent, fun ledgerEntriesForEvent, class FinanceMerchantLedgerService, fun LedgerEntryDraft
- [`FinanceMerchantMoneyJdbcSupport.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantMoneyJdbcSupport.kt) — fun PreparedStatement, fun scopeByWorkspace, fun bindWorkspaceParam, fun ResultSet
- [`FinanceMerchantPayoutRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantPayoutRepository.kt) — class FinanceMerchantPayout, class FinanceMerchantPayoutEvent, class FinanceMerchantPayoutSettings, interface FinanceMerchantPayoutRepository, class JdbcFinanceMerchantPayoutRepository
- [`FinanceMerchantPayoutService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantPayoutService.kt) — fun isValidPayoutTransition, fun reserveHoldback, fun nextPayoutDue, fun weeklyAnchorDayOfWeek, class FinanceMerchantPayoutService
- [`FinanceMerchantRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantRepository.kt) — class FinanceMerchantScope, class FinanceMerchantProviderSync, interface FinanceMerchantRepository, class JdbcFinanceMerchantRepository
- [`FinanceMerchantRiskRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantRiskRepository.kt) — class FinanceMerchantRiskAlert, class MerchantChargeVelocity, class FinanceMerchantRiskAlertUpsert, interface FinanceMerchantRiskRepository, class JdbcFinanceMerchantRiskRepository
- [`FinanceMerchantRiskService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantRiskService.kt) — fun chargebackAlertSeverity, class MerchantVelocityAssessment, fun assessVelocity, fun safeRatio, class MerchantRiskEvaluation, class FinanceMerchantRiskService
- [`FinanceMerchantStripeWebhookController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantStripeWebhookController.kt) — class FinanceMerchantStripeWebhookController
- [`FinanceMerchantWebhookRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantWebhookRepository.kt) — class FinanceMerchantWebhookEvent, interface FinanceMerchantWebhookRepository, class JdbcFinanceMerchantWebhookRepository
- [`FinanceModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceModels.kt) — class FinanceOverviewResponse, class FinanceAccountsResponse, class FinanceCashFlowResponse, class FinanceVendorsResponse, class FinanceAccountingResponse, class FinanceAccountRollForwardResponse, class FinanceCloseResponse, class FinanceAdjustmentsResponse, … (+169)
- [`FinancePlanningController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinancePlanningController.kt) — class FinancePlanningController
- [`FinancePlanningModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinancePlanningModels.kt) — class FinancePlanningScenariosResponse, class FinancePlanningScenario, class FinancePlanningScenarioProjection, class FinancePlanningScenarioComparison, class FinancePlanningScenarioComparisonCell, class FinancePlanningVarianceResponse, class FinancePlanningVarianceSummary, class FinancePlanningVarianceLine, … (+2)
- [`FinancePlanningReadRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinancePlanningReadRepository.kt) — interface FinancePlanningReadRepository, class JdbcFinancePlanningReadRepository, fun ResultSet
- [`FinancePlanningService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinancePlanningService.kt) — class FinancePlanningService, object FinancePlanningMath, object SeededFinancePlanningData
- [`FinanceReadRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceReadRepository.kt) — interface FinanceReadRepository, class JdbcFinanceReadRepository, class FinanceSnapshotRow, class FinanceSnapshotMetadata, class FinanceClosePeriodRow, class FinanceCloseTaskRow, class FinanceAccountingAdjustmentRow, class FinanceBankReconciliationRow, … (+10)
- [`FinanceRuntimeConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceRuntimeConfiguration.kt) — class FinanceRuntimeConfiguration
- [`FinanceService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceService.kt) — fun resolveMerchantOnboardingStatusFromAccount, class FinanceService, class FinanceCsvPayload, fun buildCsv, fun String, class FinanceAccessDeniedException, class FinanceIntegrationDisabledException, class FinanceDataUnavailableException, … (+11)
- [`FinanceSettlementReconciliationRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceSettlementReconciliationRepository.kt) — class FinanceSettlementReconciliationRun, class FinanceSettlementReconciliationLine, class FinanceSettlementReconciliationRunDetail, interface FinanceSettlementReconciliationRepository, class JdbcFinanceSettlementReconciliationRepository
- [`FinanceSettlementReconciliationService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceSettlementReconciliationService.kt) — class SettlementReportRow, object ReconciliationOutcome, object ReconciliationStatus, class ReconciliationLine, class ReconciliationResult, class ReconKey, fun reconcileSettlement, class FinanceSettlementReconciliationService, … (+1)
- [`FinanceSnapshotIngestionOrchestrator.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceSnapshotIngestionOrchestrator.kt) — class FinanceSnapshotIngestionOrchestrator
- [`FinanceStripeWebhookVerifier.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceStripeWebhookVerifier.kt) — class FinanceStripeWebhookVerifier
- [`FinanceTaxRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceTaxRepository.kt) — interface FinanceTaxRepository, class FinanceTaxPersistenceSnapshot, class JdbcFinanceTaxRepository, fun workspaceScopedSql, fun sourceKind, fun stableUuid, fun PreparedStatement, fun List, … (+6)
- [`FinanceWriteRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceWriteRepository.kt) — interface FinanceWriteRepository, class JdbcFinanceWriteRepository, class StoredExpenseRow, class SnapshotMetrics, fun FinanceSnapshotUpsertRequest, fun deriveExpensePriority, fun buildWorkflowKey, fun PreparedStatement, … (+4)
- [`StripeConnectClient.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/StripeConnectClient.kt) — class StripeConnectAccount, class StripeConnectAccountLink, class StripeConnectClient, class FinanceStripeConnectException, fun connectedAccountRequestBody, fun accountLinkRequestBody, fun parseStripeConnectAccount
- [`StripeConnectConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/StripeConnectConfiguration.kt) — class StripeConnectConfiguration
- [`FinanceCardProviderWebhookNormalizerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceCardProviderWebhookNormalizerTest.kt) — class FinanceCardProviderWebhookNormalizerTest, object NoopFinanceReadRepository, object NoopFinanceWriteRepository
- [`FinanceControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceControllerTest.kt) — class FinanceControllerTest, fun controllerTestCard, object EmptyControllerFinanceReadRepository, object NoOpControllerFinanceWriteRepository, class ControllerFinanceCardRepository, fun testPlatformEventService, fun temporalConfiguration
- [`FinanceInvoicingServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceInvoicingServiceTest.kt) — class FinanceInvoicingServiceTest, object EmptyFinanceInvoicingReadRepository
- [`FinanceMerchantDisputeServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantDisputeServiceTest.kt) — class FinanceMerchantDisputeServiceTest
- [`FinanceMerchantFeeServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantFeeServiceTest.kt) — class FinanceMerchantFeeServiceTest
- [`FinanceMerchantLedgerRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantLedgerRepositoryTest.kt) — class FinanceMerchantLedgerRepositoryTest
- [`FinanceMerchantLedgerServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantLedgerServiceTest.kt) — class FinanceMerchantLedgerServiceTest
- [`FinanceMerchantMoneyServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantMoneyServiceTest.kt) — class FinanceMerchantMoneyServiceTest, class StubMerchantRepository, class InMemoryLedgerRepository, class InMemoryFeeRepository, class InMemoryPayoutRepository, class InMemoryDisputeRepository
- [`FinanceMerchantOnboardingServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantOnboardingServiceTest.kt) — class FinanceMerchantOnboardingServiceTest
- [`FinanceMerchantOnboardingTestSupport.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantOnboardingTestSupport.kt) — class FakeFinanceMerchantRepository, class StubStripeConnectClient, fun testStripeConnectConfiguration
- [`FinanceMerchantPayoutRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantPayoutRepositoryTest.kt) — class FinanceMerchantPayoutRepositoryTest
- [`FinanceMerchantPayoutServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantPayoutServiceTest.kt) — class FinanceMerchantPayoutServiceTest
- [`FinanceMerchantRiskRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantRiskRepositoryTest.kt) — class FinanceMerchantRiskRepositoryTest
- [`FinanceMerchantRiskServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantRiskServiceTest.kt) — class FinanceMerchantRiskServiceTest, class StubRiskRepository, class StubDisputeRepository, object NoopLedgerRepository
- [`FinanceMerchantServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantServiceTest.kt) — class FinanceMerchantServiceTest, class InMemoryFinanceMerchantRepository
- [`FinanceMerchantStripeWebhookControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceMerchantStripeWebhookControllerTest.kt) — class FinanceMerchantStripeWebhookControllerTest, class FakeWebhookRepository, class FakeLedgerRepository, class FakeDisputeRepository
- [`FinancePersonalTaxSchemaTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinancePersonalTaxSchemaTest.kt) — class FinancePersonalTaxSchemaTest
- [`FinancePlanningServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinancePlanningServiceTest.kt) — class FinancePlanningServiceTest, object EmptyFinancePlanningReadRepository
- [`FinanceRouteLoadAlertControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceRouteLoadAlertControllerTest.kt) — class FinanceRouteLoadAlertControllerTest, object RouteLoadEmptyFinanceReadRepository, object RouteLoadNoOpFinanceWriteRepository
- [`FinanceServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceServiceTest.kt) — class FinanceServiceTest, object EmptyFinanceReadRepository, class RecordingFinanceCardRepository, class RecordingFinanceTaxRepository, class RecordingFinanceWriteRepository
- [`FinanceSettlementReconciliationServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceSettlementReconciliationServiceTest.kt) — class FinanceSettlementReconciliationServiceTest
- [`FinanceStripeWebhookVerifierTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/FinanceStripeWebhookVerifierTest.kt) — class FinanceStripeWebhookVerifierTest
- [`JdbcFinanceCardRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/JdbcFinanceCardRepositoryTest.kt) — class JdbcFinanceCardRepositoryTest
- [`JdbcFinanceMerchantRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/JdbcFinanceMerchantRepositoryTest.kt) — class JdbcFinanceMerchantRepositoryTest
- [`JdbcFinancePlanningReadRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/JdbcFinancePlanningReadRepositoryTest.kt) — class JdbcFinancePlanningReadRepositoryTest
- [`JdbcFinanceReadRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/JdbcFinanceReadRepositoryTest.kt) — class JdbcFinanceReadRepositoryTest
- [`JdbcFinanceTaxRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/JdbcFinanceTaxRepositoryTest.kt) — class JdbcFinanceTaxRepositoryTest
- [`JdbcFinanceWriteRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/JdbcFinanceWriteRepositoryTest.kt) — class JdbcFinanceWriteRepositoryTest
- [`StripeConnectClientTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/StripeConnectClientTest.kt) — class StripeConnectClientTest

### `chat.gateway.finance.search`

- [`FinanceSearchController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/search/FinanceSearchController.kt) — class FinanceSearchController
- [`FinanceSearchModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/search/FinanceSearchModels.kt) — class FinanceSearchResultResponse
- [`FinanceSearchRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/search/FinanceSearchRepository.kt) — class FinanceSearchRepository
- [`FinanceSearchService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/search/FinanceSearchService.kt) — class FinanceSearchService
- [`FinanceSearchRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/finance/search/FinanceSearchRepositoryTest.kt) — class FinanceSearchRepositoryTest

### `chat.gateway.forms`

- [`CrmFormsController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/forms/CrmFormsController.kt) — class CrmFormsController
- [`CrmFormsModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/forms/CrmFormsModels.kt) — class CrmFormFieldDefinitionRequest, class CrmFormSurveyUpsertRequest, class CrmFormSurveyStatusUpdateRequest, class CrmFormSurveyMutationResponse
- [`CrmFormsRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/forms/CrmFormsRepository.kt) — interface CrmFormsRepository, class JdbcCrmFormsRepository, fun scopeClause, fun bindOrganizationScope
- [`CrmFormsService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/forms/CrmFormsService.kt) — class CrmFormsService, class CrmFormsAccessDeniedException, class CrmFormsDataUnavailableException
- [`CrmFormsServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/forms/CrmFormsServiceTest.kt) — class CrmFormsServiceTest, class RecordingCrmFormsRepository

### `chat.gateway.frontend`

- [`AuthorizeNetWebhookController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/AuthorizeNetWebhookController.kt) — class AuthorizeNetWebhookController
- [`BookingController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/BookingController.kt) — class BookingController
- [`BookingSchedule.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/BookingSchedule.kt) — object BookingSchedule
- [`BookingScheduleConfigRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/BookingScheduleConfigRepository.kt) — class BookingScheduleConfigRepository
- [`BookingTenant.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/BookingTenant.kt) — class BookingScheduleConfig, class BookingTenant, object BookingTenants
- [`ContactInquiryController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/ContactInquiryController.kt) — class ContactInquiryController
- [`ContactInquiryModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/ContactInquiryModels.kt) — class ContactInquiryRequest, class ContactInquiryCreateCommand, class ContactInquiryResponse
- [`ContactInquiryRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/ContactInquiryRepository.kt) — class ContactInquiryRepository
- [`ContactInquiryService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/ContactInquiryService.kt) — class ContactInquiryService
- [`CrmBookingManagementController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/CrmBookingManagementController.kt) — class CrmBookingManagementController
- [`CrmBookingManagementModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/CrmBookingManagementModels.kt) — class BookingScheduleConfigPayload, class BookingScheduleConfigResponse, class BookingOverridePayload, class BookingOverrideResponse, class BookingOverrideListResponse, class ManagedBookingResponse, class ManagedBookingListResponse, class RescheduleBookingRequest
- [`CrmBookingManagementService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/CrmBookingManagementService.kt) — class CrmBookingManagementService
- [`EffectiveBookingSchedule.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/EffectiveBookingSchedule.kt) — class OverrideKind, class BookingScheduleOverride, object EffectiveBookingSchedule
- [`FrontEndPreviewController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/FrontEndPreviewController.kt) — class FrontEndPreviewController
- [`FrontEndPreviewModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/FrontEndPreviewModels.kt) — class FrontEndPreviewWriteRequest, class FrontEndPreviewResponse, class FrontEndPublishedPreviewResponse, class FrontEndPreviewMutationResponse, class FrontEndTemplateExampleResponse
- [`FrontEndPreviewRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/FrontEndPreviewRepository.kt) — class FrontEndPreviewRepository, fun generateShareToken, fun requireOrganizationId, fun parsePreviewId, fun String, fun ResultSet, fun sanitizePublicAssets, fun sanitizePublicAsset, … (+5)
- [`FrontEndPreviewService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/FrontEndPreviewService.kt) — class FrontEndPreviewService
- [`LeadCaravanBookingController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanBookingController.kt) — class LeadCaravanBookingController
- [`LeadCaravanBookingModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanBookingModels.kt) — class LeadCaravanBookingRequest, class LeadCaravanBookingCreateCommand, class LeadCaravanAvailabilitySlot, class LeadCaravanAvailabilityResponse, class LeadCaravanBookingResponse, class LeadCaravanSlotUnavailableException
- [`LeadCaravanBookingRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanBookingRepository.kt) — class LeadCaravanBookingRepository, class ManagedBookingRow
- [`LeadCaravanBookingService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanBookingService.kt) — class LeadCaravanBookingService
- [`LeadCaravanCareersController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanCareersController.kt) — class LeadCaravanCareersController
- [`LeadCaravanCareersModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanCareersModels.kt) — class LeadCaravanJobApplicationRequest, class LeadCaravanJobApplicationCreateCommand, class LeadCaravanJobApplicationResponse
- [`LeadCaravanCareersRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanCareersRepository.kt) — class LeadCaravanCareersRepository
- [`LeadCaravanCareersService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanCareersService.kt) — class LeadCaravanCareersService
- [`LeadCaravanCrmForwarder.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanCrmForwarder.kt) — class LeadCaravanCrmForwarder, class CrmTenantContext
- [`LeadCaravanEstimateService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanEstimateService.kt) — class LeadCaravanEstimateService
- [`LeadCaravanExpr.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanExpr.kt) — object LeadCaravanExpr
- [`LeadCaravanFinanceForwarder.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanFinanceForwarder.kt) — class LeadCaravanFinanceForwarder
- [`LeadCaravanHiringForwarder.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanHiringForwarder.kt) — class LeadCaravanHiringForwarder
- [`LeadCaravanInquiryController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanInquiryController.kt) — class LeadCaravanInquiryController
- [`LeadCaravanInquiryModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanInquiryModels.kt) — class LeadCaravanInquiryRequest, class LeadCaravanInquiryCreateCommand, class LeadCaravanInquiryResponse
- [`LeadCaravanInquiryRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanInquiryRepository.kt) — class LeadCaravanInquiryRepository
- [`LeadCaravanInquiryService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanInquiryService.kt) — class LeadCaravanInquiryService
- [`LeadCaravanModuleCatalog.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanModuleCatalog.kt) — class LeadCaravanModuleCatalog
- [`LeadCaravanModuleController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanModuleController.kt) — class LeadCaravanModuleController
- [`LeadCaravanModuleModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanModuleModels.kt) — class LeadCaravanQuizConfigDoc, class LeadCaravanQuizStepDoc, class LeadCaravanQuizOptionDoc, class LeadCaravanQuizResultDoc, class LeadCaravanEstimateConfigDoc, class LeadCaravanEstimateInputDoc, class LeadCaravanEstimateOptionDoc, class LeadCaravanEstimateOutputDoc, … (+6)
- [`LeadCaravanModuleScoring.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanModuleScoring.kt) — object LeadCaravanModuleScoring
- [`LeadCaravanModuleValidation.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanModuleValidation.kt) — object LeadCaravanModuleValidation
- [`LeadCaravanNicheCatalogController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanNicheCatalogController.kt) — class LeadCaravanNicheCatalogController
- [`LeadCaravanNicheCatalogModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanNicheCatalogModels.kt) — class LeadCaravanNicheSummary, class LeadCaravanNicheField, class LeadCaravanNicheListResponse, class LeadCaravanNicheFieldsResponse, class LeadCaravanCustomPropertySettings, class LeadCaravanFormConfigDoc, class LeadCaravanFormVariantDoc, class LeadCaravanFormFieldDoc, … (+1)
- [`LeadCaravanNicheCatalogRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanNicheCatalogRepository.kt) — class LeadCaravanNicheCatalogRepository
- [`LeadCaravanPaymentCatalog.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanPaymentCatalog.kt) — class LeadCaravanPaymentTier, class ResolvedLeadCaravanAmount, object LeadCaravanPaymentCatalog
- [`LeadCaravanPaymentController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanPaymentController.kt) — class LeadCaravanPaymentController
- [`LeadCaravanPaymentModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanPaymentModels.kt) — class LeadCaravanChargeRequest, class LeadCaravanChargeResponse, class LeadCaravanPaymentConfigResponse, class LeadCaravanSquareClientConfig, class LeadCaravanAuthorizeNetClientConfig, class LeadCaravanNmiClientConfig, class LeadCaravanTestConfig, class LeadCaravanDigitalConfig, … (+6)
- [`LeadCaravanPaymentProviderConfig.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanPaymentProviderConfig.kt) — class LeadCaravanPaymentProvider, class LeadCaravanPaymentProviderConfig
- [`LeadCaravanPaymentRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanPaymentRepository.kt) — class LeadCaravanPaymentRepository
- [`LeadCaravanPaymentService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanPaymentService.kt) — class LeadCaravanPaymentService
- [`LeadCaravanQuizService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanQuizService.kt) — class LeadCaravanQuizService
- [`LeadCaravanSiteContentController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanSiteContentController.kt) — class LeadCaravanSiteContentController
- [`LeadCaravanSiteContentModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanSiteContentModels.kt) — class LeadCaravanSiteContentResponse, class LeadCaravanSiteContentUpdateRequest
- [`LeadCaravanSiteContentRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanSiteContentRepository.kt) — class SiteContentRecord, class LeadCaravanSiteContentRepository
- [`LeadCaravanSiteContentService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanSiteContentService.kt) — class LeadCaravanSiteContentService
- [`LeadCaravanTenant.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanTenant.kt) — object LeadCaravanTenant
- [`SitePaymentProviderModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/SitePaymentProviderModels.kt) — class SitePaymentProvidersResponse, class SitePaymentProviderView, class UpdateSitePaymentProviderRequest, class UpdateSitePaymentProviderResponse
- [`SitePaymentProviderRegistry.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/SitePaymentProviderRegistry.kt) — class SitePaymentProviderDefinition, object SitePaymentProviderRegistry
- [`SitePaymentProviderService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/SitePaymentProviderService.kt) — class SitePaymentProviderService
- [`SitePaymentProviderSettingsRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/SitePaymentProviderSettingsRepository.kt) — class SitePaymentProviderSettingRecord, class SitePaymentProviderSettingsRepository
- [`SitePaymentProvidersController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/SitePaymentProvidersController.kt) — class SitePaymentProvidersController
- [`SquareWebhookController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/SquareWebhookController.kt) — class SquareWebhookController
- [`BookingManagementRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/BookingManagementRepositoryTest.kt) — class BookingManagementRepositoryTest
- [`BookingScheduleTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/BookingScheduleTest.kt) — class BookingScheduleTest
- [`CrmBookingManagementControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/CrmBookingManagementControllerTest.kt) — class CrmBookingManagementControllerTest
- [`EffectiveBookingScheduleTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/EffectiveBookingScheduleTest.kt) — class EffectiveBookingScheduleTest
- [`FrontEndPreviewRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/FrontEndPreviewRepositoryTest.kt) — class FrontEndPreviewRepositoryTest
- [`LeadCaravanAuthorizeNetWebhookTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/LeadCaravanAuthorizeNetWebhookTest.kt) — class LeadCaravanAuthorizeNetWebhookTest
- [`LeadCaravanBookingRepositoryTenantTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/LeadCaravanBookingRepositoryTenantTest.kt) — class LeadCaravanBookingRepositoryTenantTest
- [`LeadCaravanCrmForwarderTenantTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/LeadCaravanCrmForwarderTenantTest.kt) — class LeadCaravanCrmForwarderTenantTest
- [`LeadCaravanExprTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/LeadCaravanExprTest.kt) — class LeadCaravanExprTest
- [`LeadCaravanModuleCatalogTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/LeadCaravanModuleCatalogTest.kt) — class LeadCaravanModuleCatalogTest
- [`LeadCaravanModuleScoringTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/LeadCaravanModuleScoringTest.kt) — class LeadCaravanModuleScoringTest
- [`LeadCaravanPaymentCatalogTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/LeadCaravanPaymentCatalogTest.kt) — class LeadCaravanPaymentCatalogTest
- [`LeadCaravanPaymentProviderConfigTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/LeadCaravanPaymentProviderConfigTest.kt) — class LeadCaravanPaymentProviderConfigTest
- [`LeadCaravanPaymentServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/LeadCaravanPaymentServiceTest.kt) — class LeadCaravanPaymentServiceTest
- [`LeadCaravanSiteContentServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/LeadCaravanSiteContentServiceTest.kt) — class LeadCaravanSiteContentServiceTest
- [`SitePaymentProviderServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/SitePaymentProviderServiceTest.kt) — class SitePaymentProviderServiceTest

### `chat.gateway.http.api`

- [`ApiErrorResponse.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/api/ApiErrorResponse.kt) — class ApiErrorResponse
- [`ApiExceptionHandlers.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/api/ApiExceptionHandlers.kt) — class ApiHttpExceptionHandler, class ApiValidationExceptionHandler, class ApiRuntimeExceptionHandler
- [`ApiHttpException.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/api/ApiHttpException.kt) — class ApiHttpException, class ApiBadRequestException, class ApiConflictException, class ApiForbiddenException, class ApiNotFoundException, class ApiUnauthorizedException, class ApiStepUpRequiredException, class ApiTooManyRequestsException, … (+1)
- [`ApiRuntimeExceptionHandlerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/http/api/ApiRuntimeExceptionHandlerTest.kt) — class ApiRuntimeExceptionHandlerTest

### `chat.gateway.http.auth`

- [`AuthenticatedSessionResolver.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/auth/AuthenticatedSessionResolver.kt) — interface AuthenticatedSessionProvider, class AuthenticatedSessionResolver
- [`SessionTokenValue.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/auth/SessionTokenValue.kt) — class SessionTokenValue
- [`SessionTokenValueBinder.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/auth/SessionTokenValueBinder.kt) — class SessionTokenValueBinder

### `chat.gateway.http.clientip`

- [`ClientAddressResolver.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/clientip/ClientAddressResolver.kt) — class ClientAddressResolver

### `chat.gateway.http.context`

- [`RequestContextFilter.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/context/RequestContextFilter.kt) — class RequestContextFilter

### `chat.gateway.http.csrf`

- [`CsrfBlockedRequestTracker.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/csrf/CsrfBlockedRequestTracker.kt) — interface CsrfBlockedRequestTracker, class PlatformEventCsrfBlockedRequestTracker
- [`CsrfProtectionConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionConfiguration.kt) — class CsrfProtectionConfiguration, fun normalizeOrigin
- [`CsrfProtectionFilter.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionFilter.kt) — class CsrfProtectionFilter
- [`CsrfProtectionFilterTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/http/csrf/CsrfProtectionFilterTest.kt) — class CsrfProtectionFilterTest
- [`TestCsrfBlockedRequestTracker.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/http/csrf/TestCsrfBlockedRequestTracker.kt) — object TestCsrfBlockedRequestTracker

### `chat.gateway.http.ratelimit`

- [`ApiRateLimitAlertConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/ratelimit/ApiRateLimitAlertConfiguration.kt) — class ApiRateLimitAlertConfiguration
- [`ApiRateLimitAlertService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/ratelimit/ApiRateLimitAlertService.kt) — class ApiRateLimitAlertService
- [`ApiRateLimitConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/ratelimit/ApiRateLimitConfiguration.kt) — class ApiRateLimitConfiguration, class ApiRateLimitConfigurationFactory
- [`ApiRateLimitFilter.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/ratelimit/ApiRateLimitFilter.kt) — class ApiRateLimitFilter
- [`ApiRateLimitPolicyRegistry.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/ratelimit/ApiRateLimitPolicyRegistry.kt) — class ApiRateLimitTier, class ApiRateLimitPolicy, class ApiRateLimitPolicyRegistry
- [`ApiRateLimiter.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/ratelimit/ApiRateLimiter.kt) — class ApiRateLimitDecision, class ApiRateLimiter
- [`RateLimitStore.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/ratelimit/RateLimitStore.kt) — class RateLimitStoreResult, interface RateLimitStore, class RateLimitStoreUnavailableException, class InMemoryRateLimitStore, class RedisRateLimitStore
- [`ApiRateLimitAlertServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/http/ratelimit/ApiRateLimitAlertServiceTest.kt) — class ApiRateLimitAlertServiceTest, class RecordingPlatformEventPublisher, class PublishedEvent
- [`ApiRateLimitFilterTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/http/ratelimit/ApiRateLimitFilterTest.kt) — class ApiRateLimitFilterTest, class UnavailableRateLimitStore, class TestPlatformEventPublisher
- [`ApiRateLimitPolicyRegistryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/http/ratelimit/ApiRateLimitPolicyRegistryTest.kt) — class ApiRateLimitPolicyRegistryTest
- [`TestMutableClock.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/http/ratelimit/TestMutableClock.kt) — class MutableClock

### `chat.gateway.integrations.airtable`

- [`AirtableJsonSupport.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/airtable/AirtableJsonSupport.kt) — class AirtableJsonSupport

### `chat.gateway.integrations.airtable.frontend`

- [`AirtableCrmFrontendAccessService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendAccessService.kt) — class AirtableCrmFrontendAccessService, class AirtableCrmFrontendAccessDeniedException
- [`AppShellFrontendTestFixtures.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AppShellFrontendTestFixtures.kt) — fun testJsonSupport, fun crmSession

### `chat.gateway.integrations.authorizenet`

- [`LeadCaravanAuthorizeNetApiClient.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/authorizenet/LeadCaravanAuthorizeNetApiClient.kt) — class AuthorizeNetTransactionResult, class AuthorizeNetParsedResponse, class LeadCaravanAuthorizeNetApiClient
- [`LeadCaravanAuthorizeNetConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/authorizenet/LeadCaravanAuthorizeNetConfiguration.kt) — class LeadCaravanAuthorizeNetConfiguration
- [`LeadCaravanAuthorizeNetWebhookVerifier.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/authorizenet/LeadCaravanAuthorizeNetWebhookVerifier.kt) — object LeadCaravanAuthorizeNetWebhookVerifier
- [`LeadCaravanAuthorizeNetApiClientTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/integrations/authorizenet/LeadCaravanAuthorizeNetApiClientTest.kt) — class LeadCaravanAuthorizeNetApiClientTest

### `chat.gateway.integrations.conversions`

- [`ConversionModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/conversions/ConversionModels.kt) — class ConversionType, class ServerConversionEvent, object ConversionPayloads
- [`ConversionsApiConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/conversions/ConversionsApiConfiguration.kt) — class ConversionsApiConfiguration
- [`PiiHasher.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/conversions/PiiHasher.kt) — object PiiHasher
- [`ServerSideConversionEmitter.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/conversions/ServerSideConversionEmitter.kt) — class ServerSideConversionEmitter
- [`ConversionPayloadsTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/integrations/conversions/ConversionPayloadsTest.kt) — class ConversionPayloadsTest

### `chat.gateway.integrations.health`

- [`IntegrationHealthController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/health/IntegrationHealthController.kt) — class IntegrationHealthController, class IntegrationReadinessTier, class IntegrationHealthCheckType, class IntegrationHealthCheckStatus, class IntegrationHealthProvider, class IntegrationHealthCheck, class IntegrationHealthRegistry, class IntegrationHealthDefinition, … (+5)
- [`IntegrationProviderFreshnessCursorRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/health/IntegrationProviderFreshnessCursorRepository.kt) — class IntegrationProviderFreshnessCursor, class IntegrationProviderFreshnessCursorSave, interface IntegrationProviderFreshnessCursorStore, class IntegrationProviderFreshnessCursorRepository, fun ResultSet, fun java
- [`IntegrationHealthControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/integrations/health/IntegrationHealthControllerTest.kt) — class IntegrationHealthControllerTest

### `chat.gateway.integrations.mailgun`

- [`MailgunConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunConfiguration.kt) — class MailgunConfiguration
- [`MailgunDirectSendService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunDirectSendService.kt) — class MailgunSendResult, class MailgunDirectSendService, fun String
- [`MailgunDomainGateway.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunDomainGateway.kt) — class MailgunDomainDetails, class MailgunDnsRecord, class MailgunInboundRouteResult, interface MailgunDomainGateway, class MailgunHttpDomainGateway, fun parseMailgunDomainDetails, fun recordsFrom, fun Map, … (+7)
- [`MailgunMailService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunMailService.kt) — class MailgunMailService
- [`MailgunDirectSendServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/integrations/mailgun/MailgunDirectSendServiceTest.kt) — class MailgunDirectSendServiceTest
- [`MailgunDomainGatewayTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/integrations/mailgun/MailgunDomainGatewayTest.kt) — class MailgunDomainGatewayTest

### `chat.gateway.integrations.nmi`

- [`NmiApiClient.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/nmi/NmiApiClient.kt) — class NmiSaleResult, class NmiParsedResponse, class NmiApiClient
- [`NmiConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/nmi/NmiConfiguration.kt) — class NmiConfiguration
- [`NmiApiClientTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/integrations/nmi/NmiApiClientTest.kt) — class NmiApiClientTest

### `chat.gateway.integrations.square`

- [`SquareApiClient.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/square/SquareApiClient.kt) — class SquareCreatePaymentResult, class SquareApiClient
- [`SquareConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/square/SquareConfiguration.kt) — class SquareConfiguration
- [`SquareWebhookVerifier.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/square/SquareWebhookVerifier.kt) — object SquareWebhookVerifier
- [`SquareWebhookVerifierTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/integrations/square/SquareWebhookVerifierTest.kt) — class SquareWebhookVerifierTest

### `chat.gateway.integrations.twilio`

- [`TwilioSmsConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/twilio/TwilioSmsConfiguration.kt) — class TwilioSmsConfiguration
- [`TwilioSmsService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/twilio/TwilioSmsService.kt) — class TwilioSmsService

### `chat.gateway.marketing`

- [`MarketingBlogPostRegistry.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/marketing/MarketingBlogPostRegistry.kt) — class MarketingBlogPostRegistry
- [`MarketingCareersRegistry.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/marketing/MarketingCareersRegistry.kt) — class MarketingCareersRegistry, class JobOpeningSummary, class JobOpeningDetail
- [`MarketingContentController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/marketing/MarketingContentController.kt) — class MarketingContentController
- [`MarketingContentRegistry.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/marketing/MarketingContentRegistry.kt) — class MarketingContentRegistry, fun slugify, class ChangelogRelease, class ChangelogChange, class PressContent, class PressRelease, class PressCoverage, class PressAsset, … (+2)
- [`MarketingContentControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/marketing/MarketingContentControllerTest.kt) — class MarketingContentControllerTest

### `chat.gateway.memory`

- [`MemoryController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/memory/MemoryController.kt) — class MemoryController
- [`MemoryHotStore.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/memory/MemoryHotStore.kt) — interface MemoryHotStore, class RedisMemoryHotStore
- [`MemoryModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/memory/MemoryModels.kt) — class MemoryEventRequest, class MemoryEventData, class MemoryScope, class MemorySourceRef, class MemoryPayload, class MemoryEventAcceptedResponse, class MemoryRetrievalRequest, class MemoryContextPacketResponse, … (+6)
- [`MemoryRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/memory/MemoryRepository.kt) — interface MemoryRepository, interface MemoryRetentionStore, class JdbcMemoryRepository, fun ResultSet, fun readEvidenceRefs, fun MemoryEventRecord, fun MemoryPromotionCandidate
- [`MemoryRetentionScheduler.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/memory/MemoryRetentionScheduler.kt) — class MemoryRetentionConfiguration, class MemoryRetentionScheduler
- [`MemoryService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/memory/MemoryService.kt) — class MemoryService, fun String, fun BigDecimal
- [`MemoryRetentionSchedulerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/memory/MemoryRetentionSchedulerTest.kt) — class MemoryRetentionSchedulerTest, class FakeMemoryRetentionStore, class RecordingScheduledJobExecutor
- [`MemoryServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/memory/MemoryServiceTest.kt) — class MemoryServiceTest, class FakeMemoryHotStore, class FakeMemoryRepository, fun authenticatedSession

### `chat.gateway.migration`

- [`AppShellMigrationResourceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/migration/AppShellMigrationResourceTest.kt) — class AppShellMigrationResourceTest

### `chat.gateway.operations`

- [`DeadLetterSummaryController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/operations/DeadLetterSummaryController.kt) — class DeadLetterSummaryController, class DeadLetterSummarySurfaceResponse, class DeadLetterSummarySnapshotsResponse, class DeadLetterSummarySnapshotResponse, class DeadLetterSummaryResponse, class DeadLetterCategorySummaryResponse, class DeadLetterGroupSummaryResponse, fun DeadLetterSummary, … (+3)
- [`OperatorAccessService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/operations/OperatorAccessService.kt) — class OperatorScope, class OperatorAccessService
- [`DeadLetterSummaryControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/operations/DeadLetterSummaryControllerTest.kt) — class DeadLetterSummaryControllerTest, class FixedDeadLetterSummaryReader, class InMemoryDeadLetterSummarySnapshotStore
- [`OperatorAccessServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/operations/OperatorAccessServiceTest.kt) — class OperatorAccessServiceTest

### `chat.gateway.organizationadmin`

- [`OrganizationAdminController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationAdminController.kt) — class OrganizationAdminController
- [`OrganizationAdminModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationAdminModels.kt) — class OrganizationAdminResponse, class OrganizationSupportLookupResponse, class OrganizationSupportLookupResultResponse, class BusinessHourResponse, class DepartmentResponse, class OfficeLocationResponse, class PolicyResponse, class ComplianceProgramResponse, … (+8)
- [`OrganizationAdminRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationAdminRepository.kt) — class OrganizationAdminRepository, fun ResultSet
- [`OrganizationAdminService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationAdminService.kt) — class OrganizationAdminService, fun defaultOrganizationAdminRecord, fun defaultCompliancePrograms, fun mergeDefaultCompliancePrograms, fun ComplianceProgramRecord
- [`OrganizationSecurityEventRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationSecurityEventRepository.kt) — class OrganizationSecurityEventRepository
- [`OrganizationSecurityInsightsModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationSecurityInsightsModels.kt) — class OrganizationSecurityInsightsResponse, class OrganizationSecuritySummaryResponse, class OrganizationSecurityAlertResponse, class OrganizationSecurityEventResponse, class OrganizationSecurityEventRecord
- [`OrganizationSecurityInsightsService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationSecurityInsightsService.kt) — class OrganizationSecurityInsightsService
- [`OrganizationTelemetryModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationTelemetryModels.kt) — class OrganizationTelemetryResponse, class OrganizationTelemetryMetricResponse, class OrganizationTelemetryAlertResponse
- [`OrganizationTelemetryService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/organizationadmin/OrganizationTelemetryService.kt) — class OrganizationTelemetryService
- [`OrganizationAdminServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/organizationadmin/OrganizationAdminServiceTest.kt) — class OrganizationAdminServiceTest
- [`OrganizationTelemetryServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/organizationadmin/OrganizationTelemetryServiceTest.kt) — class OrganizationTelemetryServiceTest, class FakePlatformEventLogRepository

### `chat.gateway.preferences`

- [`UserPreferencesController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/preferences/UserPreferencesController.kt) — class UserPreferencesController
- [`UserPreferencesModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/preferences/UserPreferencesModels.kt) — class UserPreferencesData, class UserPreferencesRequest, class UserPreferencesResponse, class SecurityPreferencesRequest, class SecurityPreferencesResponse, fun UserPreferencesRequest, fun UserPreferencesData
- [`UserPreferencesRecord.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/preferences/UserPreferencesRecord.kt) — class UserPreferencesRecord
- [`UserPreferencesRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/preferences/UserPreferencesRepository.kt) — class UserPreferencesRepository, fun ResultSet, class UserPreferencesDataSerializable, fun UserPreferencesDataSerializable
- [`UserPreferencesService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/preferences/UserPreferencesService.kt) — interface UserPreferencesOperations, class UserPreferencesService
- [`UserPreferencesControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/preferences/UserPreferencesControllerTest.kt) — class UserPreferencesControllerTest, class RecordingUserPreferencesOperations, fun preferencesRequest
- [`UserPreferencesRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/preferences/UserPreferencesRepositoryTest.kt) — class UserPreferencesRepositoryTest
- [`UserPreferencesServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/preferences/UserPreferencesServiceTest.kt) — class UserPreferencesServiceTest

### `chat.gateway.profile`

- [`OnboardingActivationRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingActivationRequest.kt) — class OnboardingActivationRequest
- [`OnboardingActivityRecord.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingActivityRecord.kt) — class OnboardingActivityRecord
- [`OnboardingActivityRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingActivityRepository.kt) — class OnboardingActivityRepository, fun ResultSet
- [`OnboardingAnalyticsModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingAnalyticsModels.kt) — class OnboardingAnalyticsResponse, class OnboardingFunnelSummary, class OnboardingActivationSummary, class OnboardingActivationPathSummary, class OnboardingActivationTrendPoint, class OnboardingWorkspaceActivationTrend
- [`OnboardingAnalyticsRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingAnalyticsRepository.kt) — class OnboardingAnalyticsRepository, fun buildFunnelSummarySql, fun buildActivationSummarySql, fun buildTopActivationPathsSql, fun buildActivationTrendSql, fun buildWorkspaceActivationSummarySql, fun buildWorkspaceActivationTrendSql, fun ResultSet, … (+1)
- [`OnboardingAnalyticsService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingAnalyticsService.kt) — class OnboardingAnalyticsService
- [`OnboardingDraftRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingDraftRequest.kt) — class OnboardingDraftRequest
- [`OnboardingProgressRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingProgressRequest.kt) — class OnboardingProgressRequest
- [`OnboardingRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingRequest.kt) — class OnboardingRequest
- [`OnboardingSecurityEventRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingSecurityEventRequest.kt) — class OnboardingSecurityEventRequest
- [`OnboardingStatus.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingStatus.kt) — object OnboardingStatus
- [`OnboardingSurveyRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingSurveyRequest.kt) — class OnboardingSurveyRequest
- [`OnboardingWorkspace.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/OnboardingWorkspace.kt) — object OnboardingWorkspace
- [`ProfileController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileController.kt) — class ProfileController
- [`ProfileNotFoundException.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileNotFoundException.kt) — class ProfileNotFoundException
- [`ProfileRecord.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileRecord.kt) — class ProfileRecord
- [`ProfileRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileRepository.kt) — class ProfileRepository, class FullProfileRow, class ProfileInsertRow, class ProfileProjection, class Goals, class OnboardingSteps, class FullProfileUpdateRow, class ProfileOnboardingStateUpdateRow, … (+2)
- [`ProfileResponse.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileResponse.kt) — class ProfileResponse
- [`ProfileService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/ProfileService.kt) — interface ProfileOperations, class DataExportSection, class DataExportResponse, class ProfileService, fun OnboardingDraftRequest, fun String, fun ProfileRecord, fun existingProgressSteps, … (+1)
- [`UpdateProfileCommand.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/UpdateProfileCommand.kt) — class UpdateProfileCommand
- [`UpdateProfileRequest.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/profile/UpdateProfileRequest.kt) — class UpdateProfileRequest
- [`OnboardingActivityRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/profile/OnboardingActivityRepositoryTest.kt) — class OnboardingActivityRepositoryTest
- [`ProfileControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/profile/ProfileControllerTest.kt) — class ProfileControllerTest, class RecordingProfileService, fun profileResponse
- [`ProfileRepositoryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/profile/ProfileRepositoryTest.kt) — class ProfileRepositoryTest
- [`ProfileServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/profile/ProfileServiceTest.kt) — class ProfileServiceTest

### `chat.gateway.redis`

- [`RedisCommandClient.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/redis/RedisCommandClient.kt) — class RedisTarget, class RedisCommandClient

### `chat.gateway.sandbox`

- [`SandboxController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/sandbox/SandboxController.kt) — class SandboxController
- [`SandboxModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/sandbox/SandboxModels.kt) — class SandboxExperimentSummary, class SandboxRouteCandidateSummary, class SandboxEvalRunSummary, class SandboxOverviewResponse, class SandboxStatusResponse
- [`SandboxService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/sandbox/SandboxService.kt) — class SandboxService
- [`SandboxControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/sandbox/SandboxControllerTest.kt) — class SandboxControllerTest
- [`SandboxServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/sandbox/SandboxServiceTest.kt) — class SandboxServiceTest

### `chat.gateway.scheduling`

- [`DeadLetterSummaryScheduler.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/scheduling/DeadLetterSummaryScheduler.kt) — class DeadLetterSummaryConfiguration, class DeadLetterSummary, class DeadLetterCategorySummary, class DeadLetterGroupSummary, interface DeadLetterSummaryReader, class PostgresDeadLetterSummaryReader, class DeadLetterSummaryScheduler
- [`DeadLetterSummarySnapshots.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/scheduling/DeadLetterSummarySnapshots.kt) — class DeadLetterSummarySnapshotRecord, interface DeadLetterSummarySnapshotStore, class PostgresDeadLetterSummarySnapshotRepository, fun ResultSet, fun readGroups
- [`ScheduledJobRegistry.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/scheduling/ScheduledJobRegistry.kt) — class ScheduledJobType, class ScheduledJobExecutionPath, class ScheduledJobStatus, class ScheduledJobPriority, class ScheduledJobRetryPolicy, class ScheduledJobDefinition, object ScheduledJobNames, class ScheduledJobRegistry, … (+2)
- [`ScheduledJobRunRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/scheduling/ScheduledJobRunRepository.kt) — class ScheduledJobRunStatus, class ScheduledJobRunStart, class ScheduledJobRunCompletion, interface ScheduledJobRunStore, object DisabledScheduledJobRunStore, class ScheduledJobRunRecord, class ScheduledJobRunHealthSnapshot, class ScheduledJobRunRepository, … (+4)
- [`ScheduledJobsController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/scheduling/ScheduledJobsController.kt) — class ScheduledJobsController, class ScheduledJobsResponse, class ScheduledJobsSummaryResponse, class ScheduledJobResponse, class ScheduledJobRetryPolicyResponse, class ScheduledJobRunsResponse, class ScheduledJobRunResponse, class ScheduledJobHealthResponse
- [`DeadLetterSummarySchedulerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/scheduling/DeadLetterSummarySchedulerTest.kt) — class DeadLetterSummarySchedulerTest, class RecordingScheduledJobExecutor, class RecordingWorkflowCommandOutboxStore, fun temporalConfiguration
- [`ScheduledJobRegistryTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/scheduling/ScheduledJobRegistryTest.kt) — class ScheduledJobRegistryTest
- [`ScheduledJobsControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/scheduling/ScheduledJobsControllerTest.kt) — class ScheduledJobsControllerTest

### `chat.gateway.security`

- [`IntegrationSecretCipher.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security/IntegrationSecretCipher.kt) — class IntegrationSecretCipher
- [`SecurityAuditEventService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security/SecurityAuditEventService.kt) — class SecurityAuditEventService
- [`SecurityRuntimeStartupValidator.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security/SecurityRuntimeStartupValidator.kt) — class SecurityRuntimeStartupValidator, fun validateSecurityRuntimeStartupSettings
- [`TenantAwareDataSource.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security/TenantAwareDataSource.kt) — class TenantAwareDataSourceListener, class TenantAwareDataSource
- [`TenantContext.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security/TenantContext.kt) — class TenantContext
- [`TenantContextHolder.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security/TenantContextHolder.kt) — class TenantContextHolder
- [`SecurityAuditEventServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/security/SecurityAuditEventServiceTest.kt) — class SecurityAuditEventServiceTest, class RecordingPlatformEventPublisher, class PublishedEvent
- [`SecurityRuntimeStartupValidatorTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/security/SecurityRuntimeStartupValidatorTest.kt) — class SecurityRuntimeStartupValidatorTest

### `chat.gateway.serviceruns`

- [`DataPipelineProviderExecutor.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/DataPipelineProviderExecutor.kt) — class DataPipelineProviderExecution, class DataPipelineProviderExecutor
- [`ServicePackageExecutor.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServicePackageExecutor.kt) — class ServicePackageCommand, class ServicePackageExecution, class ServicePackageExecutor, fun String
- [`ServiceRunHandlers.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunHandlers.kt) — class LlmPluginServiceRunHandler, class CommunicationMatrixServiceRunHandler, class DataPipelineServiceRunHandler, class SalesPipelineServiceRunHandler, class LeadRouteServiceRunHandler, class CompanyEnrichServiceRunHandler, class ManualServiceRunHandler
- [`ServiceRunRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunRepository.kt) — class ServiceRunStatus, class ServiceRunCreate, class ServiceRunStatusUpdate, class ServiceRunRecord, class ServiceRunStatusCount, class ServiceRunOutcomeStatusCount, class ServiceRunOutcomeServiceRollup, class ServiceRunOutcomeRollup, … (+6)
- [`ServiceRunWorker.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunWorker.kt) — class ServiceRunArtifactOutput, class ServiceRunExecutionResult, interface ServiceRunOutcomePublisher, object NoOpServiceRunOutcomePublisher, class UnsupportedServiceRunException, interface ServiceRunHandler, class ServiceRunDispatcher, class ServiceRunWorkerConfiguration, … (+2)
- [`ServiceRunsController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/serviceruns/ServiceRunsController.kt) — class ServiceRunsController, fun ServiceRunOutcomeRollup, fun List, fun ServiceRunRecord, fun AuthenticatedSession, class ServiceRunStatusResponse, class ServiceRunRecentResponse, class ServiceRunRetryResponse, … (+5)
- [`CompanyEnrichServiceRunHandlerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/serviceruns/CompanyEnrichServiceRunHandlerTest.kt) — class CompanyEnrichServiceRunHandlerTest
- [`LeadRouteServiceRunHandlerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/serviceruns/LeadRouteServiceRunHandlerTest.kt) — class LeadRouteServiceRunHandlerTest
- [`ServiceRunTestSupport.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/serviceruns/ServiceRunTestSupport.kt) — class InMemoryServiceRunStore
- [`ServiceRunWorkerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/serviceruns/ServiceRunWorkerTest.kt) — class ServiceRunWorkerTest
- [`ServiceRunsControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/serviceruns/ServiceRunsControllerTest.kt) — class ServiceRunsControllerTest

### `chat.gateway.shell`

- [`ChatToolConvergence.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ChatToolConvergence.kt) — class ChatToolClass, class ChatToolClassification, object ChatToolConvergence
- [`EnqueueingShellServiceRunPort.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/EnqueueingShellServiceRunPort.kt) — class EnqueueingShellServiceRunPort
- [`ShellCapabilityRegistry.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellCapabilityRegistry.kt) — class ShellCapabilityRegistry, class ShellCommandRegistryDocument, class ShellRegistryApp, class ShellRegistryCommand, class ShellRegistryExecutionTarget
- [`ShellCommandDispatcher.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellCommandDispatcher.kt) — class ShellCommandDispatcher
- [`ShellDiscovery.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellDiscovery.kt) — interface ShellDiscoveryProvider, class ShellDiscoveryQuery, class ShellDiscoveryCandidate, class ResolverActor, class CapabilityRegistryDiscoveryProvider
- [`ShellDispatchController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellDispatchController.kt) — class ShellDispatchController
- [`ShellDispatchModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellDispatchModels.kt) — class ShellCommandExecuteRequest, class ShellDispatchStatus, class ShellCommandExecuteResponse
- [`ShellDispatchPorts.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellDispatchPorts.kt) — interface ShellFeatureFlags, class DefaultShellFeatureFlags, class ShellBackendCommandTarget, interface ShellBackendCommandPort, class NoopShellBackendCommandPort, class ShellServiceRunTarget, interface ShellServiceRunPort, class InMemoryShellServiceRunPort, … (+5)
- [`ShellIntentController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellIntentController.kt) — class ShellIntentController
- [`ShellIntentModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellIntentModels.kt) — class ShellIntentRequest, class ShellActorContext, class ShellEntityRef, class ShellEntityDisplay, class ShellContextRef, class ShellReturnTarget, class ShellResolutionState, class ShellResolutionResponse, … (+4)
- [`ShellIntentResolver.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellIntentResolver.kt) — class ShellIntentResolver, fun ShellDiscoveryCandidate
- [`ShellResolverTelemetry.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellResolverTelemetry.kt) — class ShellResolverTelemetry
- [`ShellSecurity.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellSecurity.kt) — class ShellCommandCatalog, fun getShellCommandExecuteRequestIssues, fun isValidShellCommandExecuteRequest, object ShellDispatchLimits, object ShellResultRedaction
- [`ShellWorkflowConvergence.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/shell/ShellWorkflowConvergence.kt) — class ShellWorkflowPhase, class ShellWorkflowProgressEvent, interface ShellWorkflowProgressPublisher, class RecordingShellWorkflowProgressPublisher, class ShellResultOpenTarget, class ShellResultRefKind, class ShellResultReference, interface ShellArtifactOffloadPort, … (+2)
- [`ChatToolConvergenceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/shell/ChatToolConvergenceTest.kt) — class ChatToolConvergenceTest
- [`EnqueueingShellServiceRunPortTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/shell/EnqueueingShellServiceRunPortTest.kt) — class EnqueueingShellServiceRunPortTest
- [`ShellCommandDispatcherTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/shell/ShellCommandDispatcherTest.kt) — class ShellCommandDispatcherTest
- [`ShellConvergenceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/shell/ShellConvergenceTest.kt) — class ShellConvergenceTest
- [`ShellIntentResolverTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/shell/ShellIntentResolverTest.kt) — class ShellIntentResolverTest
- [`ShellSecurityTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/shell/ShellSecurityTest.kt) — class ShellSecurityTest

### `chat.gateway.team`

- [`TeamController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/team/TeamController.kt) — class TeamController
- [`TeamModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/team/TeamModels.kt) — class TeamOverviewResponse, class TeamMemberResponse, class TeamRoleResponse, class UpdateWorkspaceMemberRoleRequest, class UpdateOrganizationMemberRoleRequest, class CreateTeamInviteRequest, class TeamInviteResponse, class TeamInviteResolutionResponse, … (+3)
- [`TeamRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/team/TeamRepository.kt) — class TeamRepository, fun ResultSet, class RemovalResult
- [`TeamService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/team/TeamService.kt) — class TeamService

### `chat.gateway.testsupport`

- [`AuthenticatedSessionTestSupport.kt`](../../services/App-Shell/app-shell/src/testFixtures/kotlin/chat/gateway/testsupport/AuthenticatedSessionTestSupport.kt) — class FixedAuthenticatedSessionProvider, fun testAuthenticatedSession
- [`PlatformEventTestSupport.kt`](../../services/App-Shell/app-shell/src/testFixtures/kotlin/chat/gateway/testsupport/PlatformEventTestSupport.kt) — class RecordingPlatformEventPublisher, class RecordedPlatformEvent, fun testPlatformEventService

### `chat.gateway.tracking`

- [`LanderPixelEventRequestValidator.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tracking/LanderPixelEventRequestValidator.kt) — class LanderPixelEventRequestValidator
- [`LanderPixelModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tracking/LanderPixelModels.kt) — class LanderPixelEventRequest, class LanderPixelEventResponse, class CreativeLeadFormSubmission, class LanderPixelNormalizedEvent, class CreativeLanderScope, class LanderPixelPerformanceResponse, class LanderPixelPerformanceTotals, class LanderPixelUtmPerformanceRow
- [`LanderPixelTrackingController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tracking/LanderPixelTrackingController.kt) — class LanderPixelTrackingController
- [`LanderPixelTrackingRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tracking/LanderPixelTrackingRepository.kt) — class LanderPixelTrackingRepository
- [`LanderPixelTrackingService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tracking/LanderPixelTrackingService.kt) — class LanderPixelTrackingService, fun landerHostnameFromUrl, fun normalizedFormAnswers, fun leadContactDisplayName, fun metadataText, fun normalizedToken, fun isLikelyEmail
- [`LanderPixelTrafficGuard.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tracking/LanderPixelTrafficGuard.kt) — class LanderPixelTrafficDecision, class LanderPixelTrafficGuard
- [`LanderRobotsController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tracking/LanderRobotsController.kt) — class LanderRobotsController
- [`LanderPixelEventRequestValidatorTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/tracking/LanderPixelEventRequestValidatorTest.kt) — class LanderPixelEventRequestValidatorTest
- [`LanderPixelTrackingServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/tracking/LanderPixelTrackingServiceTest.kt) — class LanderPixelTrackingServiceTest
- [`LanderPixelTrafficGuardTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/tracking/LanderPixelTrafficGuardTest.kt) — class LanderPixelTrafficGuardTest

### `chat.gateway.workflows`

- [`TemporalTestSupport.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/workflows/TemporalTestSupport.kt) — fun newTemporalTestEnvironment, interface NoOpTestWorkflow, class NoOpTestWorkflowImpl, class RecordingWorkflowRunRefStore, class NoOpWorkflowCommandHandler, class InMemoryWorkflowCommandOutboxStore
- [`WorkflowCommandConsumerHandlerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/workflows/WorkflowCommandConsumerHandlerTest.kt) — class WorkflowCommandConsumerHandlerTest
- [`WorkflowCommandOutboxServiceTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/workflows/WorkflowCommandOutboxServiceTest.kt) — class WorkflowCommandOutboxServiceTest

### `chat.gateway.workflows.common`

- [`ActivityRetryProfiles.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/ActivityRetryProfiles.kt) — object ActivityRetryProfiles
- [`WorkflowCommandConsumerHandler.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowCommandConsumerHandler.kt) — class WorkflowCommandConsumerHandler
- [`WorkflowCommandDispatcher.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowCommandDispatcher.kt) — class WorkflowCommandDispatcher
- [`WorkflowCommandFailureHandler.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowCommandFailureHandler.kt) — class WorkflowCommandFailureHandler
- [`WorkflowCommandHandler.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowCommandHandler.kt) — interface WorkflowCommandHandler
- [`WorkflowCommandKafkaConsumer.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowCommandKafkaConsumer.kt) — class WorkflowCommandKafkaConsumer
- [`WorkflowCommandOutboxRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowCommandOutboxRepository.kt) — interface WorkflowCommandOutboxStore, class WorkflowCommandOutboxRepository, fun ResultSet, fun String, fun java
- [`WorkflowCommandOutboxService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowCommandOutboxService.kt) — class WorkflowCommandOutboxService
- [`WorkflowCommandRelay.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowCommandRelay.kt) — object WorkflowCommandRelayTopic, interface WorkflowCommandRelayPublisher, class DisabledWorkflowCommandRelayPublisher, class RedpandaWorkflowCommandRelayPublisher
- [`WorkflowEnvelope.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowEnvelope.kt) — class WorkflowCommandStatus, class WorkflowDispatchStatus, class WorkflowCommandInsert, class WorkflowCommandRecord, class WorkflowCommandStatusCount, class WorkflowDeadLetterGroup, class WorkflowDeadLetterRecord, class WorkflowCommandRetryResult, … (+2)
- [`WorkflowExceptions.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowExceptions.kt) — class WorkflowFoundationException, class UnsupportedWorkflowCommandException, class WorkflowDispatchFailedException
- [`WorkflowIdentity.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowIdentity.kt) — object WorkflowIdentity
- [`WorkflowOutboxStatusController.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowOutboxStatusController.kt) — class WorkflowOutboxStatusController, fun AuthenticatedSession, class WorkflowOutboxStatusResponse, class WorkflowDeadLetterGroupsResponse, class WorkflowDeadLetterGroupResponse, class WorkflowDeadLettersResponse, class WorkflowDeadLetterResponse, class WorkflowRunRefsResponse, … (+2)
- [`WorkflowRunRefRepository.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowRunRefRepository.kt) — interface WorkflowRunRefStore, class WorkflowRunRefRepository, fun java
- [`WorkflowStartService.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/common/WorkflowStartService.kt) — class WorkflowStartService
- [`WorkflowOutboxStatusControllerTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/workflows/common/WorkflowOutboxStatusControllerTest.kt) — class WorkflowOutboxStatusControllerTest

### `chat.gateway.workflows.config`

- [`SearchAttributeKeys.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/config/SearchAttributeKeys.kt) — object SearchAttributeKeys
- [`TemporalConfiguration.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/config/TemporalConfiguration.kt) — class TemporalConfiguration, class TemporalClientFactory
- [`TemporalMode.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/config/TemporalMode.kt) — class TemporalMode
- [`WorkerRegistrar.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/config/WorkerRegistrar.kt) — interface TemporalWorkerModule, class WorkerRegistrar

### `chat.gateway.workflows.crm.snapshot`

- [`CrmSnapshotActivities.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/crm/snapshot/CrmSnapshotActivities.kt) — interface CrmSnapshotActivities
- [`CrmSnapshotActivitiesImpl.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/crm/snapshot/CrmSnapshotActivitiesImpl.kt) — class CrmSnapshotActivitiesImpl
- [`CrmSnapshotCommandHandler.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/crm/snapshot/CrmSnapshotCommandHandler.kt) — class CrmSnapshotCommandHandler
- [`CrmSnapshotImportResult.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/crm/snapshot/CrmSnapshotImportResult.kt) — class CrmSnapshotImportResult
- [`CrmSnapshotImportWorkflow.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/crm/snapshot/CrmSnapshotImportWorkflow.kt) — interface CrmSnapshotImportWorkflow
- [`CrmSnapshotImportWorkflowImpl.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/crm/snapshot/CrmSnapshotImportWorkflowImpl.kt) — class CrmSnapshotImportWorkflowImpl
- [`CrmSnapshotWorkerModule.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/crm/snapshot/CrmSnapshotWorkerModule.kt) — class CrmSnapshotWorkerModule
- [`CrmSnapshotWorkflowModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/crm/snapshot/CrmSnapshotWorkflowModels.kt) — object CrmSnapshotWorkflowPack, class CrmSnapshotImportCommand, class CrmSnapshotImportSubmissionResponse
- [`CrmSnapshotActivitiesImplTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/workflows/crm/snapshot/CrmSnapshotActivitiesImplTest.kt) — class CrmSnapshotActivitiesImplTest

### `chat.gateway.workflows.experience.reward`

- [`ExperiencePosteriorContract.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/experience/reward/ExperiencePosteriorContract.kt) — object ExperiencePosteriorContract
- [`RewardActivities.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/experience/reward/RewardActivities.kt) — interface RewardActivities
- [`RewardActivitiesImpl.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/experience/reward/RewardActivitiesImpl.kt) — class RewardActivitiesImpl
- [`RewardCommandHandler.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/experience/reward/RewardCommandHandler.kt) — class RewardCommandHandler
- [`RewardWorkerModule.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/experience/reward/RewardWorkerModule.kt) — class RewardWorkerModule
- [`RewardWorkflow.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/experience/reward/RewardWorkflow.kt) — interface RewardWorkflow
- [`RewardWorkflowImpl.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/experience/reward/RewardWorkflowImpl.kt) — class RewardWorkflowImpl
- [`RewardWorkflowModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/experience/reward/RewardWorkflowModels.kt) — object RewardWorkflowPack, class RewardWorkflowCommand, class RewardWorkflowResult

### `chat.gateway.workflows.finance.snapshot`

- [`FinanceSnapshotActivities.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/finance/snapshot/FinanceSnapshotActivities.kt) — interface FinanceSnapshotActivities
- [`FinanceSnapshotActivitiesImpl.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/finance/snapshot/FinanceSnapshotActivitiesImpl.kt) — class FinanceSnapshotActivitiesImpl
- [`FinanceSnapshotCommandHandler.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/finance/snapshot/FinanceSnapshotCommandHandler.kt) — class FinanceSnapshotCommandHandler
- [`FinanceSnapshotIngestionWorkflow.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/finance/snapshot/FinanceSnapshotIngestionWorkflow.kt) — interface FinanceSnapshotIngestionWorkflow
- [`FinanceSnapshotIngestionWorkflowImpl.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/finance/snapshot/FinanceSnapshotIngestionWorkflowImpl.kt) — class FinanceSnapshotIngestionWorkflowImpl
- [`FinanceSnapshotWorkerModule.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/finance/snapshot/FinanceSnapshotWorkerModule.kt) — class FinanceSnapshotWorkerModule
- [`FinanceSnapshotWorkflowModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/finance/snapshot/FinanceSnapshotWorkflowModels.kt) — object FinanceSnapshotWorkflowPack, class FinanceSnapshotIngestionCommand, class FinanceSnapshotIngestionSubmissionResponse

### `chat.gateway.workflows.ops.deadletters`

- [`OpsDeadLetterSummaryActivities.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryActivities.kt) — interface OpsDeadLetterSummaryActivities
- [`OpsDeadLetterSummaryActivitiesImpl.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryActivitiesImpl.kt) — class OpsDeadLetterSummaryActivitiesImpl
- [`OpsDeadLetterSummaryCommandHandler.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryCommandHandler.kt) — class OpsDeadLetterSummaryCommandHandler
- [`OpsDeadLetterSummaryWorkerModule.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkerModule.kt) — class OpsDeadLetterSummaryWorkerModule
- [`OpsDeadLetterSummaryWorkflow.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkflow.kt) — interface OpsDeadLetterSummaryWorkflow
- [`OpsDeadLetterSummaryWorkflowImpl.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkflowImpl.kt) — class OpsDeadLetterSummaryWorkflowImpl
- [`OpsDeadLetterSummaryWorkflowModels.kt`](../../services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkflowModels.kt) — object OpsDeadLetterSummaryWorkflowPack, class OpsDeadLetterSummaryCommand
- [`OpsDeadLetterSummaryActivitiesImplTest.kt`](../../services/App-Shell/app-shell/src/test/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryActivitiesImplTest.kt) — class OpsDeadLetterSummaryActivitiesImplTest, class FixedReader, class RecordingSnapshotStore

## chat/chat-gateway

_474 files._

### `chat.gateway`

- [`Application.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/Application.kt) — fun main
- [`Extensions.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/Extensions.kt) — fun Map

### `chat.gateway.artifacts`

- [`ArtifactStoreTestSupport.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/artifacts/ArtifactStoreTestSupport.kt) — class InMemoryArtifactStore

### `chat.gateway.chat`

- [`ChatAccessPolicy.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatAccessPolicy.kt) — object ChatCapability, class ChatAccessDecision, class ChatAccessPolicy, fun requireChatCapability
- [`ChatAttachmentAssetAuthorization.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatAttachmentAssetAuthorization.kt) — class ChatAttachmentAssetAuthorizationService
- [`ChatAttachmentAssetBackfill.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatAttachmentAssetBackfill.kt) — class ChatAttachmentAssetBackfillRequest, class ChatAttachmentAssetBackfillReport, class ChatAttachmentAssetBackfillSummary, class ChatAttachmentAssetBackfillItem, class ChatAttachmentAssetBackfillCandidate, interface ChatAttachmentAssetBackfillStore, class PostgresChatAttachmentAssetBackfillStore, class ChatAttachmentAssetBackfillService, … (+4)
- [`ChatAttachmentAssetDualWrite.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatAttachmentAssetDualWrite.kt) — class ChatAttachmentAssetDualWriteRequest, interface ChatAttachmentAssetDualWritePlanner, class NoOpChatAttachmentAssetDualWritePlanner, interface ChatAttachmentAssetUploadClient, class AssetUploadServiceChatAttachmentAssetUploadClient, interface ChatAttachmentAssetUploadTargetWriter, class DefaultChatAttachmentAssetUploadTargetWriter, class ChatAttachmentAssetBridgeLink, … (+9)
- [`ChatAttachmentController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatAttachmentController.kt) — class ChatAttachmentController
- [`ChatAttachmentRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatAttachmentRepository.kt) — class ChatAttachmentRepository, fun ResultSet
- [`ChatAttachmentStorageService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatAttachmentStorageService.kt) — class ChatAttachmentStorageService, class ChatAttachmentStorageServiceFactory, class ChatAttachmentDownload
- [`ChatController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatController.kt) — class ChatController
- [`ChatIntegrationManagementRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationManagementRepository.kt) — class ChatIntegrationManagementRepository, fun ResultSet
- [`ChatIntegrationManualSyncRegistry.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationManualSyncRegistry.kt) — object ChatIntegrationManualSyncCatalog, class ChatIntegrationManualSyncRegistry, class ChatIntegrationManualSyncResult, class ChatIntegrationManualSyncHandler
- [`ChatIntegrationOwnership.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationOwnership.kt) — class ChatIntegrationOwnerRef, fun normalizeChatIntegrationOwnerScope, fun requireSupportedChatIntegrationOwnerScope, fun resolveChatIntegrationOwner, fun activeChatIntegrationOwners, fun mergedChatIntegrationOwnersFor, fun canManageChatIntegrationOwnerScope, fun canViewChatIntegrationOwnerScope, … (+3)
- [`ChatIntegrationProviderCatalog.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationProviderCatalog.kt) — class ChatIntegrationProviderCapabilities, object ChatIntegrationProviderCatalog
- [`ChatIntegrationRuntimeCredentialsService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationRuntimeCredentialsService.kt) — class ChatIntegrationRuntimeCredentialsService
- [`ChatIntegrationSecretBackfillStartupListener.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationSecretBackfillStartupListener.kt) — class ChatIntegrationSecretBackfillStartupListener
- [`ChatIntegrationStatusCatalog.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationStatusCatalog.kt) — class ChatIntegrationStatusDefinition, object ChatIntegrationStatusCatalog
- [`ChatManagerOverride.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatManagerOverride.kt) — class ChatManagerOverrideRequestResponse, class CreateChatManagerOverrideRequest, class DecideChatManagerOverrideRequest, class ChatManagerOverrideRecord, class ChatManagerOverrideRepository, class ChatManagerOverrideService, fun ResultSet, fun PreparedStatement
- [`ChatModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatModels.kt) — class ChatSessionResponse, class ChatRoomResponse, class ChatModelMetadataResponse, class ChatResponse, class ChatMessageResponse, class ChatMessagesPageResponse, class ChatMessageCommentSummaryResponse, class ChatMessageCommentResponse, … (+63)
- [`ChatPlatformEvents.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatPlatformEvents.kt) — class ChatPlatformEvent, class ChatRealtimeEvent
- [`ChatRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatRepository.kt) — class ChatRepository, fun ResultSet, fun String, fun canManageChatWorkspaceMembers
- [`ChatService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatService.kt) — class ChatService
- [`ChatServiceFactory.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatServiceFactory.kt) — class ChatServiceFactory
- [`ChatAccessPolicyTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatAccessPolicyTest.kt) — class ChatAccessPolicyTest
- [`ChatAttachmentAssetAuthorizationServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatAttachmentAssetAuthorizationServiceTest.kt) — class ChatAttachmentAssetAuthorizationServiceTest, fun attachmentObjectRow
- [`ChatAttachmentAssetBackfillServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatAttachmentAssetBackfillServiceTest.kt) — class ChatAttachmentAssetBackfillServiceTest, class RecordingChatAttachmentAssetBackfillStore, fun candidate, fun sha256
- [`ChatAttachmentAssetDualWritePlannerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatAttachmentAssetDualWritePlannerTest.kt) — class ChatAttachmentAssetDualWritePlannerTest, fun chatAttachmentAssetDualWriteRequest, class RecordingChatAttachmentAssetUploadClient, class RecordedAssetUploadIntentCreate, class RecordedAssetUploadComplete, class RecordingChatAttachmentAssetUploadTargetWriter, class RecordedAssetUploadTargetWrite, class RecordingChatAttachmentAssetBridgeWriter
- [`ChatAttachmentStorageServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatAttachmentStorageServiceTest.kt) — class ChatAttachmentStorageServiceTest, fun attachmentObjectRow, fun sha256Hex, class RecordingChatAttachmentAssetDualWritePlanner, fun completedFileUpload, fun completedStreamingFileUpload, class RepeatingInputStream, fun defaultCompletedUploadReturn
- [`ChatIntegrationManualSyncCatalogTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatIntegrationManualSyncCatalogTest.kt) — class ChatIntegrationManualSyncCatalogTest
- [`ChatIntegrationOwnershipTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatIntegrationOwnershipTest.kt) — class ChatIntegrationOwnershipTest
- [`ChatIntegrationProviderCapabilitiesTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatIntegrationProviderCapabilitiesTest.kt) — class ChatIntegrationProviderCapabilitiesTest
- [`ChatIntegrationProviderCatalogTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatIntegrationProviderCatalogTest.kt) — class ChatIntegrationProviderCatalogTest
- [`ChatIntegrationSecretCipherTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatIntegrationSecretCipherTest.kt) — class ChatIntegrationSecretCipherTest
- [`ChatIntegrationStatusCatalogTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatIntegrationStatusCatalogTest.kt) — class ChatIntegrationStatusCatalogTest
- [`ChatManagerOverrideRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatManagerOverrideRepositoryTest.kt) — class ChatManagerOverrideRepositoryTest
- [`ChatRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatRepositoryTest.kt) — class ChatRepositoryTest
- [`ChatSearchRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatSearchRepositoryTest.kt) — class ChatSearchRepositoryTest
- [`ChatServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/ChatServiceTest.kt) — class ChatServiceTest, class FakeMessageRepository
- [`JdbcFakes.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/JdbcFakes.kt) — class RecordingDataSource, class RecordingConnection, class RecordedStatement, fun emptyDataSource, fun resultSet, fun resultSetMetaData, fun databaseMetaData, fun defaultReturn, … (+4)

### `chat.gateway.chat.control`

- [`ChatConversationControlActionStore.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/control/ChatConversationControlActionStore.kt) — class ChatConversationControlActionCreate, class ChatConversationControlActionRecord, interface ChatConversationControlActionStore, class JdbcChatConversationControlActionStore, fun java
- [`ChatConversationControlAnalysisArtifactStore.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/control/ChatConversationControlAnalysisArtifactStore.kt) — interface ChatConversationControlAnalysisArtifactStore, class JdbcChatConversationControlAnalysisArtifactStore
- [`ChatConversationControlAnalysisModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/control/ChatConversationControlAnalysisModels.kt) — class ChatConversationControlAnalysisArtifactCreate, class ChatConversationControlAnalysisArtifactRecord, class ChatConversationControlTranscriptInput
- [`ChatConversationControlDecisionService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/control/ChatConversationControlDecisionService.kt) — class ChatConversationControlDecisionService
- [`ChatConversationControlExecutionModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/control/ChatConversationControlExecutionModels.kt) — class ChatConversationControlDecisionRequest, class ChatConversationControlCreateActionRequest, class ChatConversationControlExecuteActionRequest, class ChatConversationControlActionResponse, class ChatConversationControlExecutionResult, interface ChatConversationControlMutationPort
- [`ChatConversationControlExecutionService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/control/ChatConversationControlExecutionService.kt) — class ChatConversationControlRepositoryMutationPort, class ChatConversationControlExecutionService
- [`ChatConversationControlMetrics.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/control/ChatConversationControlMetrics.kt) — class ChatConversationControlMetricSnapshot, class ChatConversationControlMetrics
- [`ChatConversationControlModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/control/ChatConversationControlModels.kt) — class ChatConversationControlDecisionType, class ChatConversationControlAutomationMode, class ChatConversationControlConversation, class ChatConversationControlWorkspacePolicy, class ChatConversationControlActionTarget, class ChatConversationControlDecision, class ChatConversationControlPolicyRule
- [`ChatConversationControlTranscriptDecisionService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/control/ChatConversationControlTranscriptDecisionService.kt) — class ChatConversationControlTranscriptDecisionService
- [`CommunicationMatrixPolicyMapper.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/control/CommunicationMatrixPolicyMapper.kt) — class CommunicationMatrixPolicyMapper
- [`ChatConversationControlDecisionServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/control/ChatConversationControlDecisionServiceTest.kt) — class ChatConversationControlDecisionServiceTest
- [`ChatConversationControlExecutionServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/control/ChatConversationControlExecutionServiceTest.kt) — class ChatConversationControlExecutionServiceTest
- [`ChatConversationControlTranscriptDecisionServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/control/ChatConversationControlTranscriptDecisionServiceTest.kt) — class ChatConversationControlTranscriptDecisionServiceTest
- [`CommunicationMatrixPolicyMapperTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/chat/control/CommunicationMatrixPolicyMapperTest.kt) — class CommunicationMatrixPolicyMapperTest

### `chat.gateway.creative`

- [`CreativeAccessPolicyTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeAccessPolicyTest.kt) — class CreativeAccessPolicyTest
- [`CreativeActivityLogRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeActivityLogRepositoryTest.kt) — class CreativeActivityLogRepositoryTest
- [`CreativeAiGenerationServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeAiGenerationServiceTest.kt) — class CreativeAiGenerationServiceTest
- [`CreativeAiWorkflowRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeAiWorkflowRepositoryTest.kt) — class CreativeAiWorkflowRepositoryTest
- [`CreativeAirtableDataServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeAirtableDataServiceTest.kt) — class CreativeAirtableDataServiceTest
- [`CreativeAutomationRulesServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeAutomationRulesServiceTest.kt) — class CreativeAutomationRulesServiceTest
- [`CreativeBuilderPipelineRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeBuilderPipelineRepositoryTest.kt) — class CreativeBuilderPipelineRepositoryTest
- [`CreativeBuilderPipelineServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeBuilderPipelineServiceTest.kt) — class CreativeBuilderPipelineServiceTest
- [`CreativeCloudflareForSaasServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeCloudflareForSaasServiceTest.kt) — class CreativeCloudflareForSaasServiceTest, class RecordingPlatformEventPublisher, class RecordingCreativeCloudflareGateway
- [`CreativeCopyGenerationServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeCopyGenerationServiceTest.kt) — class CreativeCopyGenerationServiceTest
- [`CreativeFrontendSnapshotModelTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeFrontendSnapshotModelTest.kt) — class CreativeFrontendSnapshotModelTest
- [`CreativeLanderInventoryRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeLanderInventoryRepositoryTest.kt) — class CreativeLanderInventoryRepositoryTest
- [`CreativeLanderInventoryServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeLanderInventoryServiceTest.kt) — class CreativeLanderInventoryServiceTest
- [`CreativeLandingPageProjectRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeLandingPageProjectRepositoryTest.kt) — class CreativeLandingPageProjectRepositoryTest
- [`CreativeLandingPageReviewServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeLandingPageReviewServiceTest.kt) — class CreativeLandingPageReviewServiceTest, object NoopCloudflareGateway, class ReviewRecordingPlatformEventPublisher
- [`CreativeLiveStreamingAccessPolicyTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeLiveStreamingAccessPolicyTest.kt) — class CreativeLiveStreamingAccessPolicyTest
- [`CreativeMarketingContentRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeMarketingContentRepositoryTest.kt) — class CreativeMarketingContentRepositoryTest
- [`CreativeMemoryHubRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeMemoryHubRepositoryTest.kt) — class CreativeMemoryHubRepositoryTest
- [`CreativePostSchedulerServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativePostSchedulerServiceTest.kt) — class CreativePostSchedulerServiceTest
- [`CreativeProjectsDirectoryCommandInjectionRedTeamTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeProjectsDirectoryCommandInjectionRedTeamTest.kt) — class CreativeProjectsDirectoryCommandInjectionRedTeamTest
- [`CreativeProjectsDirectoryEditServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeProjectsDirectoryEditServiceTest.kt) — class CreativeProjectsDirectoryEditServiceTest
- [`CreativeProjectsDirectoryPathTraversalRedTeamTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeProjectsDirectoryPathTraversalRedTeamTest.kt) — class CreativeProjectsDirectoryPathTraversalRedTeamTest
- [`CreativeProjectsDirectoryPromptInjectionRedTeamTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeProjectsDirectoryPromptInjectionRedTeamTest.kt) — class CreativeProjectsDirectoryPromptInjectionRedTeamTest
- [`CreativeProjectsDirectoryRedTeamPermAuditTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeProjectsDirectoryRedTeamPermAuditTest.kt) — class CreativeProjectsDirectoryRedTeamPermAuditTest
- [`CreativeProjectsDirectorySecretExfilRedTeamTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeProjectsDirectorySecretExfilRedTeamTest.kt) — class CreativeProjectsDirectorySecretExfilRedTeamTest
- [`CreativeProjectsDirectoryServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeProjectsDirectoryServiceTest.kt) — class CreativeProjectsDirectoryServiceTest
- [`CreativeProjectsDirectorySsrfRedTeamTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeProjectsDirectorySsrfRedTeamTest.kt) — class CreativeProjectsDirectorySsrfRedTeamTest
- [`CreativeRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeRepositoryTest.kt) — class CreativeRepositoryTest, fun creativeSnapshotFixture, fun airtableRecord
- [`CreativeVideoEditorRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeVideoEditorRepositoryTest.kt) — class CreativeVideoEditorRepositoryTest
- [`CreativeVideoTimelineServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeVideoTimelineServiceTest.kt) — class CreativeVideoTimelineServiceTest
- [`CreativeVisitorFingerprintDemoRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeVisitorFingerprintDemoRepositoryTest.kt) — class CreativeVisitorFingerprintDemoRepositoryTest
- [`CreativeWordOfMouthServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeWordOfMouthServiceTest.kt) — class CreativeWordOfMouthServiceTest
- [`CreativeWriteRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeWriteRepositoryTest.kt) — class CreativeWriteRepositoryTest

### `chat.gateway.creative.live`

- [`CreativeLiveStreamingControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/live/CreativeLiveStreamingControllerTest.kt) — class CreativeLiveStreamingControllerTest
- [`CreativeLiveStreamingRegistryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/live/CreativeLiveStreamingRegistryTest.kt) — class CreativeLiveStreamingRegistryTest
- [`CreativeLiveStreamingRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/live/CreativeLiveStreamingRepositoryTest.kt) — class CreativeLiveStreamingRepositoryTest
- [`CreativeLiveStreamingServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/live/CreativeLiveStreamingServiceTest.kt) — class CreativeLiveStreamingServiceTest

### `chat.gateway.crm.accountplays`

- [`CrmAccountPlayCollaborationServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/accountplays/CrmAccountPlayCollaborationServiceTest.kt) — class CrmAccountPlayCollaborationServiceTest
- [`CrmAccountPlayServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/accountplays/CrmAccountPlayServiceTest.kt) — class CrmAccountPlayServiceTest

### `chat.gateway.crm.automation`

- [`CrmAutomationSideEffectExecutorTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/automation/CrmAutomationSideEffectExecutorTest.kt) — class CrmAutomationSideEffectExecutorTest, fun executorSession, class RecordingGateway
- [`CrmAutomationTriggerServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/automation/CrmAutomationTriggerServiceTest.kt) — class CrmAutomationTriggerServiceTest, fun triggerSession, class TriggerRecordingGateway

### `chat.gateway.crm.companyniches`

- [`CrmCompanyNicheRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/companyniches/CrmCompanyNicheRepositoryTest.kt) — class CrmCompanyNicheRepositoryTest
- [`CrmCompanyNicheServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/companyniches/CrmCompanyNicheServiceTest.kt) — class CrmCompanyNicheServiceTest

### `chat.gateway.crm.companyqueue`

- [`CrmCompanyQueueRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/companyqueue/CrmCompanyQueueRepositoryTest.kt) — class CrmCompanyQueueRepositoryTest
- [`CrmCompanyQueueServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/companyqueue/CrmCompanyQueueServiceTest.kt) — class CrmCompanyQueueServiceTest

### `chat.gateway.crm.enrichment`

- [`CrmCompanyPageResearchJobServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/enrichment/CrmCompanyPageResearchJobServiceTest.kt) — class CrmCompanyPageResearchJobServiceTest
- [`CrmEnrichmentJobServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/enrichment/CrmEnrichmentJobServiceTest.kt) — class CrmEnrichmentJobServiceTest

### `chat.gateway.crm.inbound`

- [`CrmInboundWebhookControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookControllerTest.kt) — class CrmInboundWebhookControllerTest

### `chat.gateway.crm.invoices`

- [`CrmInvoiceReconciliationTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/invoices/CrmInvoiceReconciliationTest.kt) — class CrmInvoiceReconciliationTest
- [`CrmInvoiceRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/invoices/CrmInvoiceRepositoryTest.kt) — class CrmInvoiceRepositoryTest

### `chat.gateway.crm.outreach`

- [`CrmOutreachDispatchServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/outreach/CrmOutreachDispatchServiceTest.kt) — class CrmOutreachDispatchServiceTest

### `chat.gateway.crm.research`

- [`CrmResearchDocumentPathGuardTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/research/CrmResearchDocumentPathGuardTest.kt) — class CrmResearchDocumentPathGuardTest

### `chat.gateway.crm.search`

- [`CrmSearchRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/search/CrmSearchRepositoryTest.kt) — class CrmSearchRepositoryTest

### `chat.gateway.crm.sendingdomains`

- [`CrmSendingDomainRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/sendingdomains/CrmSendingDomainRepositoryTest.kt) — class CrmSendingDomainRepositoryTest
- [`CrmSendingDomainServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/sendingdomains/CrmSendingDomainServiceTest.kt) — class CrmSendingDomainServiceTest
- [`SendingDomainDnsVerifierTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/sendingdomains/SendingDomainDnsVerifierTest.kt) — class SendingDomainDnsVerifierTest

### `chat.gateway.crm.webhooks`

- [`CrmWebhookEndpointGuardTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/webhooks/CrmWebhookEndpointGuardTest.kt) — class CrmWebhookEndpointGuardTest
- [`CrmWebhookRuntimeSanitizationTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/webhooks/CrmWebhookRuntimeSanitizationTest.kt) — class CrmWebhookRuntimeSanitizationTest

### `chat.gateway.crm.writes`

- [`CrmLegalReadRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/writes/CrmLegalReadRepositoryTest.kt) — class CrmLegalReadRepositoryTest
- [`CrmSavedViewMigrationContractTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/writes/CrmSavedViewMigrationContractTest.kt) — class CrmSavedViewMigrationContractTest
- [`CrmWorkspaceCustomPropertyContractTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/writes/CrmWorkspaceCustomPropertyContractTest.kt) — class CrmWorkspaceCustomPropertyContractTest
- [`CrmWorkspaceCustomPropertyRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/writes/CrmWorkspaceCustomPropertyRepositoryTest.kt) — class CrmWorkspaceCustomPropertyRepositoryTest
- [`CrmWorkspacePlannedResourceReadRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/writes/CrmWorkspacePlannedResourceReadRepositoryTest.kt) — class CrmWorkspacePlannedResourceReadRepositoryTest
- [`CrmWorkspaceSavedViewRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/writes/CrmWorkspaceSavedViewRepositoryTest.kt) — class CrmWorkspaceSavedViewRepositoryTest

### `chat.gateway.documents`

- [`CrmDocumentCompletionWriterTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/documents/CrmDocumentCompletionWriterTest.kt) — class CrmDocumentCompletionWriterTest
- [`CrmDocumentDeliveryServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/documents/CrmDocumentDeliveryServiceTest.kt) — class CrmDocumentDeliveryServiceTest
- [`CrmDocumentExportRendererTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/documents/CrmDocumentExportRendererTest.kt) — class CrmDocumentExportRendererTest

### `chat.gateway.email`

- [`EmailRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/email/EmailRepositoryTest.kt) — class EmailRepositoryTest
- [`EmailServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/email/EmailServiceTest.kt) — class EmailServiceTest, class RecordingEmailDeliverySender

### `chat.gateway.experience`

- [`ExperienceAnalyticsLogicTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/experience/ExperienceAnalyticsLogicTest.kt) — class ExperienceAnalyticsLogicTest
- [`ExperienceCollectorLogicTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/experience/ExperienceCollectorLogicTest.kt) — class ExperienceCollectorLogicTest, object ThrowingDataSource
- [`PlacementEligibilityEvaluatorTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/experience/PlacementEligibilityEvaluatorTest.kt) — class PlacementEligibilityEvaluatorTest
- [`ThompsonSamplingPolicyTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/experience/ThompsonSamplingPolicyTest.kt) — class ThompsonSamplingPolicyTest

### `chat.gateway.integrations.airtable`

- [`AirtableCliStartupListener.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/AirtableCliStartupListener.kt) — class AirtableCliStartupListener
- [`AirtableSyncController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/AirtableSyncController.kt) — class AirtableSyncController
- [`AirtableSyncStartupListener.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/AirtableSyncStartupListener.kt) — class AirtableSyncStartupListener

### `chat.gateway.integrations.airtable.client`

- [`AirtableRecord.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/AirtableRecord.kt) — class AirtableRecord
- [`AirtableResponse.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/AirtableResponse.kt) — class AirtableResponse

### `chat.gateway.integrations.airtable.client.crm`

- [`AccountsMoveToCreative.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/AccountsMoveToCreative.kt) — class AccountsMoveToCreative
- [`ActivityLog.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/ActivityLog.kt) — class ActivityLog
- [`Agreement.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Agreement.kt) — class Agreement
- [`ChannelsMergeWithSource.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/ChannelsMergeWithSource.kt) — class ChannelsMergeWithSource
- [`Client.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Client.kt) — class Client
- [`CommunicationMatrix.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/CommunicationMatrix.kt) — class CommunicationMatrix
- [`Company.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Company.kt) — class Company
- [`Contact.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Contact.kt) — class Contact
- [`ConversionLog.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/ConversionLog.kt) — class ConversionLog
- [`Event.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Event.kt) — class Event
- [`Inbox.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Inbox.kt) — class Inbox
- [`JobsMergeWithPost.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/JobsMergeWithPost.kt) — class JobsMergeWithPost
- [`Location.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Location.kt) — class Location
- [`Niche.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Niche.kt) — class Niche
- [`Offer.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Offer.kt) — class Offer
- [`Pipeline.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Pipeline.kt) — class Pipeline
- [`Post.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Post.kt) — class Post
- [`Property.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Property.kt) — class Property
- [`Reporting.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Reporting.kt) — class Reporting
- [`Research.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Research.kt) — class Research
- [`Source.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Source.kt) — class Source
- [`TypeAliases.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/TypeAliases.kt)
- [`Unit.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/client/crm/Unit.kt) — class Unit

### `chat.gateway.integrations.airtable.frontend`

- [`AirtableChatAppFrontendController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableChatAppFrontendController.kt) — class AirtableChatAppFrontendController
- [`AirtableCrmFrontendController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt) — class AirtableCrmFrontendController, class FrontendAutomationStatusRequest, class FrontendAutomationDeleteResponse
- [`AirtableCrmFrontendResourceController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceController.kt) — class AirtableCrmFrontendResourceController
- [`AirtableCrmIntegrationManagementController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmIntegrationManagementController.kt) — class AirtableCrmIntegrationManagementController
- [`AirtableFrontendDataUnavailableException.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableFrontendDataUnavailableException.kt) — class AirtableFrontendDataUnavailableException
- [`AirtableFrontendModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableFrontendModels.kt) — class FrontendRef, class FrontendCurrentUserSession, class FrontendCurrentUser, class FrontendPayloadCounts, class FrontendCrmFeatureFlags, class FrontendContactSocial, class FrontendContact, class FrontendContactActivity, … (+98)
- [`AirtableProjectsFrontendController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableProjectsFrontendController.kt) — class AirtableProjectsFrontendController
- [`CachedNicheRecord.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CachedNicheRecord.kt) — class CachedNicheRecord
- [`ChatAppDirectoryDataSourceFactory.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/ChatAppDirectoryDataSourceFactory.kt) — class ChatAppDirectoryDataSourceFactory
- [`ChatAppDirectorySyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/ChatAppDirectorySyncService.kt) — class ChatAppDirectorySyncService, class ChatAppDirectorySyncResult, fun String, fun PreparedStatement
- [`ChatAppFrontendControllerSupport.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/ChatAppFrontendControllerSupport.kt) — interface ChatAppFrontendSessionAccess, class DefaultChatAppFrontendSessionAccess, interface FrontendCurrentUserProvider, class DefaultFrontendCurrentUserProvider, class AirtableChatAppFrontendAccessDeniedException
- [`ChatAppFrontendReadService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/ChatAppFrontendReadService.kt) — interface ChatAppFrontendReader, class ChatAppFrontendReadService, class ChatAppDirectoryManualSyncResult
- [`ChatAppRuntimeConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/ChatAppRuntimeConfiguration.kt) — class ChatAppRuntimeConfiguration
- [`CrmAutomationJsonModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationJsonModels.kt) — class FrontendAutomationDefinitionJson, class FrontendAutomationAnalyticsJson, class FrontendAutomationVersionSnapshotJson, class FrontendAutomationRunSummaryJson
- [`CrmAutomationRuntime.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationRuntime.kt) — class AutomationValidationResult, class AutomationRuntimeResult, fun validateAutomationForPersistence, fun validateAutomationStatus, fun validateSteps, fun isAllowedStepType, fun requiredFieldsFor, fun validatePolicyGates, … (+15)
- [`CrmAutomationWriteService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationWriteService.kt) — class CrmAutomationWriteService
- [`CrmDockerInventoryController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmDockerInventoryController.kt) — class CrmDockerInventoryController
- [`CrmDockerInventoryModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmDockerInventoryModels.kt) — class CrmDockerInventoryResponse, class CrmDockerContainerInventory, class CrmDockerImageInventory, class CrmDockerPortInventory, class CrmDockerDiskUsageInventory, class CrmDockerVolumeInventory, class CrmDockerNetworkInventory, class CrmDockerCleanupCandidate, … (+2)
- [`CrmDockerInventoryService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmDockerInventoryService.kt) — class DockerCommandResult, interface DockerCommandRunner, class ProcessDockerCommandRunner, class CrmDockerInventoryService
- [`CrmEnrichmentCapabilityCatalog.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmEnrichmentCapabilityCatalog.kt) — fun deriveFrontendEnrichmentCapabilities, fun inferCostClass, fun normalizeEntityType, fun readString, fun readBoolean, fun readStringList
- [`CrmEntityWriteModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmEntityWriteModels.kt) — class FrontendContactWriteRequest, class FrontendCompanyWriteRequest, class FrontendPropertyWriteRequest, class FrontendLocationWriteRequest, class FrontendSourceWriteRequest, class FrontendOfferWriteRequest, class FrontendJobWriteRequest, class FrontendAgreementWriteRequest, … (+4)
- [`CrmEntityWriteService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmEntityWriteService.kt) — class CrmEntityWriteService
- [`CrmFeatureFlagService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmFeatureFlagService.kt) — class CrmFeatureFlagService
- [`CrmFrontendReadService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmFrontendReadService.kt) — class CrmFrontendReadService, class SalesLeaderboardPeriod, class SalesLeaderboardStats, fun String, fun List
- [`CrmIntegrationManagementModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmIntegrationManagementModels.kt) — class FrontendCrmIntegration, class FrontendCrmSettingsWebhook, class CrmSettingsWebhookRequest
- [`CrmIntegrationManagementService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmIntegrationManagementService.kt) — class CrmIntegrationManagementService
- [`CrmPipelineDefaults.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmPipelineDefaults.kt) — class CrmPipelineStageDefinition, object CrmPipelineDefaults
- [`CrmRuntimeConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmRuntimeConfiguration.kt) — class CrmRuntimeConfiguration, fun parseUuidSet, fun isSessionAllowed
- [`CrmSegmentAudienceEvaluator.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmSegmentAudienceEvaluator.kt) — object CrmSegmentAudienceEvaluator
- [`DirectoryProjectsRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/DirectoryProjectsRepository.kt) — class DirectoryProjectsRepository, fun String
- [`FrontendCurrentUserAssembler.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/FrontendCurrentUserAssembler.kt) — class FrontendCurrentUserAssembler, fun initialsFor, fun String
- [`PersonalAirtableProjectsRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PersonalAirtableProjectsRepository.kt) — class PersonalAirtableProjectsRepository, class PersonalTaskRow, fun Connection, fun ResultSet, fun List, fun PersonalTaskRow, fun mapPersonalStatus, fun mapPersonalPriority, … (+4)
- [`PostgresChatAppFrontendRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresChatAppFrontendRepository.kt) — class PostgresChatAppFrontendRepository, class ChatAppSnapshotRow, class MessagePerformanceStats, fun MessagePerformanceStats, fun String, fun MutableMap, fun ResultSet
- [`PostgresCrmAutomationRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmAutomationRepository.kt) — class PostgresCrmAutomationRepository, fun AutomationValidationResult, fun ResultSet, class FlatAutomationStep, fun flattenAutomationSteps, fun countAutomationSteps
- [`PostgresCrmEntityWriteRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmEntityWriteRepository.kt) — class PostgresCrmEntityWriteRepository, class DealStageSnapshot, fun PreparedStatement
- [`PostgresCrmFrontendRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmFrontendRepository.kt) — class PostgresCrmFrontendRepository, class CrmScope, class CrmDealStageHistoryRecord, fun FrontendAutomation, fun countAutomationSteps, fun Map, fun normalizeConversationAddress, fun conversationParticipantEmail, … (+11)
- [`PostgresCrmFrontendRepositoryFactory.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmFrontendRepositoryFactory.kt) — class PostgresCrmFrontendRepositoryFactory
- [`PostgresCrmIntegrationManagementRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmIntegrationManagementRepository.kt) — class PostgresCrmIntegrationManagementRepository
- [`ProjectsFrontendReadService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/ProjectsFrontendReadService.kt) — class ProjectsFrontendReadService, fun ProjectsStatePayload, fun ProjectRecord, fun TaskRecord, fun CrmFrontendModel, fun ProjectsFrontendModel
- [`AirtableChatAppFrontendControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableChatAppFrontendControllerTest.kt) — class AirtableChatAppFrontendControllerTest, class TestChatAppFrontendSessionAccess, class TestFrontendCurrentUserProvider, class TestChatAppFrontendReadService
- [`AirtableCrmFrontendAccessServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendAccessServiceTest.kt) — class AirtableCrmFrontendAccessServiceTest
- [`AirtableCrmFrontendControllerAutomationTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendControllerAutomationTest.kt) — class AirtableCrmFrontendControllerAutomationTest, class ControllerEndpoint, fun String
- [`AirtableCrmFrontendResourceControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendResourceControllerTest.kt) — class AirtableCrmFrontendResourceControllerTest, fun String
- [`AirtableProjectsFrontendControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/AirtableProjectsFrontendControllerTest.kt) — class AirtableProjectsFrontendControllerTest
- [`ChatAppFrontendReadServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/ChatAppFrontendReadServiceTest.kt) — class ChatAppFrontendReadServiceTest, fun readService, fun RecordingDataSource
- [`CrmDockerInventoryServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/CrmDockerInventoryServiceTest.kt) — class CrmDockerInventoryServiceTest
- [`CrmEnrichmentCapabilityCatalogTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/CrmEnrichmentCapabilityCatalogTest.kt) — class CrmEnrichmentCapabilityCatalogTest
- [`CrmFrontendReadServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/CrmFrontendReadServiceTest.kt) — class CrmFrontendReadServiceTest, fun postgresSnapshotRow, fun dealRow, fun salesQuotaRow, fun leaderboardForRankingMode, fun leaderboardForVisibility, fun rankingModeDealRows, fun readService, … (+1)
- [`CrmPipelineDefaultsContractTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/CrmPipelineDefaultsContractTest.kt) — class CrmPipelineDefaultsContractTest
- [`CrmSegmentAudienceEvaluatorTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/CrmSegmentAudienceEvaluatorTest.kt) — class CrmSegmentAudienceEvaluatorTest
- [`FrontendTestFixtures.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/FrontendTestFixtures.kt) — fun testJsonSupport, fun emptyCrmModel, fun crmRuntimeConfiguration, fun chatAppRuntimeConfiguration, fun emptyChatAppModel, fun airtableCacheRow, fun chatSession, fun frontendCurrentUser, … (+1)
- [`PostgresChatAppFrontendRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/PostgresChatAppFrontendRepositoryTest.kt) — class PostgresChatAppFrontendRepositoryTest, fun RecordingDataSource
- [`PostgresCrmAutomationRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmAutomationRepositoryTest.kt) — class PostgresCrmAutomationRepositoryTest, fun automationRunRow, fun frontendAutomation, fun automationRow, fun importedConversationTreeAutomation, fun workflowMetadataWithDryRunEvidence, fun workflowEditorGraphFixture
- [`PostgresCrmEntityWriteRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmEntityWriteRepositoryTest.kt) — class PostgresCrmEntityWriteRepositoryTest
- [`PostgresCrmFrontendRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmFrontendRepositoryTest.kt) — class PostgresCrmFrontendRepositoryTest, fun RecordingDataSource
- [`PostgresCrmIntegrationManagementRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmIntegrationManagementRepositoryTest.kt) — class PostgresCrmIntegrationManagementRepositoryTest

### `chat.gateway.integrations.authorizenet`

- [`AuthorizeNetConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/authorizenet/AuthorizeNetConfiguration.kt) — class AuthorizeNetConfiguration
- [`AuthorizeNetWebhookController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/authorizenet/AuthorizeNetWebhookController.kt) — class AuthorizeNetWebhookController
- [`AuthorizeNetWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/authorizenet/AuthorizeNetWebhookVerifier.kt) — class AuthorizeNetWebhookVerifier, fun String, fun ByteArray

### `chat.gateway.integrations.blandai`

- [`BlandAiCallService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/blandai/BlandAiCallService.kt) — class BlandAiCallService
- [`BlandAiConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/blandai/BlandAiConfiguration.kt) — class BlandAiConfiguration
- [`BlandAiController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/blandai/BlandAiController.kt) — class BlandAiController
- [`BlandAiModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/blandai/BlandAiModels.kt) — class BlandAiStartCallRequest, class BlandAiCreateCallBody, class BlandAiStartCallResponse

### `chat.gateway.integrations.common`

- [`InboundWebhookConsumer.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/common/InboundWebhookConsumer.kt) — class InboundWebhookCounts, class InboundWebhookOutcome, class InboundWebhookConsumer
- [`ProviderAttachmentPayloads.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/common/ProviderAttachmentPayloads.kt) — fun List

### `chat.gateway.integrations.discord`

- [`DiscordBotService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/discord/DiscordBotService.kt) — class DiscordBotService, class DiscordRuntimeConfiguration
- [`DiscordChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/discord/DiscordChatBridgeService.kt) — class DiscordChatBridgeService, fun parseDiscordInstant, fun DiscordInboundMessageRequest, fun String, fun SendDiscordChatMessageRequest
- [`DiscordConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/discord/DiscordConfiguration.kt) — class DiscordConfiguration
- [`DiscordController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/discord/DiscordController.kt) — class DiscordController
- [`DiscordModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/discord/DiscordModels.kt) — class DiscordPostMessageBody, class DiscordApiError, class DiscordMessageResponse, class DiscordUserPayload, class DiscordInboundMessageRequest, class DiscordAttachmentPayload
- [`DiscordWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/discord/DiscordWebhookVerifier.kt) — class DiscordWebhookVerifier
- [`DiscordWebhookVerifierTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/discord/DiscordWebhookVerifierTest.kt) — class DiscordWebhookVerifierTest

### `chat.gateway.integrations.enrichment`

- [`CrmCompanyEnrichmentRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmCompanyEnrichmentRepository.kt) — class CrmCompanyEnrichmentRepository, fun ResultSet
- [`CrmCompanyEnrichmentService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmCompanyEnrichmentService.kt) — class CrmCompanyEnrichmentService, interface CrmCompanyEnrichmentRunner, interface CrmCompanyEnrichmentPlanner, fun inferJobCostClass, fun inferJobCostAmountMinor, fun Any, fun normalizeCompanyResearchResult, fun deriveResearchSummary, … (+1)
- [`CrmContactEnrichmentRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmContactEnrichmentRepository.kt) — class CrmContactEnrichmentRepository, fun ResultSet
- [`CrmContactEnrichmentService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmContactEnrichmentService.kt) — class CrmContactEnrichmentService, class JsonObject, fun Any
- [`CrmEnrichmentHttpClient.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmEnrichmentHttpClient.kt) — interface CrmEnrichmentHttpClient, class DefaultCrmEnrichmentHttpClient
- [`CrmEnrichmentModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmEnrichmentModels.kt) — class CrmEnrichmentContact, class CrmEnrichmentProperty, class CrmEnrichmentCompany, interface CrmCompanyEnrichmentLookup, class CrmCompanyEnrichmentEligibility, class CrmEnrichmentProviderRecord, class CrmEnrichmentStoredResult, class CrmEnrichmentRunContext, … (+8)
- [`CrmPropertyEnrichmentRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmPropertyEnrichmentRepository.kt) — class CrmPropertyEnrichmentRepository, fun ResultSet
- [`CrmPropertyEnrichmentService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/enrichment/CrmPropertyEnrichmentService.kt) — class CrmPropertyEnrichmentService, class PropertyJsonObject, fun Any
- [`CrmCompanyResearchNormalizationTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/enrichment/CrmCompanyResearchNormalizationTest.kt) — class CrmCompanyResearchNormalizationTest

### `chat.gateway.integrations.gohighlevel`

- [`GoHighLevelCrmSyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/gohighlevel/GoHighLevelCrmSyncService.kt) — class GoHighLevelCrmSyncService, class GoHighLevelCrmSyncSummary

### `chat.gateway.integrations.googlecalendar`

- [`GoogleCalendarConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/googlecalendar/GoogleCalendarConfiguration.kt) — class GoogleCalendarConfiguration
- [`GoogleCalendarController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/googlecalendar/GoogleCalendarController.kt) — class GoogleCalendarController
- [`GoogleCalendarModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/googlecalendar/GoogleCalendarModels.kt) — class GoogleCalendarOAuthUrlRequest, class GoogleCalendarOAuthUrlResponse, class GoogleCalendarConnectionRecord, class GoogleCalendarConnectionResponse, fun GoogleCalendarConnectionRecord, class GoogleCalendarOAuthStateRecord, class GoogleTokenResponse, class GoogleCalendarListResponse, … (+16)
- [`GoogleCalendarRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/googlecalendar/GoogleCalendarRepository.kt) — class GoogleCalendarRepository, fun ResultSet
- [`GoogleCalendarSecretBackfillStartupListener.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/googlecalendar/GoogleCalendarSecretBackfillStartupListener.kt) — class GoogleCalendarSecretBackfillStartupListener
- [`GoogleCalendarService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/googlecalendar/GoogleCalendarService.kt) — class GoogleCalendarService
- [`GoogleCalendarRepositorySecretEncryptionTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/googlecalendar/GoogleCalendarRepositorySecretEncryptionTest.kt) — class GoogleCalendarRepositorySecretEncryptionTest
- [`GoogleCalendarServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/googlecalendar/GoogleCalendarServiceTest.kt) — class GoogleCalendarServiceTest

### `chat.gateway.integrations.hubspot`

- [`HubSpotCrmSyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/hubspot/HubSpotCrmSyncService.kt) — class HubSpotCrmSyncService, class HubSpotCrmSyncSummary

### `chat.gateway.integrations.imessage`

- [`IMessageChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/imessage/IMessageChatBridgeService.kt) — class IMessageChatBridgeService, fun List, fun String, fun SendIMessageChatMessageRequest
- [`IMessageConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/imessage/IMessageConfiguration.kt) — class IMessageConfiguration
- [`IMessageController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/imessage/IMessageController.kt) — class IMessageController
- [`IMessageModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/imessage/IMessageModels.kt) — class IMessageInboundMessageRequest, class IMessageStatusWebhookRequest, class IMessageRelaySendRequest, class IMessageRelayAttachment, class IMessageRelaySendResponse
- [`IMessageRelayService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/imessage/IMessageRelayService.kt) — class IMessageRelayService
- [`IMessageWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/imessage/IMessageWebhookVerifier.kt) — class IMessageWebhookVerifier

### `chat.gateway.integrations.infobip`

- [`InfobipChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/infobip/InfobipChatBridgeService.kt) — class InfobipChatBridgeService, fun SendInfobipChatMessageRequest
- [`InfobipConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/infobip/InfobipConfiguration.kt) — class InfobipConfiguration
- [`InfobipEmailService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/infobip/InfobipEmailService.kt) — class InfobipEmailService
- [`InfobipMappers.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/infobip/InfobipMappers.kt) — fun infobipDeliveryStatus, fun InfobipStatus, fun InfobipSentMessageInfo
- [`InfobipModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/infobip/InfobipModels.kt) — class InfobipChannel, class InfobipStatus, class InfobipDestination, class InfobipSmsMessage, class InfobipSmsSendRequest, class InfobipSentMessageInfo, class InfobipSmsSendResponse, class InfobipWhatsAppContent, … (+25)
- [`InfobipRuntimeConfigResolver.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/infobip/InfobipRuntimeConfigResolver.kt) — class InfobipRuntimeConfig, class InfobipRuntimeConfigResolver
- [`InfobipSmsService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/infobip/InfobipSmsService.kt) — class InfobipSmsService
- [`InfobipVoiceService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/infobip/InfobipVoiceService.kt) — class InfobipVoiceService
- [`InfobipWebhookController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/infobip/InfobipWebhookController.kt) — class InfobipWebhookController
- [`InfobipWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/infobip/InfobipWebhookVerifier.kt) — class InfobipWebhookVerifier
- [`InfobipWhatsAppService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/infobip/InfobipWhatsAppService.kt) — class InfobipWhatsAppService
- [`InfobipWebhookVerifierTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/infobip/InfobipWebhookVerifierTest.kt) — class InfobipWebhookVerifierTest, fun infobipConfiguration

### `chat.gateway.integrations.intercom`

- [`IntercomDirectorySyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/intercom/IntercomDirectorySyncService.kt) — class IntercomDirectorySyncService, class IntercomDirectorySyncSummary

### `chat.gateway.integrations.linkedin`

- [`LinkedInChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/linkedin/LinkedInChatBridgeService.kt) — class LinkedInChatBridgeService, fun SendLinkedInChatMessageRequest
- [`LinkedInCommunityManagementService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/linkedin/LinkedInCommunityManagementService.kt) — class LinkedInCommunityManagementService
- [`LinkedInConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/linkedin/LinkedInConfiguration.kt) — class LinkedInConfiguration
- [`LinkedInController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/linkedin/LinkedInController.kt) — class LinkedInController
- [`LinkedInInboundSyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/linkedin/LinkedInInboundSyncService.kt) — class LinkedInInboundSyncService, class LinkedInInboundSyncResult, fun String, fun Long
- [`LinkedInModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/linkedin/LinkedInModels.kt) — class LinkedInPostsResponse, class LinkedInPostRecord, class LinkedInCommentsResponse, class LinkedInCommentRecord, class LinkedInCommentMessage, class LinkedInTimestampEnvelope, class LinkedInCreateCommentBody, class LinkedInCreatePostBody, … (+2)

### `chat.gateway.integrations.mailbox`

- [`GmailMailboxClient.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailbox/GmailMailboxClient.kt) — class GmailMailboxClient, fun GmailMessagePayload, fun String, fun Map, fun urlEncode, class ParsedEmailAddress
- [`MailboxSyncCursorRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailbox/MailboxSyncCursorRepository.kt) — class MailboxSyncCursorRepository
- [`MailboxSyncModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailbox/MailboxSyncModels.kt) — class MailboxSyncResult, class MailboxProviderMessage, class GmailMessageListResponse, class GmailMessageListItem, class GmailMessageResponse, class GmailMessagePayload, class GmailMessageHeader, class GmailMessageBody, … (+5)
- [`MailboxSyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailbox/MailboxSyncService.kt) — class MailboxSyncService, fun MailboxProviderMessage, fun String
- [`MicrosoftMailboxClient.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailbox/MicrosoftMailboxClient.kt) — class MicrosoftMailboxClient, fun Map, fun String

### `chat.gateway.integrations.mailgun`

- [`MailgunChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunChatBridgeService.kt) — class MailgunChatBridgeService, fun String, fun List, fun SendMailgunChatMessageRequest
- [`MailgunEventIngestionService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunEventIngestionService.kt) — class MailgunEventIngestionService
- [`MailgunEventRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunEventRepository.kt) — class MailgunEventRepository
- [`MailgunModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunModels.kt) — class MailgunInboundEmail, class MailgunInboundAttachmentPayload, class MailgunEventWebhookPayload, class MailgunEventWebhookSignature, class MailgunEventData, class MailgunDeliveryStatus, class MailgunEventMessage, class MailgunEventMessageHeaders, … (+3)
- [`MailgunWebhookController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunWebhookController.kt) — class MailgunWebhookController
- [`MailgunWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunWebhookVerifier.kt) — class MailgunWebhookVerifier
- [`MailgunChatBridgeServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/mailgun/MailgunChatBridgeServiceTest.kt) — class MailgunChatBridgeServiceTest, object NoopClientEmailDomainStore, class FakeMailgunChatRepository, class RecordingMailService, fun runtimeCredentialsService, fun fakeMailgunHttpClient
- [`MailgunEventIngestionServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/mailgun/MailgunEventIngestionServiceTest.kt) — class MailgunEventIngestionServiceTest, class RecordingSuppressionRecorder
- [`MailgunWebhookVerifierTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/mailgun/MailgunWebhookVerifierTest.kt) — class MailgunWebhookVerifierTest, class MutableClock, fun hmacHex

### `chat.gateway.integrations.messenger`

- [`MessengerBotService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/messenger/MessengerBotService.kt) — class MessengerBotService, class MessengerRuntimeConfiguration
- [`MessengerChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/messenger/MessengerChatBridgeService.kt) — class MessengerChatBridgeService, fun MessengerWebhookPayload, fun MessengerMessagingEvent, fun List, fun String, fun SendMessengerChatMessageRequest
- [`MessengerConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/messenger/MessengerConfiguration.kt) — class MessengerConfiguration
- [`MessengerController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/messenger/MessengerController.kt) — class MessengerController
- [`MessengerModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/messenger/MessengerModels.kt) — class MessengerSendTextMessageRequest, class MessengerRecipient, class MessengerTextMessage, class MessengerSendMessageResponse, class MessengerApiError, class MessengerWebhookPayload, class MessengerWebhookEntry, class MessengerMessagingEvent, … (+6)

### `chat.gateway.integrations.paddle`

- [`PaddleConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/paddle/PaddleConfiguration.kt) — class PaddleConfiguration
- [`PaddleWebhookController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/paddle/PaddleWebhookController.kt) — class PaddleWebhookController
- [`PaddleWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/paddle/PaddleWebhookVerifier.kt) — class PaddleWebhookVerifier
- [`PaddleWebhookVerifierTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/paddle/PaddleWebhookVerifierTest.kt) — class PaddleWebhookVerifierTest

### `chat.gateway.integrations.payments`

- [`PaymentWebhookEventAcceptanceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/payments/PaymentWebhookEventAcceptanceTest.kt) — class PaymentWebhookEventAcceptanceTest, object NoOpMailService, object NoOpEmailTemplateRenderer

### `chat.gateway.integrations.pipedrive`

- [`PipedriveCrmSyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/pipedrive/PipedriveCrmSyncService.kt) — class PipedriveCrmSyncService, class PipedriveCrmSyncSummary

### `chat.gateway.integrations.plaid`

- [`PlaidConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/plaid/PlaidConfiguration.kt) — class PlaidConfiguration
- [`PlaidFinanceSyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/plaid/PlaidFinanceSyncService.kt) — class PlaidFinanceSyncService, class PlaidFinanceSyncResult

### `chat.gateway.integrations.salesforce`

- [`SalesforceCrmSyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/salesforce/SalesforceCrmSyncService.kt) — class SalesforceCrmSyncService, class SalesforceCrmSyncSummary

### `chat.gateway.integrations.sezzle`

- [`SezzleConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/sezzle/SezzleConfiguration.kt) — class SezzleConfiguration
- [`SezzleGatewayClient.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/sezzle/SezzleGatewayClient.kt) — class SezzleGatewayClient
- [`SezzleWebhookController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/sezzle/SezzleWebhookController.kt) — class SezzleWebhookController
- [`SezzleWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/sezzle/SezzleWebhookVerifier.kt) — class SezzleWebhookVerifier
- [`SezzleWebhookVerifierTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/sezzle/SezzleWebhookVerifierTest.kt) — class SezzleWebhookVerifierTest

### `chat.gateway.integrations.shopify`

- [`ShopifyDirectorySyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/shopify/ShopifyDirectorySyncService.kt) — class ShopifyDirectorySyncService, class ShopifyDirectorySyncSummary

### `chat.gateway.integrations.slack`

- [`SlackBotService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/slack/SlackBotService.kt) — class SlackBotService, class SlackRuntimeConfiguration, fun slackApiResponseArgument
- [`SlackChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/slack/SlackChatBridgeService.kt) — class SlackChatBridgeService, fun SlackEventPayload, fun String, fun parseSlackInstant, fun SendSlackChatMessageRequest
- [`SlackConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/slack/SlackConfiguration.kt) — class SlackConfiguration
- [`SlackController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/slack/SlackController.kt) — class SlackController
- [`SlackModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/slack/SlackModels.kt) — class SlackPostMessageBody, class SlackApiResponse, class SlackPostedMessage, class SlackInboundWebhookRequest, class SlackEventPayload, class SlackFilePayload
- [`SlackWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/slack/SlackWebhookVerifier.kt) — class SlackWebhookVerifier
- [`SlackChatBridgeServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/slack/SlackChatBridgeServiceTest.kt) — class SlackChatBridgeServiceTest, class FakeSlackChatRepository, class FakeSlackBotService, fun runtimeCredentialsService, fun fakeHttpClient

### `chat.gateway.integrations.square`

- [`SquareConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/square/SquareConfiguration.kt) — class SquareConfiguration
- [`SquareWebhookController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/square/SquareWebhookController.kt) — class SquareWebhookController
- [`SquareWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/square/SquareWebhookVerifier.kt) — class SquareWebhookVerifier
- [`SquareWebhookVerifierTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/square/SquareWebhookVerifierTest.kt) — class SquareWebhookVerifierTest

### `chat.gateway.integrations.stripe`

- [`StripeConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/stripe/StripeConfiguration.kt) — class StripeConfiguration
- [`StripeWebhookController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/stripe/StripeWebhookController.kt) — class StripeWebhookController
- [`StripeWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/stripe/StripeWebhookVerifier.kt) — class StripeWebhookVerifier
- [`StripeWebhookVerifierTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/stripe/StripeWebhookVerifierTest.kt) — class StripeWebhookVerifierTest

### `chat.gateway.integrations.teams`

- [`TeamsBotService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/teams/TeamsBotService.kt) — class TeamsBotService, class TeamsRuntimeConfiguration
- [`TeamsChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/teams/TeamsChatBridgeService.kt) — class TeamsChatBridgeService, fun parseTeamsInstant, fun TeamsInboundWebhookRequest, fun String, fun SendTeamsChatMessageRequest
- [`TeamsConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/teams/TeamsConfiguration.kt) — class TeamsConfiguration
- [`TeamsController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/teams/TeamsController.kt) — class TeamsController
- [`TeamsModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/teams/TeamsModels.kt) — class TeamsMessagePayload, class TeamsPostMessageBody, class TeamsMessageResponse, class TeamsErrorResponse, class TeamsOAuthTokenResponse, class TeamsOAuthTokenRequest, class TeamsInboundWebhookRequest, class TeamsAttachmentPayload, … (+3)
- [`TeamsWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/teams/TeamsWebhookVerifier.kt) — class TeamsWebhookVerifier
- [`TeamsWebhookVerifierTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/teams/TeamsWebhookVerifierTest.kt) — class TeamsWebhookVerifierTest

### `chat.gateway.integrations.telegram`

- [`TelegramBotService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/telegram/TelegramBotService.kt) — class TelegramBotService, class TelegramRuntimeConfiguration, fun telegramApiResponseArgument
- [`TelegramChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/telegram/TelegramChatBridgeService.kt) — class TelegramChatBridgeService, fun TelegramMessagePayload, fun String, fun SendTelegramChatMessageRequest
- [`TelegramConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/telegram/TelegramConfiguration.kt) — class TelegramConfiguration
- [`TelegramController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/telegram/TelegramController.kt) — class TelegramController
- [`TelegramModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/telegram/TelegramModels.kt) — class TelegramSendMessageBody, class TelegramApiResponse, class TelegramUpdate, class TelegramMessagePayload, class TelegramPhotoSizePayload, class TelegramDocumentPayload, class TelegramVideoPayload, class TelegramAudioPayload, … (+2)
- [`TelegramWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/telegram/TelegramWebhookVerifier.kt) — class TelegramWebhookVerifier

### `chat.gateway.integrations.twilio`

- [`TwilioBillingService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioBillingService.kt) — class TwilioBillingService
- [`TwilioCallLogRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioCallLogRepository.kt) — class TwilioCallLogRepository, fun ResultSet, fun setTimestamp, fun setInt, fun String, fun java, fun Map, fun phoneDigits
- [`TwilioCallLogService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioCallLogService.kt) — class TwilioCallLogService, fun TwilioCallLogRecord, fun String
- [`TwilioChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioChatBridgeService.kt) — class TwilioChatBridgeService, fun List, fun SendTwilioChatMessageRequest, fun String
- [`TwilioConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioConfiguration.kt) — class TwilioConfiguration
- [`TwilioModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioModels.kt) — class TwilioSendMessageResponse, class TwilioInboundSms, class TwilioInboundWhatsApp, class TwilioMessageStatusCallback, class TwilioSendSmsRequest, class TwilioStartCallRequest, class TwilioVoiceTokenRequest, class TwilioVoiceTokenResponse, … (+17)
- [`TwilioSmsService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioSmsService.kt) — class TwilioSmsService
- [`TwilioVoiceService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioVoiceService.kt) — class TwilioVoiceService, class TwilioVoiceWebhookValidationConfiguration, fun String
- [`TwilioVoiceTokenService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioVoiceTokenService.kt) — class TwilioVoiceTokenService, class CallSetupClaims, class SupervisionClaims, fun conferenceNameFor, fun String
- [`TwilioWebhookController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioWebhookController.kt) — class TwilioWebhookController, fun xmlEscape
- [`TwilioWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioWebhookVerifier.kt) — class TwilioWebhookVerifier
- [`TwilioWhatsAppChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioWhatsAppChatBridgeService.kt) — class TwilioWhatsAppChatBridgeService, fun List, fun String, class ProviderSendResult, fun SendWhatsAppChatMessageRequest
- [`TwilioWhatsAppWebhookController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/twilio/TwilioWhatsAppWebhookController.kt) — class TwilioWhatsAppWebhookController
- [`TwilioCallLogRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/twilio/TwilioCallLogRepositoryTest.kt) — class TwilioCallLogRepositoryTest
- [`TwilioChatBridgeServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/twilio/TwilioChatBridgeServiceTest.kt) — class TwilioChatBridgeServiceTest, class FakeChatRepository, class FakeTwilioSmsService, fun runtimeCredentialsService, fun twilioConfiguration, fun fakeHttpClient
- [`TwilioWebhookVerifierTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/twilio/TwilioWebhookVerifierTest.kt) — class TwilioWebhookVerifierTest, fun twilioConfiguration, fun twilioSignature, fun String

### `chat.gateway.integrations.webchat`

- [`LeadCaravanChatController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/webchat/LeadCaravanChatController.kt) — class LeadCaravanChatController, class WebchatMessageRequest, class WebchatMessageResponse, class WebchatHistoryResponse
- [`WebchatChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/webchat/WebchatChatBridgeService.kt) — class WebchatChatBridgeService
- [`WebchatConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/webchat/WebchatConfiguration.kt) — class WebchatConfiguration
- [`WebchatChatBridgeServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/webchat/WebchatChatBridgeServiceTest.kt) — class WebchatChatBridgeServiceTest, class EnsuredChatArgs, class FakeWebchatChatRepository

### `chat.gateway.integrations.whatsapp`

- [`MetaWhatsAppService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/whatsapp/MetaWhatsAppService.kt) — class MetaWhatsAppService
- [`MetaWhatsAppWebhookParser.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/whatsapp/MetaWhatsAppWebhookParser.kt) — class MetaWhatsAppWebhookParser, fun MetaWhatsAppWebhookMessage, fun MetaWhatsAppWebhookMedia
- [`WhatsAppConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/whatsapp/WhatsAppConfiguration.kt) — class WhatsAppConfiguration
- [`WhatsAppModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/whatsapp/WhatsAppModels.kt) — class MetaWhatsAppTextMessageRequest, class MetaWhatsAppTextBody, class MetaWhatsAppMediaMessageRequest, class MetaWhatsAppMediaBody, class MetaWhatsAppSendMessageResponse, class MetaWhatsAppSentContact, class MetaWhatsAppSentMessage, class MetaWhatsAppWebhookPayload, … (+14)

### `chat.gateway.integrations.whop`

- [`WhopConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/whop/WhopConfiguration.kt) — class WhopConfiguration
- [`WhopWebhookController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/whop/WhopWebhookController.kt) — class WhopWebhookController
- [`WhopWebhookEvent.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/whop/WhopWebhookEvent.kt) — class WhopWebhookEvent
- [`WhopWebhookHeaders.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/whop/WhopWebhookHeaders.kt) — class WhopWebhookHeaders
- [`WhopWebhookVerificationResult.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/whop/WhopWebhookVerificationResult.kt) — interface WhopWebhookVerificationResult
- [`WhopWebhookVerifier.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/whop/WhopWebhookVerifier.kt) — class WhopWebhookVerifier

### `chat.gateway.integrations.x`

- [`XChatBridgeService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/x/XChatBridgeService.kt) — class XChatBridgeService, fun SendXChatMessageRequest
- [`XConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/x/XConfiguration.kt) — class XConfiguration
- [`XController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/x/XController.kt) — class XController
- [`XDirectMessageService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/x/XDirectMessageService.kt) — class XDirectMessageService
- [`XInboundSyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/x/XInboundSyncService.kt) — class XInboundSyncService, class XInboundSyncResult, fun XUserLookupData, fun String, fun XDirectMessageEvent
- [`XModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/x/XModels.kt) — class XDirectMessageRequest, class XDirectMessageResponse, class XDirectMessageData, class XUserLookupResponse, class XUserLookupData, class XDirectMessageEventsResponse, class XDirectMessageEvent, class XDirectMessageAttachments, … (+2)

### `chat.gateway.integrations.zendesk`

- [`ZendeskDirectorySyncService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/zendesk/ZendeskDirectorySyncService.kt) — class ZendeskDirectorySyncService, class ZendeskDirectorySyncSummary

### `chat.gateway.migration`

- [`AppShellMigrationClasspathTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/migration/AppShellMigrationClasspathTest.kt) — class AppShellMigrationClasspathTest
- [`CreativeLiveStreamingMigrationTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/migration/CreativeLiveStreamingMigrationTest.kt) — class CreativeLiveStreamingMigrationTest
- [`CreativeVideoEditorMigrationTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/migration/CreativeVideoEditorMigrationTest.kt) — class CreativeVideoEditorMigrationTest
- [`GamePersistenceMigrationTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/migration/GamePersistenceMigrationTest.kt) — class GamePersistenceMigrationTest

### `chat.gateway.notifications`

- [`ChatMessageNotificationDecisionService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/ChatMessageNotificationDecisionService.kt) — class ChatNotificationChannel, class ChatNotificationDisposition, class ChatRecipientNotificationDecision, class ChatMessageNotificationDecisionBatch, class ChatMessageNotificationDecisionService
- [`ChatMessageNotificationPersistenceService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/ChatMessageNotificationPersistenceService.kt) — class ChatMessageNotificationPersistenceService
- [`ChatNotificationController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/ChatNotificationController.kt) — class ChatNotificationController
- [`ChatNotificationDeliveryAttemptRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/ChatNotificationDeliveryAttemptRepository.kt) — class ChatNotificationDeliveryAttemptRepository
- [`ChatNotificationDeliveryPlanner.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/ChatNotificationDeliveryPlanner.kt) — class ChatNotificationDeliveryPlanner
- [`ChatNotificationModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/ChatNotificationModels.kt) — class ChatNotificationResponse, class ChatNotificationsPageResponse, class ChatNotificationsBulkUpdateResponse, class ChatPushSubscriptionRequest, class ChatPushSubscriptionResponse, class ChatNotificationRecord, class ChatPushSubscriptionRecord, class ChatNotificationDeliveryAttemptRecord
- [`ChatNotificationPreferenceSource.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/ChatNotificationPreferenceSource.kt) — interface ChatNotificationPreferenceSource, class RepositoryChatNotificationPreferenceSource
- [`ChatNotificationRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/ChatNotificationRepository.kt) — class ChatNotificationRepository, fun ResultSet
- [`ChatNotificationService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/ChatNotificationService.kt) — class ChatNotificationService
- [`ChatPushSubscriptionRepository.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/ChatPushSubscriptionRepository.kt) — class ChatPushSubscriptionRepository, fun ResultSet, fun java
- [`ChatMessageNotificationDecisionServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/notifications/ChatMessageNotificationDecisionServiceTest.kt) — class ChatMessageNotificationDecisionServiceTest, class FakeNotificationChatRepository, class FakePreferenceSource
- [`ChatNotificationDeliveryPlannerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/notifications/ChatNotificationDeliveryPlannerTest.kt) — class ChatNotificationDeliveryPlannerTest, class RecordingAttemptRepository, class FakePushSubscriptionRepository, fun notificationRecord, fun pushSubscriptionRecord
- [`ChatNotificationRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/notifications/ChatNotificationRepositoryTest.kt) — class ChatNotificationRepositoryTest
- [`ChatNotificationServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/notifications/ChatNotificationServiceTest.kt) — class ChatNotificationServiceTest, class FakeNotificationRepository, class TestPushSubscriptionRepository, fun noOpPlatformEventService, fun testSession, fun testNotificationRecord
- [`ChatPushSubscriptionRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/notifications/ChatPushSubscriptionRepositoryTest.kt) — class ChatPushSubscriptionRepositoryTest, fun pushSubscriptionRow

### `chat.gateway.orders`

- [`CheckoutServiceIdempotencyTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/orders/CheckoutServiceIdempotencyTest.kt) — class CheckoutServiceIdempotencyTest, object NoOpMailService, object NoOpEmailTemplateRenderer
- [`OfferCheckoutResolutionTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/orders/OfferCheckoutResolutionTest.kt) — class OfferCheckoutResolutionTest
- [`StripeCheckoutTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/orders/StripeCheckoutTest.kt) — class StripeCheckoutTest, object StripeNoOpMailService, object StripeNoOpEmailTemplateRenderer

### `chat.gateway.outreach`

- [`OutreachOutboundGuardServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/outreach/OutreachOutboundGuardServiceTest.kt) — class OutreachOutboundGuardServiceTest, class RecordingOutreachOutboundQueueStore, class RecordingOutreachSuppressionStore
- [`OutreachOutboundQueueRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/outreach/OutreachOutboundQueueRepositoryTest.kt) — class OutreachOutboundQueueRepositoryTest
- [`OutreachProviderBridgeGuardContractTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/outreach/OutreachProviderBridgeGuardContractTest.kt) — class OutreachProviderBridgeGuardContractTest

### `chat.gateway.platform.realtime`

- [`AblyAuthService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/platform/realtime/AblyAuthService.kt) — class AblyAuthService
- [`AblyChatPublisher.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/platform/realtime/AblyChatPublisher.kt) — class AblyChatPublisher
- [`AblyConfiguration.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/platform/realtime/AblyConfiguration.kt) — class AblyConfiguration
- [`AblyTokenController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/platform/realtime/AblyTokenController.kt) — class AblyTokenController
- [`AblyTokenRequestResponse.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/platform/realtime/AblyTokenRequestResponse.kt) — class AblyTokenRequestResponse
- [`AblyChatPublisherTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/platform/realtime/AblyChatPublisherTest.kt) — class AblyChatPublisherTest

### `chat.gateway.projects`

- [`AgentRunControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/AgentRunControllerTest.kt) — class AgentRunControllerTest
- [`AgentRunRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/AgentRunRepositoryTest.kt) — class AgentRunRepositoryTest
- [`FigmaCommentsClientTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/FigmaCommentsClientTest.kt) — class FigmaCommentsClientTest
- [`ProjectMembershipControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectMembershipControllerTest.kt) — class ProjectMembershipControllerTest
- [`ProjectMembershipRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectMembershipRepositoryTest.kt) — class ProjectMembershipRepositoryTest
- [`ProjectMembershipTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectMembershipTest.kt) — class ProjectMembershipTest
- [`ProjectRecurringTaskSchedulerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectRecurringTaskSchedulerTest.kt) — class ProjectRecurringTaskSchedulerTest
- [`ProjectTaskTemplateMutationsTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectTaskTemplateMutationsTest.kt) — class ProjectTaskTemplateMutationsTest
- [`ProjectsAccessPolicyTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsAccessPolicyTest.kt) — class ProjectsAccessPolicyTest
- [`ProjectsCollaborationControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt) — class ProjectsCollaborationControllerTest
- [`ProjectsCollaborationObservabilityTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationObservabilityTest.kt) — class ProjectsCollaborationObservabilityTest, class RecordingPlatformEventPublisher, class ThrowingPlatformEventPublisher
- [`ProjectsCollaborationRedactionTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationRedactionTest.kt) — class ProjectsCollaborationRedactionTest
- [`ProjectsCollaborationRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationRepositoryTest.kt) — class ProjectsCollaborationRepositoryTest
- [`ProjectsCollaborationServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationServiceTest.kt) — class ProjectsCollaborationServiceTest
- [`ProjectsEntityWriteControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsEntityWriteControllerTest.kt) — class ProjectsEntityWriteControllerTest
- [`ProjectsHiringControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsHiringControllerTest.kt) — class ProjectsHiringControllerTest
- [`ProjectsHiringRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsHiringRepositoryTest.kt) — class ProjectsHiringRepositoryTest
- [`ProjectsNativeRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsNativeRepositoryTest.kt) — class ProjectsNativeRepositoryTest
- [`ProjectsNotificationControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsNotificationControllerTest.kt) — class ProjectsNotificationControllerTest
- [`ProjectsNotificationRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsNotificationRepositoryTest.kt) — class ProjectsNotificationRepositoryTest
- [`ProjectsNotificationServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsNotificationServiceTest.kt) — class ProjectsNotificationServiceTest, class FakeProjectsNotificationRepository, fun testSession, fun testProjectNotificationRecord, fun noOpPlatformEventService
- [`ProjectsRbacControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsRbacControllerTest.kt) — class ProjectsRbacControllerTest
- [`ProjectsRbacRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsRbacRepositoryTest.kt) — class ProjectsRbacRepositoryTest
- [`ProjectsRealtimeTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsRealtimeTest.kt) — class ProjectsRealtimeTest
- [`ProjectsReportsControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsReportsControllerTest.kt) — class ProjectsReportsControllerTest
- [`ProjectsReportsRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsReportsRepositoryTest.kt) — class ProjectsReportsRepositoryTest
- [`ProjectsSearchControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsSearchControllerTest.kt) — class ProjectsSearchControllerTest
- [`ProjectsSearchRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsSearchRepositoryTest.kt) — class ProjectsSearchRepositoryTest
- [`ProjectsSearchServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsSearchServiceTest.kt) — class ProjectsSearchServiceTest
- [`ProjectsSlaClockRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsSlaClockRepositoryTest.kt) — class ProjectsSlaClockRepositoryTest
- [`ProjectsStateControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsStateControllerTest.kt) — class ProjectsStateControllerTest
- [`ProjectsStateRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsStateRepositoryTest.kt) — class ProjectsStateRepositoryTest
- [`ProjectsStateServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsStateServiceTest.kt) — class ProjectsStateServiceTest
- [`ProjectsStateValidationTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsStateValidationTest.kt) — class ProjectsStateValidationTest
- [`ProjectsSummaryControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsSummaryControllerTest.kt) — class ProjectsSummaryControllerTest
- [`ProjectsSummaryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsSummaryTest.kt) — class ProjectsSummaryTest
- [`ScrollsApprovalControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ScrollsApprovalControllerTest.kt) — class ScrollsApprovalControllerTest
- [`ScrollsApprovalRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ScrollsApprovalRepositoryTest.kt) — class ScrollsApprovalRepositoryTest
- [`ScrollsApprovalServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ScrollsApprovalServiceTest.kt) — class ScrollsApprovalServiceTest
- [`ScrollsDocsControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ScrollsDocsControllerTest.kt) — class ScrollsDocsControllerTest
- [`ScrollsDocsRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ScrollsDocsRepositoryTest.kt) — class ScrollsDocsRepositoryTest
- [`ScrollsDocsServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ScrollsDocsServiceTest.kt) — class ScrollsDocsServiceTest

### `chat.gateway.projects.github`

- [`ProjectsGitHubControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/github/ProjectsGitHubControllerTest.kt) — class ProjectsGitHubControllerTest
- [`ProjectsGitHubIntegrationTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/github/ProjectsGitHubIntegrationTest.kt) — class ProjectsGitHubIntegrationTest

### `chat.gateway.projects.workflows`

- [`PostgresProjectWorkflowRepositoryTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/PostgresProjectWorkflowRepositoryTest.kt) — class PostgresProjectWorkflowRepositoryTest
- [`ProjectTaskMutatorTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectTaskMutatorTest.kt) — class ProjectTaskMutatorTest
- [`ProjectWorkflowAccessTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectWorkflowAccessTest.kt) — class ProjectWorkflowAccessTest
- [`ProjectWorkflowActionPlannerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectWorkflowActionPlannerTest.kt) — class ProjectWorkflowActionPlannerTest
- [`ProjectWorkflowControllerTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectWorkflowControllerTest.kt) — class ProjectWorkflowControllerTest
- [`ProjectWorkflowDryRunMatcherTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectWorkflowDryRunMatcherTest.kt) — class ProjectWorkflowDryRunMatcherTest
- [`ProjectWorkflowExecutionSelectorTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectWorkflowExecutionSelectorTest.kt) — class ProjectWorkflowExecutionSelectorTest
- [`ProjectWorkflowGraphSerdeTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectWorkflowGraphSerdeTest.kt) — class ProjectWorkflowGraphSerdeTest
- [`ProjectWorkflowNodeCatalogTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectWorkflowNodeCatalogTest.kt) — class ProjectWorkflowNodeCatalogTest
- [`ProjectWorkflowServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectWorkflowServiceTest.kt) — class ProjectWorkflowServiceTest
- [`ProjectWorkflowTestRunCoordinatorTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectWorkflowTestRunCoordinatorTest.kt) — class ProjectWorkflowTestRunCoordinatorTest
- [`ProjectWorkflowTestRunExecutorTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectWorkflowTestRunExecutorTest.kt) — class ProjectWorkflowTestRunExecutorTest
- [`ProjectWorkflowValidationTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/workflows/ProjectWorkflowValidationTest.kt) — class ProjectWorkflowValidationTest

### `chat.gateway.scope`

- [`ScopedDataAuditTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/scope/ScopedDataAuditTest.kt) — class ScopedDataAuditTest

### `chat.gateway.security`

- [`ReversibleSecretAtRestTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/security/ReversibleSecretAtRestTest.kt) — class ReversibleSecretAtRestTest
- [`RlsTenantIsolationTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/security/RlsTenantIsolationTest.kt) — class RlsTenantIsolationTest

### `chat.gateway.serviceruns`

- [`ServiceRunTestSupport.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/serviceruns/ServiceRunTestSupport.kt) — class InMemoryServiceRunStore

### `chat.gateway.telephony`

- [`TelephonyModelsTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/telephony/TelephonyModelsTest.kt) — class TelephonyModelsTest
- [`TelephonyPolicyTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/telephony/TelephonyPolicyTest.kt) — class TelephonyPolicyTest
- [`TwilioTelephonyProviderMappingTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/telephony/TwilioTelephonyProviderMappingTest.kt) — class TwilioTelephonyProviderMappingTest

### `chat.gateway.testsupport`

- [`AuthenticatedSessionTestSupport.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/testsupport/AuthenticatedSessionTestSupport.kt) — class FixedAuthenticatedSessionProvider, fun testAuthenticatedSession
- [`ChatAuthorizationTestSupport.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/testsupport/ChatAuthorizationTestSupport.kt) — fun testChatOverrideService
- [`TestBeanProvider.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/testsupport/TestBeanProvider.kt) — class TestBeanProvider

### `chat.gateway.tools`

- [`ChatToolModels.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/tools/ChatToolModels.kt) — class ChatToolRunEnvelope, class ChatToolStatusResponse, class ChatToolServiceStatus, class ChatToolCredentialStatus
- [`ChatToolPackageRunner.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/tools/ChatToolPackageRunner.kt) — interface ChatToolPackageRunner, class ServicePackageChatToolRunner
- [`ChatToolRunAudit.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/tools/ChatToolRunAudit.kt) — interface ChatToolRunAuditPublisher, class PlatformChatToolRunAuditPublisher
- [`ChatToolRunController.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/tools/ChatToolRunController.kt) — class ChatToolRunController
- [`ChatToolRunService.kt`](../../services/chat/chat-gateway/src/main/kotlin/chat/gateway/tools/ChatToolRunService.kt) — interface ChatToolEnvironment, class SystemChatToolEnvironment, class ChatToolRunService
- [`ChatToolRunServiceTest.kt`](../../services/chat/chat-gateway/src/test/kotlin/chat/gateway/tools/ChatToolRunServiceTest.kt) — class ChatToolRunServiceTest

## creative/creative-service

_84 files._

### `chat.gateway.creative`

- [`CreativeAccessPolicy.kt`](../../services/creative/creative-service/creative/CreativeAccessPolicy.kt) — class CreativeAccessPolicy
- [`CreativeActivityLogController.kt`](../../services/creative/creative-service/creative/CreativeActivityLogController.kt) — class CreativeActivityLogController
- [`CreativeActivityLogModels.kt`](../../services/creative/creative-service/creative/CreativeActivityLogModels.kt) — object CreativeActivityFeeds, class CreativeActivityEventRecord, class CreativeActivityFeedResponse, class CreativeActivityEventAppendRequest, class CreativeActivityEventAppendResponse
- [`CreativeActivityLogRepository.kt`](../../services/creative/creative-service/creative/CreativeActivityLogRepository.kt) — class CreativeActivityLogRepository, fun ResultSet, fun PreparedStatement
- [`CreativeAiGenerationRepository.kt`](../../services/creative/creative-service/creative/CreativeAiGenerationRepository.kt) — class CreativeAiGenerationRepository
- [`CreativeAiGenerationService.kt`](../../services/creative/creative-service/creative/CreativeAiGenerationService.kt) — class CreativeAiGenerationService
- [`CreativeAiModels.kt`](../../services/creative/creative-service/creative/CreativeAiModels.kt) — class CreativeAiModelCatalog, class CreativeAiProviderDescriptor, class CreativeAiModelDescriptor, class CreativeAiQueuePolicy, class CreativeAiGenerationCreateRequest, class CreativeAiWorkflowWriteRequest, class CreativeAiWorkflowRunRequest, class CreativeAiWorkflowRunResponse, … (+7)
- [`CreativeAiProviderHttpTransport.kt`](../../services/creative/creative-service/creative/CreativeAiProviderHttpTransport.kt) — class CreativeAiProviderHttpRequest, class CreativeAiProviderHttpResponse, class CreativeAiProviderHttpTransport
- [`CreativeAiProviderRegistry.kt`](../../services/creative/creative-service/creative/CreativeAiProviderRegistry.kt) — class CreativeAiProviderRegistry
- [`CreativeAiWorkflowRepository.kt`](../../services/creative/creative-service/creative/CreativeAiWorkflowRepository.kt) — class CreativeAiWorkflowRepository
- [`CreativeAirtableDataController.kt`](../../services/creative/creative-service/creative/CreativeAirtableDataController.kt) — class CreativeAirtableDataController
- [`CreativeAirtableDataRepository.kt`](../../services/creative/creative-service/creative/CreativeAirtableDataRepository.kt) — class CreativeAirtableDataRepository, class CreativeAirtableTableSummary, class CreativeAirtableTableRef, class CreativeAirtableRecordRow, class CreativeAirtableTablePage
- [`CreativeAirtableDataService.kt`](../../services/creative/creative-service/creative/CreativeAirtableDataService.kt) — class CreativeAirtableDataService
- [`CreativeAutomationRulesController.kt`](../../services/creative/creative-service/creative/CreativeAutomationRulesController.kt) — class CreativeAutomationRulesController
- [`CreativeAutomationRulesModels.kt`](../../services/creative/creative-service/creative/CreativeAutomationRulesModels.kt) — class CreativeAutomationRuleCondition, class CreativeAutomationRuleAction, class CreativeAutomationRuleRecord, class CreativeAutomationRulesResponse, class CreativeAutomationRuleWriteRequest, class CreativeAutomationRuleValidated, object CreativeAutomationRuleTaxonomy
- [`CreativeAutomationRulesRepository.kt`](../../services/creative/creative-service/creative/CreativeAutomationRulesRepository.kt) — class CreativeAutomationRulesRepository
- [`CreativeAutomationRulesService.kt`](../../services/creative/creative-service/creative/CreativeAutomationRulesService.kt) — class CreativeAutomationRulesService, class CreativeAutomationRuleValidator
- [`CreativeBuilderPipelineController.kt`](../../services/creative/creative-service/creative/CreativeBuilderPipelineController.kt) — class CreativeBuilderPipelineController
- [`CreativeBuilderPipelineModels.kt`](../../services/creative/creative-service/creative/CreativeBuilderPipelineModels.kt) — class CreativeBuilderPipelineRecord, class CreativeBuilderPipelineListResponse, class CreativeBuilderPipelineResponse, class CreativeBuilderPipelineWriteRequest, class CreativeBuilderPipelineDeleteResponse
- [`CreativeBuilderPipelineRepository.kt`](../../services/creative/creative-service/creative/CreativeBuilderPipelineRepository.kt) — class CreativeBuilderPipelineRepository
- [`CreativeBuilderPipelineService.kt`](../../services/creative/creative-service/creative/CreativeBuilderPipelineService.kt) — class CreativeBuilderPipelineService
- [`CreativeCloudflareForSaasService.kt`](../../services/creative/creative-service/creative/CreativeCloudflareForSaasService.kt) — class CreativeCloudflareForSaasService
- [`CreativeController.kt`](../../services/creative/creative-service/creative/CreativeController.kt) — class CreativeController
- [`CreativeCopyGenerationService.kt`](../../services/creative/creative-service/creative/CreativeCopyGenerationService.kt) — class CreativeCopyGenerationService, class CreativeCopyGenerationException
- [`CreativeCopyModels.kt`](../../services/creative/creative-service/creative/CreativeCopyModels.kt) — class CreativeCopyGenerationRequest, class CreativeCopyGenerationResult
- [`CreativeCopyTemplates.kt`](../../services/creative/creative-service/creative/CreativeCopyTemplates.kt) — class CreativeCopyTypeSpec, object CreativeCopyTemplates
- [`CreativeExperimentsController.kt`](../../services/creative/creative-service/creative/CreativeExperimentsController.kt) — class CreativeExperimentsController
- [`CreativeExperimentsModels.kt`](../../services/creative/creative-service/creative/CreativeExperimentsModels.kt) — class CreativeExperimentVariant, class CreativeExperiment, class CreativeExperimentsResponse
- [`CreativeExperimentsRepository.kt`](../../services/creative/creative-service/creative/CreativeExperimentsRepository.kt) — class CreativeExperimentsRepository, fun ResultSet
- [`CreativeFrontendModels.kt`](../../services/creative/creative-service/creative/CreativeFrontendModels.kt) — class CreativeFrontendCounts, class CreativeDashboardMetric, class CreativePerformancePoint, class CreativeAudienceBreakdown, class CreativeDeviceSpend, class CreativeTopCampaign, class CreativeDashboardModel, class CreativeCampaignModel, … (+27)
- [`CreativeFrontendReadService.kt`](../../services/creative/creative-service/creative/CreativeFrontendReadService.kt) — class CreativeFrontendReadService, class CreativeFrontendDataUnavailableException
- [`CreativeFrontendRepository.kt`](../../services/creative/creative-service/creative/CreativeFrontendRepository.kt) — class CreativeFrontendRepository, fun templateFamilyForType, fun templatePlatformForType, class CreativeTemplateMetadata, fun deriveTemplateMetadata, fun defaultTemplates, class CreativeReportingBundle, class CreativeScope, … (+17)
- [`CreativeLanderInventoryController.kt`](../../services/creative/creative-service/creative/CreativeLanderInventoryController.kt) — class CreativeLanderInventoryController
- [`CreativeLanderInventoryModels.kt`](../../services/creative/creative-service/creative/CreativeLanderInventoryModels.kt) — class CreativeLanderSummary, class CreativeLanderAnalyticsTotals, class CreativeLanderListResponse, class CreativeLanderMetricPoint, class CreativeLanderDetailResponse, class CreativeLanderMetricsIngestEntry, class CreativeLanderMetricsIngestRequest, class CreativeLanderMetricsIngestResponse, … (+2)
- [`CreativeLanderInventoryRepository.kt`](../../services/creative/creative-service/creative/CreativeLanderInventoryRepository.kt) — class CreativeLanderMetricsUpsertRow, class CreativeLanderInventoryRepository
- [`CreativeLanderInventoryService.kt`](../../services/creative/creative-service/creative/CreativeLanderInventoryService.kt) — class CreativeLanderInventoryService
- [`CreativeLandingPageProjectRepository.kt`](../../services/creative/creative-service/creative/CreativeLandingPageProjectRepository.kt) — class CreativeLandingPageProjectRepository
- [`CreativeMarketingContentController.kt`](../../services/creative/creative-service/creative/CreativeMarketingContentController.kt) — class CreativeMarketingContentController
- [`CreativeMarketingContentModels.kt`](../../services/creative/creative-service/creative/CreativeMarketingContentModels.kt) — class CreativeMarketingAffiliateRecord, class CreativeMarketingAffiliateLinkRecord, class CreativeMarketingAffiliatePayoutRecord, class CreativeMarketingAffiliateTrendPoint, class CreativeMarketingAffiliatesResponse, class CreativeMarketingSettingsNotifications, class CreativeMarketingSettingsPlatform, class CreativeMarketingSettingsRecord, … (+19)
- [`CreativeMarketingContentRepository.kt`](../../services/creative/creative-service/creative/CreativeMarketingContentRepository.kt) — class CreativeMarketingContentRepository, fun ResultSet
- [`CreativeMarketingSettingsRepository.kt`](../../services/creative/creative-service/creative/CreativeMarketingSettingsRepository.kt) — class CreativeMarketingSettingsRepository
- [`CreativeMemoryHubController.kt`](../../services/creative/creative-service/creative/CreativeMemoryHubController.kt) — class CreativeMemoryHubController
- [`CreativeMemoryHubModels.kt`](../../services/creative/creative-service/creative/CreativeMemoryHubModels.kt) — object CreativeMemoryHubHorizons, object CreativeMemoryHubEventTypes, class CreativeMemoryHubEventRecord, class CreativeMemoryHubEventsResponse, class CreativeMemoryHubEventCreateRequest, class CreativeMemoryHubEventCreateResponse, class CreativeMemoryHubClearResponse, class CreativeMemoryHubDeleteResponse
- [`CreativeMemoryHubRepository.kt`](../../services/creative/creative-service/creative/CreativeMemoryHubRepository.kt) — class CreativeMemoryHubRepository, fun ResultSet, fun PreparedStatement
- [`CreativeModels.kt`](../../services/creative/creative-service/creative/CreativeModels.kt) — class CreativeOverview, class CreativeLatestSyncSummary, class CreativeRuntimeStatusResponse, class CreativeOverviewCounts, class CreativeCampaignOverviewItem, class CreativeMarketingAssetOverviewItem, class CreativeInitiativeOverviewItem, class CreativeSwipeItemOverviewItem, … (+19)
- [`CreativePostSchedulerController.kt`](../../services/creative/creative-service/creative/CreativePostSchedulerController.kt) — class CreativePostSchedulerController
- [`CreativePostSchedulerModels.kt`](../../services/creative/creative-service/creative/CreativePostSchedulerModels.kt) — object CreativeSocialPostStatus, class CreativeSocialPostMetrics, class CreativeSocialPostRecord, class CreativeSocialPostSummary, class CreativeSocialPostListResponse, class CreativeSocialPostWriteRequest, class CreativeSocialPostScheduleRequest, class CreativeSocialPostPublishMarkRequest, … (+3)
- [`CreativePostSchedulerRepository.kt`](../../services/creative/creative-service/creative/CreativePostSchedulerRepository.kt) — class CreativePostSchedulerRepository
- [`CreativePostSchedulerService.kt`](../../services/creative/creative-service/creative/CreativePostSchedulerService.kt) — class CreativePostSchedulerService
- [`CreativeProjectsDirectoryAuditSink.kt`](../../services/creative/creative-service/creative/CreativeProjectsDirectoryAuditSink.kt) — interface CreativeProjectsDirectoryAuditSink, class PostgresCreativeProjectsDirectoryAuditSink, class RecordingCreativeProjectsDirectoryAuditSink
- [`CreativeProjectsDirectoryEditConfiguration.kt`](../../services/creative/creative-service/creative/CreativeProjectsDirectoryEditConfiguration.kt) — class CreativeProjectsDirectoryEditConfiguration
- [`CreativeProjectsDirectoryEditModels.kt`](../../services/creative/creative-service/creative/CreativeProjectsDirectoryEditModels.kt) — class CreativeProjectsDirectoryChangeSetFieldKind, class CreativeProjectsDirectoryChangeSetStatus, class CreativeProjectsDirectoryAuditOutcome, class CreativeProjectsDirectoryChangeSetFieldRequest, class CreativeProjectsDirectoryChangeSetRequest, class CreativeProjectsDirectoryChangeSetField, class CreativeProjectsDirectoryChangeSet, class CreativeProjectsDirectoryApplyRequest, … (+7)
- [`CreativeProjectsDirectoryEditService.kt`](../../services/creative/creative-service/creative/CreativeProjectsDirectoryEditService.kt) — class CreativeProjectsDirectoryEditService
- [`CreativeProjectsDirectoryModels.kt`](../../services/creative/creative-service/creative/CreativeProjectsDirectoryModels.kt) — class CreativeProjectsDirectoryEntryKind, class CreativeProjectsDirectoryPromotionState, class CreativeProjectsDirectoryPublishTargetKind, class CreativeProjectsDirectoryPublishTarget, class CreativeProjectsDirectoryEntryManifest, class CreativeProjectsDirectoryEntrySummary, class CreativeProjectsDirectoryEntryDetail, class CreativeProjectsDirectorySiteDescriptor
- [`CreativeProjectsDirectoryService.kt`](../../services/creative/creative-service/creative/CreativeProjectsDirectoryService.kt) — class CreativeProjectsDirectoryService
- [`CreativeRealtime.kt`](../../services/creative/creative-service/creative/CreativeRealtime.kt) — fun creativeChannelNameForSession, fun creativeChannelName
- [`CreativeRepository.kt`](../../services/creative/creative-service/creative/CreativeRepository.kt) — class CreativeRepository
- [`CreativeRoadmapController.kt`](../../services/creative/creative-service/creative/CreativeRoadmapController.kt) — class CreativeRoadmapController
- [`CreativeRoadmapModels.kt`](../../services/creative/creative-service/creative/CreativeRoadmapModels.kt) — class CreativeRoadmapPerformance, class CreativeRoadmapCreativeRecord, class CreativeRoadmapResponse
- [`CreativeRoadmapRepository.kt`](../../services/creative/creative-service/creative/CreativeRoadmapRepository.kt) — class CreativeRoadmapRepository, fun ResultSet
- [`CreativeVideoEditorModels.kt`](../../services/creative/creative-service/creative/CreativeVideoEditorModels.kt) — class CreativeVideoMediaAssetRefWriteRequest, class CreativeVideoProjectWriteRequest, class CreativeVideoProjectPayload, class CreativeVideoProjectSummary, class CreativeVideoProjectRecord, class CreativeVideoExportSettingsWriteRequest, class CreativeVideoRenderJobCreateRequest, class CreativeVideoRenderJobRecord
- [`CreativeVideoEditorRepository.kt`](../../services/creative/creative-service/creative/CreativeVideoEditorRepository.kt) — class CreativeVideoEditorRepository
- [`CreativeVideoTimelineController.kt`](../../services/creative/creative-service/creative/CreativeVideoTimelineController.kt) — class CreativeVideoTimelineController
- [`CreativeVideoTimelineModels.kt`](../../services/creative/creative-service/creative/CreativeVideoTimelineModels.kt) — class CreativeVideoTimelineMediaAssetWriteRequest, class CreativeVideoTimelineTrackWriteRequest, class CreativeVideoTimelineClipWriteRequest, class CreativeVideoTimelineProjectWriteRequest, class CreativeVideoTimelineMediaAssetRecord, class CreativeVideoTimelineTrackRecord, class CreativeVideoTimelineClipRecord, class CreativeVideoTimelineProjectSummary, … (+2)
- [`CreativeVideoTimelineRepository.kt`](../../services/creative/creative-service/creative/CreativeVideoTimelineRepository.kt) — class CreativeVideoTimelineRepository
- [`CreativeVideoTimelineService.kt`](../../services/creative/creative-service/creative/CreativeVideoTimelineService.kt) — class CreativeVideoTimelineService
- [`CreativeVisitorFingerprintDemoModels.kt`](../../services/creative/creative-service/creative/CreativeVisitorFingerprintDemoModels.kt) — class CreativeVisitorFingerprintDemoSnapshotCreateRequest, class CreativeVisitorFingerprintDemoSnapshotResponse, class CreativeVisitorFingerprintDemoSnapshotDiagnosticResponse, class CreativeVisitorFingerprintDemoRateLimitException
- [`CreativeVisitorFingerprintDemoRepository.kt`](../../services/creative/creative-service/creative/CreativeVisitorFingerprintDemoRepository.kt) — class CreativeVisitorFingerprintDemoRepository
- [`CreativeWordOfMouthController.kt`](../../services/creative/creative-service/creative/CreativeWordOfMouthController.kt) — class CreativeWordOfMouthController
- [`CreativeWordOfMouthModels.kt`](../../services/creative/creative-service/creative/CreativeWordOfMouthModels.kt) — class CreativeWordOfMouthTrafficPointWriteRequest, class CreativeWordOfMouthTrafficImportRequest, class CreativeWordOfMouthTrafficPointRecord, class CreativeWordOfMouthTrafficResponse, class CreativeWordOfMouthMentionWriteRequest, class CreativeWordOfMouthMentionImportRequest, class CreativeWordOfMouthMentionRecord, class CreativeWordOfMouthMentionsResponse, … (+9)
- [`CreativeWordOfMouthRepository.kt`](../../services/creative/creative-service/creative/CreativeWordOfMouthRepository.kt) — class CreativeWordOfMouthRepository
- [`CreativeWordOfMouthService.kt`](../../services/creative/creative-service/creative/CreativeWordOfMouthService.kt) — class CreativeWordOfMouthService
- [`CreativeWriteModels.kt`](../../services/creative/creative-service/creative/CreativeWriteModels.kt) — class CreativeMutationResponse, class CreativeLandingPageProjectWriteRequest, class CreativeLandingPageDomainWriteRequest, class CreativeLandingPagePublishWriteRequest, class CreativeLandingPageReviewCommentWriteRequest, class CreativeLandingPageReviewApprovalWriteRequest, class CreativeCampaignWriteRequest, class CreativeStatusWriteRequest, … (+12)
- [`CreativeWriteRepository.kt`](../../services/creative/creative-service/creative/CreativeWriteRepository.kt) — class CreativeWriteRepository
- [`CreativeWriteService.kt`](../../services/creative/creative-service/creative/CreativeWriteService.kt) — class CreativeWriteService

### `chat.gateway.creative.live`

- [`CreativeLiveStreamingController.kt`](../../services/creative/creative-service/creative/live/CreativeLiveStreamingController.kt) — class CreativeLiveStreamingController
- [`CreativeLiveStreamingModels.kt`](../../services/creative/creative-service/creative/live/CreativeLiveStreamingModels.kt) — class CreativeLivePlatformDescriptor, class CreativeLiveMaskedIngest, class CreativeLiveAccountRecord, class CreativeLiveDestinationRecord, class CreativeLiveComplianceItem, class CreativeLiveEventRecord, class CreativeLiveMetricsSnapshot, class CreativeLiveEventWriteRequest, … (+5)
- [`CreativeLiveStreamingRegistry.kt`](../../services/creative/creative-service/creative/live/CreativeLiveStreamingRegistry.kt) — class CreativeLiveStreamingRegistry
- [`CreativeLiveStreamingRepository.kt`](../../services/creative/creative-service/creative/live/CreativeLiveStreamingRepository.kt) — class CreativeLiveStreamingRepository, class CreativeLiveLifecycleJobRow
- [`CreativeLiveStreamingService.kt`](../../services/creative/creative-service/creative/live/CreativeLiveStreamingService.kt) — class CreativeLiveStreamingService

### `chat.gateway.creative.live.providers`

- [`CreativeLiveProvider.kt`](../../services/creative/creative-service/creative/live/providers/CreativeLiveProvider.kt) — class CreativeLiveProviderIngest, class CreativeLivePrepareRequest, class CreativeLivePrepareResult, class CreativeLiveGoLiveRequest, class CreativeLiveGoLiveResult, class CreativeLiveStopRequest, class CreativeLiveStopResult, interface CreativeLiveProvider, … (+1)
- [`CreativeLiveProviderRegistry.kt`](../../services/creative/creative-service/creative/live/providers/CreativeLiveProviderRegistry.kt) — class CreativeLiveProviderRegistry
- [`CreativeLiveProviderStubs.kt`](../../services/creative/creative-service/creative/live/providers/CreativeLiveProviderStubs.kt) — class CloudflareStreamLiveProvider, class YouTubeLiveProvider, class FacebookLiveProvider, class TwitchLiveProvider, class ManualRtmpLiveProvider
- [`FakeLiveProvider.kt`](../../services/creative/creative-service/creative/live/providers/FakeLiveProvider.kt) — class FakeLiveProvider

## crm/crm-service

_80 files._

### `chat.gateway.crm.accountplays`

- [`CrmAccountPlayCollaborationController.kt`](../../services/crm/crm-service/crm/accountplays/CrmAccountPlayCollaborationController.kt) — class CrmAccountPlayCollaborationController
- [`CrmAccountPlayCollaborationModels.kt`](../../services/crm/crm-service/crm/accountplays/CrmAccountPlayCollaborationModels.kt) — class CrmCompanyContactRelationshipRequest, class CrmCompanyContactRelationshipResponse, class CrmBuyingRoleCreateRequest, class CrmBuyingRoleUpdateRequest, class CrmMeddpiccUpdateRequest, class CrmMeddpiccClearRequest, class CrmAccountPlayMemberUpsertRequest, class CrmAccountPlayMemberStatusRequest, … (+2)
- [`CrmAccountPlayCollaborationRepository.kt`](../../services/crm/crm-service/crm/accountplays/CrmAccountPlayCollaborationRepository.kt) — interface CrmAccountPlayCollaborationStore, class CrmAccountPlayCollaborationRepository, fun exactWorkspace, fun readWorkspace, fun workspaceRank, fun bindScope, fun bindReadScope, fun PreparedStatement
- [`CrmAccountPlayCollaborationService.kt`](../../services/crm/crm-service/crm/accountplays/CrmAccountPlayCollaborationService.kt) — class CrmAccountPlayCollaborationService
- [`CrmAccountPlayController.kt`](../../services/crm/crm-service/crm/accountplays/CrmAccountPlayController.kt) — class CrmAccountPlayController
- [`CrmAccountPlayModels.kt`](../../services/crm/crm-service/crm/accountplays/CrmAccountPlayModels.kt) — class CrmAccountPlayCreateRequest, class CrmAccountPlayUpdateRequest, class CrmAccountPlayArchiveRequest, class CrmAccountPlayListFilter, class CrmAccountPlaySummaryResponse, class CrmAccountPlayMemberResponse, class CrmBuyingCommitteeRoleResponse, class CrmMeddpiccComponentResponse, … (+9)
- [`CrmAccountPlayRepository.kt`](../../services/crm/crm-service/crm/accountplays/CrmAccountPlayRepository.kt) — interface CrmAccountPlayStore, class CrmAccountPlayRepository, class CrmAccountPlayConflictException, fun readWorkspaceClause, fun exactWorkspaceClause, fun workspaceRank, fun PreparedStatement, fun ResultSet
- [`CrmAccountPlayService.kt`](../../services/crm/crm-service/crm/accountplays/CrmAccountPlayService.kt) — class CrmAccountPlayLifecycleEvent, interface CrmAccountPlayLifecyclePublisher, class MicronautCrmAccountPlayLifecyclePublisher, class CrmAccountPlayService, class CrmAccountPlayNotFoundException

### `chat.gateway.crm.automation`

- [`CrmAutomationSideEffectExecutor.kt`](../../services/crm/crm-service/crm/automation/CrmAutomationSideEffectExecutor.kt) — class CrmAutomationSideEffectExecutor
- [`CrmAutomationSideEffectGateway.kt`](../../services/crm/crm-service/crm/automation/CrmAutomationSideEffectGateway.kt) — class CrmAutomationEmailContent, interface CrmAutomationSideEffectGateway, class DefaultCrmAutomationSideEffectGateway
- [`CrmAutomationTriggerService.kt`](../../services/crm/crm-service/crm/automation/CrmAutomationTriggerService.kt) — class CrmAutomationTriggerService

### `chat.gateway.crm.companyniches`

- [`CrmCompanyNicheController.kt`](../../services/crm/crm-service/crm/companyniches/CrmCompanyNicheController.kt) — class CrmCompanyNicheController
- [`CrmCompanyNicheModels.kt`](../../services/crm/crm-service/crm/companyniches/CrmCompanyNicheModels.kt) — class CrmCompanyNicheCreateRequest, class CrmCompanyNicheUpdateRequest, class CrmCompanyNicheRelationshipResponse, class CrmCompanyNicheRelationshipListResponse, class ResolvedCrmCompany, class ResolvedCrmNiche
- [`CrmCompanyNicheRepository.kt`](../../services/crm/crm-service/crm/companyniches/CrmCompanyNicheRepository.kt) — interface CrmCompanyNicheStore, class CrmCompanyNicheRepository, fun CrmCompanyNicheCreateRequest, fun PreparedStatement
- [`CrmCompanyNicheService.kt`](../../services/crm/crm-service/crm/companyniches/CrmCompanyNicheService.kt) — class CrmCompanyNicheService, class CrmCompanyNicheNotFoundException

### `chat.gateway.crm.companyqueue`

- [`CrmCompanyQueueModels.kt`](../../services/crm/crm-service/crm/companyqueue/CrmCompanyQueueModels.kt) — class CrmCompanyQueueScope, class CrmCompanyQueueRequest, class CrmCompanyQueueNiche, class CrmCompanyQueueUnresolvedNiche, class CrmCompanyQueueItem, class CrmCompanyQueueFacets, class CrmCompanyQueueSummary, class CrmCompanyQueueResponse
- [`CrmCompanyQueueRepository.kt`](../../services/crm/crm-service/crm/companyqueue/CrmCompanyQueueRepository.kt) — class CrmCompanyQueueRepository
- [`CrmCompanyQueueService.kt`](../../services/crm/crm-service/crm/companyqueue/CrmCompanyQueueService.kt) — class CrmCompanyQueueService

### `chat.gateway.crm.enrichment`

- [`CrmCompanyPageResearchJobService.kt`](../../services/crm/crm-service/crm/enrichment/CrmCompanyPageResearchJobService.kt) — class CrmCompanyPageResearchJobService, class PageResearchCrawl, class PageResearchResult
- [`CrmEnrichmentJobController.kt`](../../services/crm/crm-service/crm/enrichment/CrmEnrichmentJobController.kt) — class CrmEnrichmentJobController
- [`CrmEnrichmentJobModels.kt`](../../services/crm/crm-service/crm/enrichment/CrmEnrichmentJobModels.kt) — class CrmEnrichmentJobCreateRequest, class CrmEnrichmentJobRetryRequest, class CrmCompanyPageResearchJobCreateRequest, class CrmEnrichmentPromotionDecisionRequest, class CrmPageResearchEvidenceDecisionRequest, class CrmEnrichmentJobPreviewResponse, class CrmEnrichmentJobResponse, class CrmPageResearchEvidenceResponse, … (+6)
- [`CrmEnrichmentJobRepository.kt`](../../services/crm/crm-service/crm/enrichment/CrmEnrichmentJobRepository.kt) — interface CrmEnrichmentJobStore, class CrmEnrichmentJobRepository, fun workspaceClause, fun exactWorkspaceClause, fun PreparedStatement, fun java, fun ResultSet
- [`CrmEnrichmentJobService.kt`](../../services/crm/crm-service/crm/enrichment/CrmEnrichmentJobService.kt) — class CrmEnrichmentJobService, fun Any

### `chat.gateway.crm.inbound`

- [`CrmInboundWebhookConfiguration.kt`](../../services/crm/crm-service/crm/inbound/CrmInboundWebhookConfiguration.kt) — class CrmInboundWebhookConfiguration
- [`CrmInboundWebhookController.kt`](../../services/crm/crm-service/crm/inbound/CrmInboundWebhookController.kt) — class CrmInboundWebhookController
- [`CrmInboundWebhookNormalizer.kt`](../../services/crm/crm-service/crm/inbound/CrmInboundWebhookNormalizer.kt) — object CrmInboundWebhookNormalizer, class CrmInboundNormalizedSignal
- [`CrmInboundWebhookVerifier.kt`](../../services/crm/crm-service/crm/inbound/CrmInboundWebhookVerifier.kt) — object CrmInboundWebhookVerifier

### `chat.gateway.crm.invoices`

- [`CrmInvoiceController.kt`](../../services/crm/crm-service/crm/invoices/CrmInvoiceController.kt) — class CrmInvoiceController
- [`CrmInvoiceEmailTemplates.kt`](../../services/crm/crm-service/crm/invoices/CrmInvoiceEmailTemplates.kt) — object CrmInvoiceEmailTemplates
- [`CrmInvoiceModels.kt`](../../services/crm/crm-service/crm/invoices/CrmInvoiceModels.kt) — class CrmInvoiceLineItemInput, class CrmInvoiceUpsertInput, class CrmInvoiceSendInput, class CrmInvoiceRemindInput, class CrmInvoiceMarkPaidInput, class CrmInvoiceRefundInput, class CrmInvoicePaymentLinkInput, class CrmInvoiceLineItemResponse, … (+6)
- [`CrmInvoiceRepository.kt`](../../services/crm/crm-service/crm/invoices/CrmInvoiceRepository.kt) — class CrmInvoiceRow, class CrmInvoiceLineRow, class CrmInvoiceEventRow, class CrmInvoiceLineInput, class CrmInvoiceTotals, class CrmInvoiceRepository, fun scopeClause, fun PreparedStatement, … (+1)
- [`CrmInvoiceService.kt`](../../services/crm/crm-service/crm/invoices/CrmInvoiceService.kt) — class CrmInvoiceService

### `chat.gateway.crm.outreach`

- [`CrmOutreachDispatchController.kt`](../../services/crm/crm-service/crm/outreach/CrmOutreachDispatchController.kt) — class CrmOutreachDispatchController
- [`CrmOutreachDispatchModels.kt`](../../services/crm/crm-service/crm/outreach/CrmOutreachDispatchModels.kt) — class CrmMessageSendRequest, class CrmMessageSendResponse, class CrmDispatchContact
- [`CrmOutreachDispatchRepository.kt`](../../services/crm/crm-service/crm/outreach/CrmOutreachDispatchRepository.kt) — class CrmOutreachDispatchRepository, fun scopeClause, fun PreparedStatement
- [`CrmOutreachDispatchService.kt`](../../services/crm/crm-service/crm/outreach/CrmOutreachDispatchService.kt) — class CrmOutreachDispatchService, class CrmOutreachContactNotFoundException, fun String, fun CrmMessageSendRequest

### `chat.gateway.crm.records`

- [`CrmRecordController.kt`](../../services/crm/crm-service/crm/records/CrmRecordController.kt) — class CrmRecordController, class CrmRecordAccessDeniedException, class CrmRecordNotFoundException
- [`CrmRecordModels.kt`](../../services/crm/crm-service/crm/records/CrmRecordModels.kt) — class CrmNoteRecord, class CrmNoteUpsertRequest, class CrmTaskRecord, class CrmTaskUpsertRequest, class CrmTaskStatusRequest
- [`CrmRecordRepository.kt`](../../services/crm/crm-service/crm/records/CrmRecordRepository.kt) — class CrmRecordRepository, fun scopeClause, fun PreparedStatement, fun String

### `chat.gateway.crm.research`

- [`CrmResearchDocumentCatalog.kt`](../../services/crm/crm-service/crm/research/CrmResearchDocumentCatalog.kt) — class CrmResearchDocumentCatalog, class CrmResearchDocumentPathGuard
- [`CrmResearchDocumentController.kt`](../../services/crm/crm-service/crm/research/CrmResearchDocumentController.kt) — class CrmResearchDocumentController
- [`CrmResearchDocumentLinkController.kt`](../../services/crm/crm-service/crm/research/CrmResearchDocumentLinkController.kt) — class CrmResearchDocumentLinkController
- [`CrmResearchDocumentLinkModels.kt`](../../services/crm/crm-service/crm/research/CrmResearchDocumentLinkModels.kt) — class CrmResearchDocumentLinkCreateRequest, class CrmResearchDocumentLinkDeleteRequest, class CrmResearchDocumentLinkResponse, class CrmResearchDocumentSuggestionGroup, class CrmAccountPlayResearchDocumentsResponse
- [`CrmResearchDocumentLinkRepository.kt`](../../services/crm/crm-service/crm/research/CrmResearchDocumentLinkRepository.kt) — interface CrmResearchDocumentLinkStore, class CrmResearchDocumentLinkRepository, fun researchLinkSelect, fun exactWorkspace, fun readWorkspace, fun bindScope, fun PreparedStatement, fun ResultSet
- [`CrmResearchDocumentLinkService.kt`](../../services/crm/crm-service/crm/research/CrmResearchDocumentLinkService.kt) — class CrmResearchDocumentLinkService
- [`CrmResearchDocumentModels.kt`](../../services/crm/crm-service/crm/research/CrmResearchDocumentModels.kt) — class CrmResearchManifestEntry, class CrmResearchManifestCounts, class CrmResearchManifest, class CrmResearchDocumentCatalogResponse, class CrmResearchDocumentPreviewResponse

### `chat.gateway.crm.search`

- [`CrmSearchController.kt`](../../services/crm/crm-service/crm/search/CrmSearchController.kt) — class CrmSearchController
- [`CrmSearchModels.kt`](../../services/crm/crm-service/crm/search/CrmSearchModels.kt) — class CrmSearchResultResponse
- [`CrmSearchRepository.kt`](../../services/crm/crm-service/crm/search/CrmSearchRepository.kt) — class CrmSearchRepository
- [`CrmSearchService.kt`](../../services/crm/crm-service/crm/search/CrmSearchService.kt) — class CrmSearchService, class CrmSearchAccessDeniedException

### `chat.gateway.crm.sendingdomains`

- [`CrmSendingDomainController.kt`](../../services/crm/crm-service/crm/sendingdomains/CrmSendingDomainController.kt) — class CrmSendingDomainController
- [`CrmSendingDomainModels.kt`](../../services/crm/crm-service/crm/sendingdomains/CrmSendingDomainModels.kt) — class CrmSendingDomainRecord, class CrmSendingDomainUpsertRequest, class CrmSendingDomainColdEmailRequest
- [`CrmSendingDomainRepository.kt`](../../services/crm/crm-service/crm/sendingdomains/CrmSendingDomainRepository.kt) — class CrmSendingDomainRepository, class NormalizedSendingDomain, fun scopeClause, fun PreparedStatement
- [`CrmSendingDomainService.kt`](../../services/crm/crm-service/crm/sendingdomains/CrmSendingDomainService.kt) — class CrmSendingDomainService, class CrmSendingDomainAccessDeniedException, class CrmSendingDomainNotFoundException, fun normalizeSendingDomainRequest
- [`SendingDomainDnsVerifier.kt`](../../services/crm/crm-service/crm/sendingdomains/SendingDomainDnsVerifier.kt) — class SendingDomainDnsVerifier, class DnsVerificationResult, interface DnsResolver, fun spfIncludeFor, fun dkimSelectorsFor, fun evaluateSpf, fun evaluateDmarc, fun evaluateDkim, … (+2)

### `chat.gateway.crm.webhooks`

- [`CrmEventCatalog.kt`](../../services/crm/crm-service/crm/webhooks/CrmEventCatalog.kt) — class FrontendCrmEventCatalogEntry, object CrmEventCatalog
- [`CrmWebhookConfiguration.kt`](../../services/crm/crm-service/crm/webhooks/CrmWebhookConfiguration.kt) — class CrmWebhookConfiguration
- [`CrmWebhookEndpointGuard.kt`](../../services/crm/crm-service/crm/webhooks/CrmWebhookEndpointGuard.kt) — class CrmWebhookEndpointGuard, fun InetAddress
- [`CrmWebhookRuntime.kt`](../../services/crm/crm-service/crm/webhooks/CrmWebhookRuntime.kt) — class CrmWebhookEventInsert, class CrmWebhookTestDeliveryRequest, class FrontendCrmPlatformEvent, class FrontendCrmWebhookDelivery, class FrontendCrmWebhookRuntimeStatus, class CrmWebhookTestRequest, class WebhookTargetRecord, class CrmWebhookDeliveryRecord, … (+14)

### `chat.gateway.crm.writes`

- [`CrmWorkspaceWriteController.kt`](../../services/crm/crm-service/crm/writes/CrmWorkspaceWriteController.kt) — class CrmWorkspaceWriteController
- [`CrmWorkspaceWriteModels.kt`](../../services/crm/crm-service/crm/writes/CrmWorkspaceWriteModels.kt) — class CrmWorkspaceMutationResponse, class CrmPaymentProviderCheckoutRequest, class CrmTagUpsertRequest, class CrmListUpsertRequest, class CrmSegmentUpsertRequest, class CrmSuppressionUpsertRequest, class CrmAccountUpsertRequest, class CrmPaymentLinkUpsertRequest, … (+15)
- [`CrmWorkspaceWriteRepository.kt`](../../services/crm/crm-service/crm/writes/CrmWorkspaceWriteRepository.kt) — class CrmWorkspaceWriteScope, class CrmWorkspaceWriteRepository, fun scopeClause, fun codeKnownCustomPropertyDependencies, fun ResultSet, fun Map, fun PreparedStatement, fun String, … (+1)
- [`CrmWorkspaceWriteService.kt`](../../services/crm/crm-service/crm/writes/CrmWorkspaceWriteService.kt) — class CrmWorkspaceWriteService, fun String, class CrmWorkspaceWriteAccessDeniedException, class CrmWorkspaceWriteNotFoundException, class CrmWorkspaceWriteConflictException, class CrmPlannedWriteResource

### `chat.gateway.email`

- [`EmailController.kt`](../../services/crm/crm-service/email/EmailController.kt) — class EmailController
- [`EmailMailgunSender.kt`](../../services/crm/crm-service/email/EmailMailgunSender.kt) — class EmailMailgunConfiguration, class EmailDeliveryResult, interface EmailDeliverySender, class EmailMailgunSender
- [`EmailModels.kt`](../../services/crm/crm-service/email/EmailModels.kt) — class EmailScope, class EmailMessageRecord, class EmailMessageUpsertRequest, class EmailSubscriberRecord, class EmailSubscriberUpsertRequest, class EmailSubscriberImportRequest, class EmailListRecord, class EmailListUpsertRequest, … (+8)
- [`EmailPublicController.kt`](../../services/crm/crm-service/email/EmailPublicController.kt) — class EmailPublicController, fun String, fun escapeHtml, fun page
- [`EmailRepository.kt`](../../services/crm/crm-service/email/EmailRepository.kt) — class EmailRepository, class NormalizedMessage, class MessageContent, class SendHandle, class EmailArchiveView, class EmailProviderRecipientMatch, fun slug, fun scopeClause, … (+1)
- [`EmailService.kt`](../../services/crm/crm-service/email/EmailService.kt) — class EmailService, fun EmailScope

### `chat.gateway.outreach`

- [`OutreachOutboundGuardService.kt`](../../services/crm/crm-service/outreach/OutreachOutboundGuardService.kt) — class OutreachOutboundActionType, class OutreachOutboundGuardRequest, class OutreachOutboundGuardDecision, class OutreachSuppressionMatch, class OutreachOutboundSuppressedException, class OutreachAuditEventRecord, class OutreachOutboundGuardService
- [`OutreachOutboundQueueRepository.kt`](../../services/crm/crm-service/outreach/OutreachOutboundQueueRepository.kt) — interface OutreachOutboundQueueStore, interface OutreachSuppressionStore, interface OutreachSuppressionRecorder, object NoopOutreachOutboundQueueStore, object NoopOutreachSuppressionStore, class OutreachOutboundQueueRepository, fun Map, fun String

### `chat.gateway.telephony`

- [`TelephonyConfiguration.kt`](../../services/crm/crm-service/telephony/TelephonyConfiguration.kt) — class TelephonyConfiguration
- [`TelephonyController.kt`](../../services/crm/crm-service/telephony/TelephonyController.kt) — class TelephonyController
- [`TelephonyLaunchGates.kt`](../../services/crm/crm-service/telephony/TelephonyLaunchGates.kt) — object TelephonyLaunchGates
- [`TelephonyModels.kt`](../../services/crm/crm-service/telephony/TelephonyModels.kt) — object TelephonyConstants, class TelephonyLaunchBlocker, class TelephonyResponsibility, class TelephonyProviderStatus, class TelephonyTrunk, class TelephonyTrunkRecord, class TelephonyRouteRecord, class TelephonyCallRecord, … (+19)
- [`TelephonyPolicy.kt`](../../services/crm/crm-service/telephony/TelephonyPolicy.kt) — class TelephonyPolicyEngine
- [`TelephonyProvider.kt`](../../services/crm/crm-service/telephony/TelephonyProvider.kt) — interface TelephonyProvider, class TelephonyProviderConfigurationException
- [`TelephonyRepository.kt`](../../services/crm/crm-service/telephony/TelephonyRepository.kt) — class TelephonyRepository, fun ResultSet, fun PreparedStatement, fun Map, fun String, fun telephonyContactOwnerClause, fun phoneDigits
- [`TelephonyService.kt`](../../services/crm/crm-service/telephony/TelephonyService.kt) — class TelephonyService
- [`TwilioTelephonyProvider.kt`](../../services/crm/crm-service/telephony/TwilioTelephonyProvider.kt) — class TwilioTelephonyProvider, fun TwilioPhoneNumberOption, fun TwilioCallLogResponse, fun TwilioStartCallResponse, fun TwilioBillingSummaryResponse, fun normalizeTwilioCallStatus, fun normalizeTwilioDirection

## project-management/project-mangement-service

_71 files._

### `chat.gateway.projects`

- [`AgentRunController.kt`](../../services/project-management/project-mangement-service/projects/AgentRunController.kt) — class AgentRunController
- [`AgentRunModels.kt`](../../services/project-management/project-mangement-service/projects/AgentRunModels.kt) — class AgentRunRequest, class AgentRunAck, class AgentRunScorecardRow, class AgentRunScorecardsResponse
- [`AgentRunRepository.kt`](../../services/project-management/project-mangement-service/projects/AgentRunRepository.kt) — class AgentRunRepository
- [`FigmaCommentsClient.kt`](../../services/project-management/project-mangement-service/projects/FigmaCommentsClient.kt) — class FigmaCommentsClient, class FigmaFileLink, class FigmaCommentInput, class FigmaCommentsCallResult
- [`ProjectMembership.kt`](../../services/project-management/project-mangement-service/projects/ProjectMembership.kt) — class ProjectMembership, class ProjectMembershipRole
- [`ProjectMembershipController.kt`](../../services/project-management/project-mangement-service/projects/ProjectMembershipController.kt) — class ProjectMembershipController
- [`ProjectMembershipModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectMembershipModels.kt) — class ProjectMemberRecord, class ProjectMembersResponse, class AssignProjectMemberRequest
- [`ProjectMembershipRepository.kt`](../../services/project-management/project-mangement-service/projects/ProjectMembershipRepository.kt) — class ProjectMembershipRepository, fun ProjectMembershipRole
- [`ProjectNotificationModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectNotificationModels.kt) — class ProjectNotificationResponse, class ProjectNotificationsPageResponse, class ProjectNotificationsBulkUpdateResponse, class ProjectNotificationRecord
- [`ProjectRecurringTaskScheduler.kt`](../../services/project-management/project-mangement-service/projects/ProjectRecurringTaskScheduler.kt) — object ProjectRecurringTaskScheduler
- [`ProjectTaskTemplateMutations.kt`](../../services/project-management/project-mangement-service/projects/ProjectTaskTemplateMutations.kt) — object ProjectTaskTemplateMutations
- [`ProjectsAccessPolicy.kt`](../../services/project-management/project-mangement-service/projects/ProjectsAccessPolicy.kt) — object ProjectsAccessPolicy
- [`ProjectsApprovalReviewerModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectsApprovalReviewerModels.kt) — class ProjectsApprovalReviewer, class ProjectsApprovalReviewersResponse, class ProjectsApprovalReviewerInput, class ProjectsApprovalReviewerAssignRequest, class ProjectsApprovalReviewerAssignResponse, class ProjectsApprovalReminderRequest, class ProjectsApprovalReminderResponse
- [`ProjectsCollaborationController.kt`](../../services/project-management/project-mangement-service/projects/ProjectsCollaborationController.kt) — class ProjectsCollaborationController
- [`ProjectsCollaborationCrudModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectsCollaborationCrudModels.kt) — class ProjectsCollaborationRecordsResponse, class ProjectsCollaborationRecordResponse, class ProjectsCollaborationRecord, class ProjectsCollaborationRecordRequest
- [`ProjectsCollaborationModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectsCollaborationModels.kt) — class ProjectsCollaborationFeature, class ProjectsCollaborationOwnership, class ProjectsCollaborationRolePolicy, class ProjectsCollaborationCatalogResponse, object ProjectsCollaborationCatalog
- [`ProjectsCollaborationObservability.kt`](../../services/project-management/project-mangement-service/projects/ProjectsCollaborationObservability.kt) — class ProjectsCollaborationObservability
- [`ProjectsCollaborationRedaction.kt`](../../services/project-management/project-mangement-service/projects/ProjectsCollaborationRedaction.kt) — fun redactProjectsCollaborationAuditDetail, fun redactMap, fun redactValue, fun shouldRedact, fun normalizeRedactionKey
- [`ProjectsCollaborationRepository.kt`](../../services/project-management/project-mangement-service/projects/ProjectsCollaborationRepository.kt) — class ProjectsCollaborationRepository, class ProjectsCollaborationTableSpec
- [`ProjectsCollaborationService.kt`](../../services/project-management/project-mangement-service/projects/ProjectsCollaborationService.kt) — class ProjectsCollaborationService
- [`ProjectsEntityWriteController.kt`](../../services/project-management/project-mangement-service/projects/ProjectsEntityWriteController.kt) — class ProjectsEntityWriteController
- [`ProjectsEntityWriteModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectsEntityWriteModels.kt) — class ProjectFavoriteRequest
- [`ProjectsHiringController.kt`](../../services/project-management/project-mangement-service/projects/ProjectsHiringController.kt) — class ProjectsHiringController
- [`ProjectsHiringModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectsHiringModels.kt) — class ProjectsHiringApplicationRecord, class ProjectsHiringApplicationsResponse
- [`ProjectsHiringRepository.kt`](../../services/project-management/project-mangement-service/projects/ProjectsHiringRepository.kt) — class ProjectsHiringRepository
- [`ProjectsNativeModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectsNativeModels.kt) — class ProjectsScope, fun AuthenticatedSession, class ProjectTaskDependenciesRequest
- [`ProjectsNativeRepository.kt`](../../services/project-management/project-mangement-service/projects/ProjectsNativeRepository.kt) — class ProjectsNativeRepository, class ScopedCommentRecord, class ScopedSubtaskRecord, class ScopedDependencyRecord, fun scopePredicate, fun bindScope, fun bindScopeColumns, fun PreparedStatement, … (+1)
- [`ProjectsNotificationController.kt`](../../services/project-management/project-mangement-service/projects/ProjectsNotificationController.kt) — class ProjectsNotificationController
- [`ProjectsNotificationRepository.kt`](../../services/project-management/project-mangement-service/projects/ProjectsNotificationRepository.kt) — class ProjectsNotificationRepository, class ProjectNotificationTask, class ProjectNotificationTasks, class ProjectNotificationActivityLog, class ProjectNotificationCandidate
- [`ProjectsNotificationService.kt`](../../services/project-management/project-mangement-service/projects/ProjectsNotificationService.kt) — class ProjectsNotificationService
- [`ProjectsRbacController.kt`](../../services/project-management/project-mangement-service/projects/ProjectsRbacController.kt) — class ProjectsRbacController
- [`ProjectsRbacModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectsRbacModels.kt) — class ProjectsRbacPermissionRecord, class ProjectsRbacRoleRecord, class ProjectsRbacAssignmentRecord, class ProjectsRbacConfig, class ProjectsRbacResponse, class ProjectsRbacUpdateRequest, fun validateProjectsRbacConfig
- [`ProjectsRbacRepository.kt`](../../services/project-management/project-mangement-service/projects/ProjectsRbacRepository.kt) — class ProjectsRbacRepository
- [`ProjectsRealtime.kt`](../../services/project-management/project-mangement-service/projects/ProjectsRealtime.kt) — fun projectsChannelNameForSession, fun projectsChannelName
- [`ProjectsReportsController.kt`](../../services/project-management/project-mangement-service/projects/ProjectsReportsController.kt) — class ProjectsReportsController
- [`ProjectsReportsModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectsReportsModels.kt) — class ProjectsReportSubmitRequest, class ProjectsReportRecord, class ProjectsReportSubmitResponse, class ProjectsReportsResponse
- [`ProjectsReportsRepository.kt`](../../services/project-management/project-mangement-service/projects/ProjectsReportsRepository.kt) — class ProjectsReportsRepository
- [`ProjectsSearchController.kt`](../../services/project-management/project-mangement-service/projects/ProjectsSearchController.kt) — class ProjectsSearchController
- [`ProjectsSearchModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectsSearchModels.kt) — class ProjectsSearchResult, class ProjectsSearchRow
- [`ProjectsSearchRepository.kt`](../../services/project-management/project-mangement-service/projects/ProjectsSearchRepository.kt) — class ProjectsSearchRepository
- [`ProjectsSearchService.kt`](../../services/project-management/project-mangement-service/projects/ProjectsSearchService.kt) — class ProjectsSearchService
- [`ProjectsSlaClockModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectsSlaClockModels.kt) — class ProjectsSlaClockState, class ProjectsSlaClockStateResponse, class ProjectsSlaClockActionResponse, class ProjectsSlaClockEvent, class ProjectsSlaBreachEventsResponse, class ProjectsSlaReportsResponse
- [`ProjectsSlaClockRepository.kt`](../../services/project-management/project-mangement-service/projects/ProjectsSlaClockRepository.kt) — class ProjectsSlaClockRepository
- [`ProjectsStateController.kt`](../../services/project-management/project-mangement-service/projects/ProjectsStateController.kt) — class ProjectsStateController
- [`ProjectsStateModels.kt`](../../services/project-management/project-mangement-service/projects/ProjectsStateModels.kt) — class ProjectsStateResponse, class ProjectsSavedViewsResponse, class ProjectsSprintsResponse, class ProjectsAttachmentsResponse, class ProjectsTaskTemplatesResponse, class ProjectsStateRequest, class ProjectsStatePayload, class ProjectRecord, … (+33)
- [`ProjectsStateRepository.kt`](../../services/project-management/project-mangement-service/projects/ProjectsStateRepository.kt) — class ProjectsStateRepository, fun ResultSet, interface ProjectsStateWriteResult
- [`ProjectsStateService.kt`](../../services/project-management/project-mangement-service/projects/ProjectsStateService.kt) — class ProjectsStateService, fun ProjectRecord, fun TaskRecord, fun requireSavedViewMutationAllowed, fun SavedViewRecord, fun List, fun String, class ProjectsStateConflictException, … (+1)
- [`ProjectsStateValidation.kt`](../../services/project-management/project-mangement-service/projects/ProjectsStateValidation.kt) — fun isLocalDate, fun validateCrmRefs, fun validateProjectsStatePayload
- [`ProjectsSummaryController.kt`](../../services/project-management/project-mangement-service/projects/ProjectsSummaryController.kt) — class ProjectsSummaryController
- [`ScrollsApprovalController.kt`](../../services/project-management/project-mangement-service/projects/ScrollsApprovalController.kt) — class ScrollsApprovalController
- [`ScrollsApprovalModels.kt`](../../services/project-management/project-mangement-service/projects/ScrollsApprovalModels.kt) — class ScrollsApprovalReview, class ScrollsApprovalRecord, class ScrollsApprovalStoreResponse
- [`ScrollsApprovalRepository.kt`](../../services/project-management/project-mangement-service/projects/ScrollsApprovalRepository.kt) — class ScrollsApprovalRepository, fun validateScrollsApprovalRecord, fun PreparedStatement, fun ResultSet
- [`ScrollsApprovalService.kt`](../../services/project-management/project-mangement-service/projects/ScrollsApprovalService.kt) — class ScrollsApprovalService
- [`ScrollsDocsController.kt`](../../services/project-management/project-mangement-service/projects/ScrollsDocsController.kt) — class ScrollsDocsController
- [`ScrollsDocsModels.kt`](../../services/project-management/project-mangement-service/projects/ScrollsDocsModels.kt) — class ScrollsChecklistProgress, class ScrollsDocEntry, class ScrollsDocManifestResponse, class ScrollsSearchEntry, class ScrollsSearchIndexResponse, class ScrollsPostgresStatusResponse, class ScrollsMarkdownDocumentRow
- [`ScrollsDocsRepository.kt`](../../services/project-management/project-mangement-service/projects/ScrollsDocsRepository.kt) — class ScrollsDocsRepository, fun emptyStatus, fun ResultSet
- [`ScrollsDocsService.kt`](../../services/project-management/project-mangement-service/projects/ScrollsDocsService.kt) — class ScrollsDocsService, fun generatedAt, fun sourceLabel, fun toDisplayName, fun extractTitle, fun extractHeadings, fun normalizeSearchText, fun checklistProgress, … (+1)

### `chat.gateway.projects.github`

- [`ProjectsGitHubController.kt`](../../services/project-management/project-mangement-service/projects/github/ProjectsGitHubController.kt) — class ProjectsGitHubController
- [`ProjectsGitHubIntegration.kt`](../../services/project-management/project-mangement-service/projects/github/ProjectsGitHubIntegration.kt) — class ProjectsGitHubConfiguration, class ProjectsGitHubDashboardResponse, class ProjectsGitHubRepositoryDashboardItem, class ProjectsGitHubMutationResponse, class ProjectsGitHubWorktreeRequest, class ProjectsGitHubPullRequestRequest, class ProjectsGitHubActionsDispatchRequest, class ProjectsGitHubActionsRerunRequest, … (+24)

### `chat.gateway.projects.workflows`

- [`PostgresProjectWorkflowRepository.kt`](../../services/project-management/project-mangement-service/projects/workflows/PostgresProjectWorkflowRepository.kt) — interface ProjectWorkflowRunSink, interface ReserveResult, class PostgresProjectWorkflowRepository, class ScopedTaskRow, fun ScopedTaskRow
- [`ProjectTaskMutator.kt`](../../services/project-management/project-mangement-service/projects/workflows/ProjectTaskMutator.kt) — interface ProjectTaskMutator, class ProjectsStateServiceTaskMutator
- [`ProjectWorkflowActionPlanner.kt`](../../services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowActionPlanner.kt) — class PlannerTaskSnapshot, class PlannedTaskChange, object ProjectWorkflowActionPlanner
- [`ProjectWorkflowController.kt`](../../services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowController.kt) — class ProjectWorkflowController
- [`ProjectWorkflowDryRunMatcher.kt`](../../services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowDryRunMatcher.kt) — object ProjectWorkflowDryRunMatcher
- [`ProjectWorkflowExecutionSelector.kt`](../../services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowExecutionSelector.kt) — object ProjectWorkflowExecutionSelector
- [`ProjectWorkflowModels.kt`](../../services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowModels.kt) — class ProjectWorkflowScope, class ProjectWorkflowStatus, class ProjectWorkflowRunStatus, class ProjectWorkflowRunTriggerSource, class ProjectWorkflowNodePosition, class ProjectWorkflowNodeInstance, class ProjectWorkflowEdge, class ProjectWorkflowGraph, … (+18)
- [`ProjectWorkflowNodeCatalog.kt`](../../services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowNodeCatalog.kt) — class ProjectWorkflowNodeKind, class ProjectWorkflowPortDataType, class ProjectWorkflowNodePort, class ProjectWorkflowNodeConfigProperty, class ProjectWorkflowNodeConfigSchema, class ProjectWorkflowNodePorts, class ProjectWorkflowNodeDefinition, object ProjectWorkflowNodeCatalog
- [`ProjectWorkflowService.kt`](../../services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowService.kt) — class ProjectWorkflowService
- [`ProjectWorkflowTestRunCoordinator.kt`](../../services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowTestRunCoordinator.kt) — interface ProjectWorkflowDefinitionReader, class ProjectWorkflowTestRunCoordinator
- [`ProjectWorkflowTestRunExecutor.kt`](../../services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowTestRunExecutor.kt) — class ProjectWorkflowTestRunExecutor, fun TaskRecord
- [`ProjectWorkflowValidation.kt`](../../services/project-management/project-mangement-service/projects/workflows/ProjectWorkflowValidation.kt) — class ProjectWorkflowValidationCode, class ProjectWorkflowValidationIssue, object ProjectWorkflowGraphValidator

## App-Shell/model-management

_48 files._

### `generator.archive.analysis`

- [`FetchAllSchemaInputRecordsAnalysis.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/archive/analysis/FetchAllSchemaInputRecordsAnalysis.kt) — class SchemaInputFetchAnalysisWriter
- [`SchemaInputAnalysisGraphHtmlGenerator.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/archive/analysis/SchemaInputAnalysisGraphHtmlGenerator.kt) — class SchemaInputAnalysisGraphHtmlGenerator, class AnalysisMarkdown, class AnalysisMarkdownTable, class AnalysisMarkdownField, class AnalysisMarkdownLink, class AnalysisGraphData, class AnalysisGraphNode, class AnalysisGraphField, … (+4)
- [`SchemaInputAnalysisGraphHtmlGeneratorTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/archive/analysis/SchemaInputAnalysisGraphHtmlGeneratorTest.kt) — class SchemaInputAnalysisGraphHtmlGeneratorTest
- [`SchemaInputFetchAnalysisWriterTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/archive/analysis/SchemaInputFetchAnalysisWriterTest.kt) — class SchemaInputFetchAnalysisWriterTest

### `generator.archive.cli`

- [`FetchAllSchemaInputRecords.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/archive/cli/FetchAllSchemaInputRecords.kt) — fun main
- [`FetchAllSchemaInputRecordsArgs.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/archive/cli/FetchAllSchemaInputRecordsArgs.kt) — class FetchAllSchemaInputRecordsOptions, object FetchAllSchemaInputRecordsArgs
- [`FetchAllSchemaInputRecordsArgsTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/archive/cli/FetchAllSchemaInputRecordsArgsTest.kt) — class FetchAllSchemaInputRecordsArgsTest

### `generator.archive.fetch`

- [`ExistingSchemaInputDataProcessor.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/archive/fetch/ExistingSchemaInputDataProcessor.kt) — class ExistingSchemaInputDataProcessor
- [`SchemaInputPageArchiver.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/archive/fetch/SchemaInputPageArchiver.kt) — class SchemaInputPageArchiver, class SchemaInputFetchSummary, class SchemaInputTableFetchSummary, class SchemaInputPageData, class SchemaInputPageFileWriter, class SchemaInputMergedFieldsFileWriter, class SchemaInputRecordFetchException, fun JsonNode, … (+5)
- [`ExistingSchemaInputDataProcessorTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/archive/fetch/ExistingSchemaInputDataProcessorTest.kt) — class ExistingSchemaInputDataProcessorTest
- [`SchemaInputMergedFieldsFileWriterTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/archive/fetch/SchemaInputMergedFieldsFileWriterTest.kt) — class SchemaInputMergedFieldsFileWriterTest
- [`SchemaInputPageFileWriterTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/archive/fetch/SchemaInputPageFileWriterTest.kt) — class SchemaInputPageFileWriterTest

### `generator.archive.planning`

- [`FetchAllSchemaInputRecordsPlanner.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/archive/planning/FetchAllSchemaInputRecordsPlanner.kt) — class SchemaInputFetchTable, class FetchAllSchemaInputRecordsPlan, fun paginatedDir, object FetchAllSchemaInputRecordsPlanner, fun String, fun mergedFileName
- [`FetchAllSchemaInputRecordsPlannerTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/archive/planning/FetchAllSchemaInputRecordsPlannerTest.kt) — class FetchAllSchemaInputRecordsPlannerTest

### `generator.backendcrud`

- [`BackendCrudGeneratorTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/backendcrud/BackendCrudGeneratorTest.kt) — class BackendCrudGeneratorTest

### `generator.backendcrud.cli`

- [`GenerateBackendCrudFromGeneratedModels.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/backendcrud/cli/GenerateBackendCrudFromGeneratedModels.kt) — fun main, class CliOptions
- [`GenerateBackendCrudFromGeneratedModelsArgsTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/backendcrud/cli/GenerateBackendCrudFromGeneratedModelsArgsTest.kt) — class GenerateBackendCrudFromGeneratedModelsArgsTest

### `generator.backendcrud.generation`

- [`BackendCrudGenerator.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/backendcrud/generation/BackendCrudGenerator.kt) — class BackendCrudGeneratorOptions, class BackendCrudGeneratorResult, class BackendCrudGenerator, class OutputFile, class BackendCrudEmitter, class JsonbValue, fun generatedCrudDb, fun emitChildCollectionHelper, … (+4)

### `generator.backendcrud.model`

- [`BackendCrudManifest.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/backendcrud/model/BackendCrudManifest.kt) — class BackendCrudManifest, class BackendCrudDomainManifest, class BackendCrudModelManifest, class BackendCrudPropertyManifest, class BackendCrudRelationCandidate, class BackendCrudEnumManifest, class BackendCrudSummary

### `generator.backendcrud.planning`

- [`BackendCrudPlanning.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/backendcrud/planning/BackendCrudPlanning.kt) — class GeneratedCrudAuthPolicy, class BackendCrudDomainConfig, class BackendCrudAggregateOverride, class BackendCrudRelationalColumnConfig, class BackendCrudChildCollectionConfig, class BackendCrudJoinCollectionConfig, class BackendCrudConfig, class BackendCrudProperty, … (+11)

### `generator.provider.catalog`

- [`ProviderDataCatalog.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/provider/catalog/ProviderDataCatalog.kt) — class ProviderDataCatalog, class ProviderDataCatalogEntry, object ProviderDataCatalogLoader, object ProviderDataCatalogValidator
- [`ProviderDataCatalogTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/provider/catalog/ProviderDataCatalogTest.kt) — class ProviderDataCatalogTest

### `generator.schema.cli`

- [`CreateSchemaInputSchemas.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/schema/cli/CreateSchemaInputSchemas.kt) — fun main, class CliOptions

### `generator.schema.generation`

- [`ClientTransportGenerator.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/schema/generation/ClientTransportGenerator.kt) — class ClientTransportGenerator, class RenderedClientProperty, class TransportFieldType, class ClientTableNameRegistry, class ClientPropertyNameRegistry, fun JsonNode, fun String
- [`DomainModelGenerator.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/schema/generation/DomainModelGenerator.kt) — class DomainModelGenerator, class RelationshipPlanner, class PlannedGraph, class LinkDecision, class RenderedDomainProperty, class ReferenceModel, class ReferenceProperty, class TableNameRegistry, … (+4)
- [`FieldTypeMapping.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/schema/generation/FieldTypeMapping.kt) — object FieldTypeMapping, class SchemaInputTypeDescriptor, class ResolvedFieldType, fun JsonNode
- [`GeneratedSourceWriter.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/schema/generation/GeneratedSourceWriter.kt) — class GeneratedSourceFile, class GeneratedSourceWriter
- [`SchemaNameNormalizer.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/schema/generation/SchemaNameNormalizer.kt) — object SchemaNameNormalizer, fun String, fun SchemaInputFieldSchema
- [`ClientTransportGeneratorTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/schema/generation/ClientTransportGeneratorTest.kt) — class ClientTransportGeneratorTest, fun linkedOptions
- [`DomainModelGeneratorTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/schema/generation/DomainModelGeneratorTest.kt) — class DomainModelGeneratorTest, fun linkedOptions

### `generator.schema.graph`

- [`SchemaGraphHtmlGenerator.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/schema/graph/SchemaGraphHtmlGenerator.kt) — class SchemaGraphHtmlGenerator, class GraphCycleAnalyzer, class GraphCycleAnalysis, class RawGraphEdge, class DirectedPair, class GraphHtmlData, class GraphNode, class GraphLinkedField, … (+1)

### `generator.shared.runtime`

- [`SchemaInputRetryPolicy.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/shared/runtime/SchemaInputRetryPolicy.kt) — class SchemaInputRetryPolicy, class RetryDelay, class RequestPacer, fun interface, object ThreadSleeper
- [`SchemaInputRetryPolicyTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/shared/runtime/SchemaInputRetryPolicyTest.kt) — class SchemaInputRetryPolicyTest, class SequenceRandom

### `generator.shared.schema_input.metadata`

- [`SchemaInputClient.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/shared/schema_input/metadata/SchemaInputClient.kt) — class SchemaInputClient, class SchemaInputApiException, fun JsonNode
- [`SchemaInputMetadataModels.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/shared/schema_input/metadata/SchemaInputMetadataModels.kt) — class SchemaInputBaseSummary, class SchemaInputBaseSchema, class SchemaInputTableSchema, class SchemaInputFieldSchema
- [`StoredSchemaInputSchemaLoader.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/shared/schema_input/metadata/StoredSchemaInputSchemaLoader.kt) — class StoredSchemaInputSchemaLoader

### `generator.shared.schema_input.records`

- [`SchemaInputRecordApiClient.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/shared/schema_input/records/SchemaInputRecordApiClient.kt) — class SchemaInputRecordApiClient, class SchemaInputRawPageResponse

### `generator.tsinventory.cli`

- [`GenerateKotlinModelsFromTsInventory.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/tsinventory/cli/GenerateKotlinModelsFromTsInventory.kt) — fun main, class CliOptions
- [`GenerateKotlinModelsFromTsInventoryArgsTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/tsinventory/cli/GenerateKotlinModelsFromTsInventoryArgsTest.kt) — class GenerateKotlinModelsFromTsInventoryArgsTest

### `generator.tsinventory.generation`

- [`KotlinModelEmitter.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/tsinventory/generation/KotlinModelEmitter.kt) — class KotlinModelEmitter
- [`TsInventoryKotlinGenerator.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/tsinventory/generation/TsInventoryKotlinGenerator.kt) — class TsInventoryKotlinGeneratorOptions, class TsInventoryKotlinGenerationResult, class TsInventoryKotlinGenerator
- [`TsInventoryKotlinGeneratorTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/tsinventory/generation/TsInventoryKotlinGeneratorTest.kt) — class TsInventoryKotlinGeneratorTest

### `generator.tsinventory.loader`

- [`TsInventoryLoader.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/tsinventory/loader/TsInventoryLoader.kt) — class TsInventoryLoader

### `generator.tsinventory.model`

- [`TsInventoryModel.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/tsinventory/model/TsInventoryModel.kt) — class TsInventory, interface TsDeclaration, class TsInterfaceDeclaration, class TsTypeAliasDeclaration, class TsEnumDeclaration, class TsEnumMember, class TsProperty, class TsIndexSignature, … (+15)

### `generator.tsinventory.planning`

- [`KotlinModelPlanner.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/tsinventory/planning/KotlinModelPlanner.kt) — class KotlinGenerationPlan, class KotlinFilePlan, interface KotlinDeclarationPlan, class KotlinDataClassPlan, class KotlinEnumPlan, class KotlinTypeAliasPlan, class KotlinSealedInterfacePlan, class KotlinEnumValuePlan, … (+5)

### `generator.usedfields`

- [`UsedFieldModelGenerator.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/usedfields/UsedFieldModelGenerator.kt) — class UsedFieldModelGenerator, class UsedFieldModelGeneratorOptions, class UsedFieldModelManagementResult, class SourceModelTarget, class UsedFieldSection, class UsedFieldEntry, class ParsedSourceModel, class SourceModelProperty, … (+6)
- [`UsedFieldModelGeneratorTest.kt`](../../services/App-Shell/model-management/generator/src/test/kotlin/generator/usedfields/UsedFieldModelGeneratorTest.kt) — class UsedFieldModelGeneratorTest

### `generator.usedfields.cli`

- [`GenerateUsedFieldModels.kt`](../../services/App-Shell/model-management/generator/src/main/kotlin/generator/usedfields/cli/GenerateUsedFieldModels.kt) — fun main, class UsedFieldCliOptions

## game/game-service

_43 files._

### `chat.gateway.game`

- [`GameAccessPolicy.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameAccessPolicy.kt) — object GameAccessPolicy
- [`GameAssetApiModels.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameAssetApiModels.kt) — class CreateGameAssetRequest, class UpdateGameAssetRequest, class GameAssetResponse, class GameAssetListResponse, class CreateGameAssetBundleRequest, class GameAssetBundleResponse, class GameAssetBundleListResponse, class AddBundleItemRequest, … (+5)
- [`GameAssetController.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameAssetController.kt) — class GameAssetController
- [`GameAssetModels.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameAssetModels.kt) — class GameAssetDefinitionRow, class GameAssetBundleRow, class GameAssetBundleItemRow
- [`GameAssetRepository.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameAssetRepository.kt) — interface GameAssetRepository, interface GameAssetTx, class JdbcGameAssetRepository, class JdbcGameAssetTx, fun java
- [`GameAssetService.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameAssetService.kt) — class GameAssetService
- [`GameContentModels.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameContentModels.kt) — class GamePrefab, class GamePrefabInstance, class GameScene, class CompiledGameScene, class GameSceneCompiler
- [`GameController.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameController.kt) — class GameController
- [`GameEconomyAccessPolicy.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameEconomyAccessPolicy.kt) — object GameEconomyAccessPolicy
- [`GameEconomyApiModels.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameEconomyApiModels.kt) — class CreateGameItemRequest, class GameItemResponse, class GameItemListResponse, class GrantInventoryRequest, class ConsumeInventoryRequest, class GameInventoryResponse, class GameInventoryItemResponse, class CreditWalletRequest, … (+19)
- [`GameEconomyController.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameEconomyController.kt) — class GameEconomyController
- [`GameEconomyModels.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameEconomyModels.kt) — class GameItemRow, class GameInventoryItemRow, class GameWalletRow, class GameLoadoutRow, class GameLoadoutSlotRow, class GameGuildRow, class GameGuildMemberRow, class GameAuctionRow, … (+1)
- [`GameEconomyRepository.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameEconomyRepository.kt) — interface GameEconomyTx, interface GameEconomyRepository, class JdbcGameEconomyRepository, class JdbcGameEconomyTx, fun java
- [`GameEconomyService.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameEconomyService.kt) — class GameEconomyService
- [`GameEngineGenerator.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameEngineGenerator.kt) — class GameEngineGenerator, object PhysicsContracts, object Physics
- [`GameEngineModels.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameEngineModels.kt) — class Vec2, class EntityAttributes, class RngState, class RandomRange, class RandomChoice, class GameKind, class Integration, class ColliderKind, … (+19)
- [`GameGameplayRuntime.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameGameplayRuntime.kt) — object GameAttributeSupport, class RandomDoubleDraw, class RandomChoiceDraw, object DeterministicRng, class PreparedCommandStep, object GameCommandRuntime
- [`GameIngestionConfiguration.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameIngestionConfiguration.kt) — class GameIngestionConfiguration
- [`GameModels.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameModels.kt) — class GameStatusResponse
- [`GamePersistenceStore.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GamePersistenceStore.kt) — class GameSessionCheckpointPayload, class GameSessionSaveRecord, interface GameSessionCheckpointStore, class InMemoryGameSessionCheckpointStore, class JdbcGameSessionCheckpointStore, interface GameLeaderboardStore, class InMemoryGameLeaderboardStore, class JdbcGameLeaderboardStore
- [`GameRulesEngine.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameRulesEngine.kt) — class GameRulesEngine
- [`GameRulesModels.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameRulesModels.kt) — class Region, class TriggerType, class AttributeComparison, class GameCondition, class ScoreRule, class GameEffectType, class GameEffect, class EffectRule, … (+6)
- [`GameService.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameService.kt) — class GameService
- [`GameSessionModels.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameSessionModels.kt) — class GameSession, class GameSessionRole, class GameSessionParticipant, class RuntimeEntityIdStrategy, class SessionParticipantRequest, class BodyOwnershipRequest, class GameSessionRuntimeOptions, class GameSessionRuntime, … (+27)
- [`GameSessionService.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameSessionService.kt) — class GameSessionService, class GameSessionTickRunResult
- [`GameSessionStore.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameSessionStore.kt) — interface GameSessionStore, class InMemoryGameSessionStore
- [`GameSessionTickWorker.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameSessionTickWorker.kt) — class GameSessionTickWorkerConfiguration, class GameSessionTickWorker
- [`GameSystemAssets.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameSystemAssets.kt) — class GameSystemManifestRow
- [`GameTitleApiModels.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameTitleApiModels.kt) — class CreateGameTitleRequest, class UpdateGameTitleRequest, class GameTitleResponse, class GameTitleListResponse
- [`GameTitleController.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameTitleController.kt) — class GameTitleController
- [`GameTitleModels.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameTitleModels.kt) — class GameTitleRow
- [`GameTitleRepository.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameTitleRepository.kt) — interface GameTitleRepository, interface GameTitleTx, class JdbcGameTitleRepository, class JdbcGameTitleTx, fun java
- [`GameTitleService.kt`](../../services/game/game-service/src/main/kotlin/chat/gateway/game/GameTitleService.kt) — class GameTitleService
- [`GameAccessPolicyTest.kt`](../../services/game/game-service/src/test/kotlin/chat/gateway/game/GameAccessPolicyTest.kt) — class GameAccessPolicyTest
- [`GameAssetServiceTest.kt`](../../services/game/game-service/src/test/kotlin/chat/gateway/game/GameAssetServiceTest.kt) — class GameAssetServiceTest
- [`GameEconomyServiceTest.kt`](../../services/game/game-service/src/test/kotlin/chat/gateway/game/GameEconomyServiceTest.kt) — class GameEconomyServiceTest
- [`GameEngineGeneratorTest.kt`](../../services/game/game-service/src/test/kotlin/chat/gateway/game/GameEngineGeneratorTest.kt) — class GameEngineGeneratorTest
- [`GameRulesEngineTest.kt`](../../services/game/game-service/src/test/kotlin/chat/gateway/game/GameRulesEngineTest.kt) — class GameRulesEngineTest
- [`GameSessionServiceTest.kt`](../../services/game/game-service/src/test/kotlin/chat/gateway/game/GameSessionServiceTest.kt) — class GameSessionServiceTest
- [`GameTitleServiceTest.kt`](../../services/game/game-service/src/test/kotlin/chat/gateway/game/GameTitleServiceTest.kt) — class GameTitleServiceTest
- [`InMemoryGameAssetRepository.kt`](../../services/game/game-service/src/test/kotlin/chat/gateway/game/InMemoryGameAssetRepository.kt) — class InMemoryGameAssetRepository, class InMemoryGameAssetTx
- [`InMemoryGameEconomyRepository.kt`](../../services/game/game-service/src/test/kotlin/chat/gateway/game/InMemoryGameEconomyRepository.kt) — class InMemoryGameEconomyRepository, class InMemoryGameEconomyTx
- [`InMemoryGameTitleRepository.kt`](../../services/game/game-service/src/test/kotlin/chat/gateway/game/InMemoryGameTitleRepository.kt) — class InMemoryGameTitleRepository, class InMemoryGameTitleTx

## product/product-service

_43 files._

### `chat.gateway.orders`

- [`CheckoutController.kt`](../../services/product/product-service/orders/CheckoutController.kt) — class CheckoutController
- [`CheckoutModels.kt`](../../services/product/product-service/orders/CheckoutModels.kt) — class CreateCheckoutRequest, class CheckoutResponse, class CheckoutProduct
- [`CheckoutProductCatalog.kt`](../../services/product/product-service/orders/CheckoutProductCatalog.kt) — class CheckoutProductCatalog
- [`CheckoutService.kt`](../../services/product/product-service/orders/CheckoutService.kt) — class CheckoutService, fun customCheckoutProductFromRequest, fun java, fun squareCheckoutRequestBody, fun stripeCheckoutSessionRequestBody
- [`CreateOrderCommand.kt`](../../services/product/product-service/orders/CreateOrderCommand.kt) — class CreateOrderCommand
- [`CreateOrderRequest.kt`](../../services/product/product-service/orders/CreateOrderRequest.kt) — class CreateOrderRequest
- [`OfferCheckoutController.kt`](../../services/product/product-service/orders/OfferCheckoutController.kt) — class OfferCheckoutController
- [`OfferCheckoutResolver.kt`](../../services/product/product-service/orders/OfferCheckoutResolver.kt) — fun requireOfferProvider, fun buildCheckoutRequestFromOffer
- [`OrderController.kt`](../../services/product/product-service/orders/OrderController.kt) — class OrderController
- [`OrderEnums.kt`](../../services/product/product-service/orders/OrderEnums.kt) — class OrderProvider, class OrderStatus
- [`OrderNotFoundException.kt`](../../services/product/product-service/orders/OrderNotFoundException.kt) — class OrderNotFoundException, class OrderCheckoutReferenceNotFoundException
- [`OrderRecord.kt`](../../services/product/product-service/orders/OrderRecord.kt) — class OrderRecord
- [`OrderRepository.kt`](../../services/product/product-service/orders/OrderRepository.kt) — class OrderRepository, class FullOrderRow, class OrderInsertRow, class OrderProjection, class OrderCheckoutUpdateRow, class OrderPaymentUpdateRow, class OrderFailureUpdateRow, class OrderPaymentUpdateByCheckoutRow, … (+4)
- [`OrderResponse.kt`](../../services/product/product-service/orders/OrderResponse.kt) — class OrderResponse
- [`OrderService.kt`](../../services/product/product-service/orders/OrderService.kt) — class OrderService, fun OrderRecord

### `chat.gateway.product`

- [`ProductAccessPolicy.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductAccessPolicy.kt) — object ProductAccessPolicy
- [`ProductController.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductController.kt) — class ProductController
- [`ProductInventoryPostingService.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductInventoryPostingService.kt) — class ProductInventoryPostingService
- [`ProductModels.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductModels.kt) — class ProductCatalogSummary, class ProductSkuSummary, class ProductFulfillmentNodeSummary, class ProductShipmentSummary, class ProductReviewSummary, class ProductOfferSummary, class ProductSeasonalOfferSummary, class ProductSeasonalOfferDetail, … (+45)
- [`ProductPlanningRepository.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductPlanningRepository.kt) — class ProductReplenishmentPolicyInputRow, class ProductReplenishmentSuggestionRow, class ProductReplenishmentRunRow, class ProductAtpRow, class ProductSuggestionResolved, interface ProductPlanningReadRepository, interface ProductPlanningWriteRepository, class JdbcProductPlanningRepository, … (+3)
- [`ProductPlanningService.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductPlanningService.kt) — class ProductPlanningService
- [`ProductProcurementRepository.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductProcurementRepository.kt) — class ProductPurchaseOrderRow, class ProductPurchaseOrderLineRow, class ProductPurchaseOrderDetailRow, class ProductPurchaseOrderCreateCommand, class ProductPurchaseOrderLineCommand, class ProductPurchaseOrderCreateResult, class ProductGoodsReceiptLineCommand, class ProductGoodsReceiptPersistResult, … (+9)
- [`ProductProcurementService.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductProcurementService.kt) — class ProductProcurementService
- [`ProductRepository.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductRepository.kt) — class ProductOverviewData, class ProductMutationWriteResult, class ProductInventoryPostingResult, class ProductInventoryPostingCommand, interface ProductReadRepository, interface ProductWriteRepository, interface ProductInventoryReadRepository, class ProductInventoryMovementFilter, … (+7)
- [`ProductReturnsRepository.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductReturnsRepository.kt) — class ProductReturnOrderRow, class ProductReturnOrderLineRow, class ProductReturnOrderDetailRow, class ProductReturnCreateCommand, class ProductReturnLineCommand, class ProductReturnCreateResult, class ProductBackorderRow, class ProductBackorderCreateCommand, … (+17)
- [`ProductReturnsService.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductReturnsService.kt) — class ProductReturnsService
- [`ProductSearchController.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductSearchController.kt) — class ProductSearchController
- [`ProductSearchModels.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductSearchModels.kt) — class ProductSearchResultResponse
- [`ProductSearchRepository.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductSearchRepository.kt) — class ProductSearchRepository
- [`ProductSearchService.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductSearchService.kt) — class ProductSearchService
- [`ProductService.kt`](../../services/product/product-service/src/main/kotlin/chat/gateway/product/ProductService.kt) — class ProductService
- [`ProductAccessPolicyTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductAccessPolicyTest.kt) — class ProductAccessPolicyTest
- [`ProductInventoryPostingRepositoryTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductInventoryPostingRepositoryTest.kt) — class ProductInventoryPostingRepositoryTest
- [`ProductInventoryPostingServiceTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductInventoryPostingServiceTest.kt) — class ProductInventoryPostingServiceTest
- [`ProductPlanningRepositoryTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductPlanningRepositoryTest.kt) — class ProductPlanningRepositoryTest
- [`ProductPlanningServiceTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductPlanningServiceTest.kt) — class ProductPlanningServiceTest
- [`ProductProcurementRepositoryTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductProcurementRepositoryTest.kt) — class ProductProcurementRepositoryTest
- [`ProductProcurementServiceTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductProcurementServiceTest.kt) — class ProductProcurementServiceTest
- [`ProductRepositoryTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductRepositoryTest.kt) — class ProductRepositoryTest
- [`ProductReturnsRepositoryTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductReturnsRepositoryTest.kt) — class ProductReturnsRepositoryTest
- [`ProductReturnsServiceTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductReturnsServiceTest.kt) — class ProductReturnsServiceTest
- [`ProductSearchRepositoryTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductSearchRepositoryTest.kt) — class ProductSearchRepositoryTest
- [`ProductServiceTest.kt`](../../services/product/product-service/src/test/kotlin/chat/gateway/product/ProductServiceTest.kt) — class ProductServiceTest, class CapturingProductRepository

## experience/experience-service

_33 files._

### `chat.gateway.experience.analytics`

- [`ExperienceAnalyticsController.kt`](../../services/experience/experience-service/experience/analytics/ExperienceAnalyticsController.kt) — class ExperienceAnalyticsController
- [`ExperienceAnalyticsModels.kt`](../../services/experience/experience-service/experience/analytics/ExperienceAnalyticsModels.kt) — class QuestionDropoffRow, class QuestionDropoffResponse, class QuestionDropoffLiveUpdate, fun experienceLiveChannel, class PlacementPerformanceRow, class PlacementPerformanceResponse, fun placementPerformanceRow, fun questionDropoffRow
- [`ExperienceAnalyticsRepository.kt`](../../services/experience/experience-service/experience/analytics/ExperienceAnalyticsRepository.kt) — class ExperienceAnalyticsRepository, class QuestionDropoffAggregate, class PlacementPerformanceAggregate
- [`ExperienceLiveFeedPublisher.kt`](../../services/experience/experience-service/experience/analytics/ExperienceLiveFeedPublisher.kt) — class ExperienceLiveFeedPublisher
- [`ExperienceRealtimeTokenController.kt`](../../services/experience/experience-service/experience/analytics/ExperienceRealtimeTokenController.kt) — class ExperienceRealtimeTokenController

### `chat.gateway.experience.collect`

- [`ConsentFilter.kt`](../../services/experience/experience-service/experience/collect/ConsentFilter.kt) — class ConsentFilter, class ConsentRepository
- [`ExperienceCollectorController.kt`](../../services/experience/experience-service/experience/collect/ExperienceCollectorController.kt) — class ExperienceCollectorController
- [`ExperienceCollectorModels.kt`](../../services/experience/experience-service/experience/collect/ExperienceCollectorModels.kt) — class ConsentState, class Utm, class ExperienceEventEnvelope, class CollectRequest, class CollectError, class CollectResponse, class ExperienceScope, class TenantStampedEnvelope
- [`ExperienceEventPublisher.kt`](../../services/experience/experience-service/experience/collect/ExperienceEventPublisher.kt) — class ExperienceEventPublisher, fun PreparedStatement
- [`ExperienceEventTopics.kt`](../../services/experience/experience-service/experience/collect/ExperienceEventTopics.kt) — object ExperienceEventTopics
- [`ExperienceSessionScope.kt`](../../services/experience/experience-service/experience/collect/ExperienceSessionScope.kt) — fun AuthenticatedSession
- [`SiteTenantResolver.kt`](../../services/experience/experience-service/experience/collect/SiteTenantResolver.kt) — class SiteTenantResolver, class SiteTenantRepository

### `chat.gateway.experience.graph`

- [`ExperienceGraphController.kt`](../../services/experience/experience-service/experience/graph/ExperienceGraphController.kt) — class ExperienceGraphController
- [`ExperienceGraphModels.kt`](../../services/experience/experience-service/experience/graph/ExperienceGraphModels.kt) — class ExperienceGraphNode, class ExperienceGraphEdge, class ExperienceGraph, class ApprovedVersionRef
- [`ExperienceGraphRepository.kt`](../../services/experience/experience-service/experience/graph/ExperienceGraphRepository.kt) — class ExperienceGraphRepository
- [`ExperienceGraphService.kt`](../../services/experience/experience-service/experience/graph/ExperienceGraphService.kt) — class ExperienceGraphService

### `chat.gateway.experience.identity`

- [`ExperienceIdentityModels.kt`](../../services/experience/experience-service/experience/identity/ExperienceIdentityModels.kt) — class IdentityLink, class IdentityLinkRequest
- [`ExperienceIdentityRepository.kt`](../../services/experience/experience-service/experience/identity/ExperienceIdentityRepository.kt) — class ExperienceIdentityRepository
- [`ExperienceIdentityResolver.kt`](../../services/experience/experience-service/experience/identity/ExperienceIdentityResolver.kt) — class ExperienceIdentityResolver

### `chat.gateway.experience.optimizer`

- [`DecisionLogRepository.kt`](../../services/experience/experience-service/experience/optimizer/DecisionLogRepository.kt) — class DecisionLogRepository, class DecisionLogInsert
- [`DecisionService.kt`](../../services/experience/experience-service/experience/optimizer/DecisionService.kt) — class DecisionService, class DecisionRequest, class DecisionOutcome
- [`Policy.kt`](../../services/experience/experience-service/experience/optimizer/Policy.kt) — class DecisionContext, class Decision, interface Policy
- [`ThompsonSamplingPolicy.kt`](../../services/experience/experience-service/experience/optimizer/ThompsonSamplingPolicy.kt) — class ThompsonSamplingPolicy, class BetaSampler

### `chat.gateway.experience.placement`

- [`PlacementController.kt`](../../services/experience/experience-service/experience/placement/PlacementController.kt) — class PlacementController
- [`PlacementEligibilityEvaluator.kt`](../../services/experience/experience-service/experience/placement/PlacementEligibilityEvaluator.kt) — class PlacementEligibilityEvaluator
- [`PlacementModels.kt`](../../services/experience/experience-service/experience/placement/PlacementModels.kt) — class PlacementResolutionRequest, class PlacementExperienceRef, class DecisionDto, class PlacementResolutionResponse, class EligiblePlacementRule, class PlacementRow
- [`PlacementRepository.kt`](../../services/experience/experience-service/experience/placement/PlacementRepository.kt) — class PlacementRepository
- [`PlacementService.kt`](../../services/experience/experience-service/experience/placement/PlacementService.kt) — class PlacementService

### `chat.gateway.experience.reward`

- [`RewardLogRepository.kt`](../../services/experience/experience-service/experience/reward/RewardLogRepository.kt) — class RewardLogRepository
- [`RewardModels.kt`](../../services/experience/experience-service/experience/reward/RewardModels.kt) — class DecisionRewardRef, class RewardLogRow, class DelayedRewardKind, class RewardApplicationResult
- [`RewardService.kt`](../../services/experience/experience-service/experience/reward/RewardService.kt) — class RewardService

### `chat.gateway.experience.runtime`

- [`ExperienceRuntimeController.kt`](../../services/experience/experience-service/experience/runtime/ExperienceRuntimeController.kt) — class ExperienceRuntimeController, class NextNodeRequest, class NextNodeResponse

### `chat.gateway.experience.streams`

- [`ExperienceStreamsTopology.kt`](../../services/experience/experience-service/experience/streams/ExperienceStreamsTopology.kt) — class ExperienceStreamsTopology

## legal/legal-service

_29 files._

### `chat.gateway.documents`

- [`CrmDocumentCompletionWriter.kt`](../../services/legal/legal-service/documents/CrmDocumentCompletionWriter.kt) — class CrmDocumentCompletionWriter
- [`CrmDocumentDeliveryConfiguration.kt`](../../services/legal/legal-service/documents/CrmDocumentDeliveryConfiguration.kt) — class CrmDocumentDeliveryConfiguration
- [`CrmDocumentDeliveryRepository.kt`](../../services/legal/legal-service/documents/CrmDocumentDeliveryRepository.kt) — interface CrmDocumentDeliveryRepository, class JdbcCrmDocumentDeliveryRepository
- [`CrmDocumentDeliveryService.kt`](../../services/legal/legal-service/documents/CrmDocumentDeliveryService.kt) — class CrmDocumentDeliveryService
- [`CrmDocumentExportRenderer.kt`](../../services/legal/legal-service/documents/CrmDocumentExportRenderer.kt) — class CrmDocumentExportRenderer
- [`CrmDocumentSigningVerificationNotifier.kt`](../../services/legal/legal-service/documents/CrmDocumentSigningVerificationNotifier.kt) — class CrmDocumentSigningVerificationNotifier
- [`CrmDocumentsController.kt`](../../services/legal/legal-service/documents/CrmDocumentsController.kt) — class CrmDocumentsController
- [`CrmDocumentsModels.kt`](../../services/legal/legal-service/documents/CrmDocumentsModels.kt) — class CrmDocumentsListResponse, class CrmDocumentSummary, class CrmDocumentDetailResponse, class CrmDocumentCompareResponse, class CrmDocumentCompareVersionSummary, class CrmDocumentCompareDiffEntry, class CrmDocumentDetail, class CrmDocumentRecipient, … (+18)
- [`CrmDocumentsReadRepository.kt`](../../services/legal/legal-service/documents/CrmDocumentsReadRepository.kt) — interface CrmDocumentsReadRepository, class JdbcCrmDocumentsReadRepository, class LegacyRecipientRow, class LegacyEventRow, fun scopeClause, fun bindScope, fun nextParameterIndex, fun ResultSet
- [`CrmDocumentsService.kt`](../../services/legal/legal-service/documents/CrmDocumentsService.kt) — class CrmDocumentsService, class CrmDocumentsAccessDeniedException, class CrmDocumentsDataUnavailableException, class CrmDocumentsSessionUnavailableException
- [`CrmDocumentsWriteRepository.kt`](../../services/legal/legal-service/documents/CrmDocumentsWriteRepository.kt) — interface CrmDocumentsWriteRepository, class JdbcCrmDocumentsWriteRepository, fun scopeClause, fun bindOrganizationScope, fun java

### `chat.gateway.legal`

- [`LegalAccessPolicy.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalAccessPolicy.kt) — object LegalAccessPolicy
- [`LegalContractActionWriter.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalContractActionWriter.kt) — class LegalContractActionWriteResult, interface LegalContractActionWriter, class WorkflowLegalContractActionWriter, class LegalContractActionWorkflowTarget
- [`LegalController.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalController.kt) — class LegalController
- [`LegalModels.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalModels.kt) — class LegalOwnerSummary, class LegalContractSummary, class LegalContractPartySummary, class LegalContractVersionSummary, class LegalContractVersionClauseSummary, class LegalContractRecipientSummary, class LegalContractApprovalStepSummary, class LegalComplianceSummary, … (+17)
- [`LegalReadRepository.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalReadRepository.kt) — class LegalOverviewData, interface LegalReadRepository, class JdbcLegalReadRepository, fun ResultSet
- [`LegalSearchController.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalSearchController.kt) — class LegalSearchController
- [`LegalSearchModels.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalSearchModels.kt) — class LegalSearchResultResponse
- [`LegalSearchRepository.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalSearchRepository.kt) — class LegalSearchRepository
- [`LegalSearchService.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalSearchService.kt) — class LegalSearchService, class LegalSearchAccessDeniedException
- [`LegalService.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalService.kt) — class LegalService
- [`LegalWriteController.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalWriteController.kt) — class LegalWriteController
- [`LegalWriteModels.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalWriteModels.kt) — class LegalWriteResponse, class LegalRequestWriteRequest, class LegalMatterWriteRequest, class LegalContractPartyWriteRequest, class LegalContractClauseWriteRequest, class LegalContractVersionWriteRequest, class LegalContractRecipientWriteRequest, class LegalContractApprovalStepWriteRequest, … (+10)
- [`LegalWriteRepository.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalWriteRepository.kt) — class LegalContractDraftWriteResult, interface LegalWriteRepository, class JdbcLegalWriteRepository, fun PreparedStatement, fun String, fun Double
- [`LegalWriteService.kt`](../../services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalWriteService.kt) — class LegalWriteService
- [`LegalAccessPolicyTest.kt`](../../services/legal/legal-service/src/test/kotlin/chat/gateway/legal/LegalAccessPolicyTest.kt) — class LegalAccessPolicyTest
- [`LegalSearchRepositoryTest.kt`](../../services/legal/legal-service/src/test/kotlin/chat/gateway/legal/LegalSearchRepositoryTest.kt) — class LegalSearchRepositoryTest
- [`LegalServiceTest.kt`](../../services/legal/legal-service/src/test/kotlin/chat/gateway/legal/LegalServiceTest.kt) — class LegalServiceTest, class CapturingLegalReadRepository, class CapturingLegalContractActionWriter
- [`LegalWriteServiceTest.kt`](../../services/legal/legal-service/src/test/kotlin/chat/gateway/legal/LegalWriteServiceTest.kt) — class LegalWriteServiceTest, class CapturingLegalWriteRepository

## tech/tech-service

_28 files._

### `chat.gateway.tech`

- [`AgentWorkflowController.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/AgentWorkflowController.kt) — class AgentWorkflowController, class AgentWorkflowRunRequest, class AgentWorkflowRunResponse
- [`TechAccessPolicy.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/TechAccessPolicy.kt) — class TechAccessPolicy
- [`TechController.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/TechController.kt) — class TechController
- [`TechModels.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/TechModels.kt) — class TechServiceSummary, class TechDatasetSummary, class TechAgentSummary, class TechDatasetRecord, class TechEventDefinitionRecord, class TechAutomationRuleRecord, class TechIntegrationRecord, class TechDatasetListResponse, … (+6)
- [`TechReadRepository.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/TechReadRepository.kt) — class TechOverviewData, class TechCatalogData, interface TechReadRepository, class JdbcTechReadRepository, class TechTableStats, fun ResultSet
- [`TechService.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/TechService.kt) — class TechService
- [`AgentWorkflowControllerTest.kt`](../../services/tech/tech-service/src/test/kotlin/chat/gateway/tech/AgentWorkflowControllerTest.kt) — class AgentWorkflowControllerTest
- [`JdbcTechReadRepositoryTest.kt`](../../services/tech/tech-service/src/test/kotlin/chat/gateway/tech/JdbcTechReadRepositoryTest.kt) — class JdbcTechReadRepositoryTest, fun enqueueTableStats
- [`TechAccessPolicyTest.kt`](../../services/tech/tech-service/src/test/kotlin/chat/gateway/tech/TechAccessPolicyTest.kt) — class TechAccessPolicyTest
- [`TechServiceTest.kt`](../../services/tech/tech-service/src/test/kotlin/chat/gateway/tech/TechServiceTest.kt) — class TechServiceTest, class CapturingTechReadRepository

### `chat.gateway.tech.servers`

- [`HostCapsFileEditor.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/servers/HostCapsFileEditor.kt) — class HostCapsFileEditor, class HostCapsException
- [`HostResourceReader.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/servers/HostResourceReader.kt) — class HostResourceReader
- [`ServerActionExecutor.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/servers/ServerActionExecutor.kt) — class ServerActionExecutor
- [`ServerController.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/servers/ServerController.kt) — class ServerController
- [`ServerModels.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/servers/ServerModels.kt) — class ServerKind, class ServerActionVerb, class ServerSummary, class ServerListResponse, class ServerSpecs, class ServerCaps, class CapsUpdateRequest, class CapsUpdateResponse, … (+4)
- [`ServerRepository.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/servers/ServerRepository.kt) — class ServerRow, class AuditInsert, interface ServerRepository, class JdbcServerRepository
- [`ServerService.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/servers/ServerService.kt) — class ServerService
- [`HostCapsFileEditorTest.kt`](../../services/tech/tech-service/src/test/kotlin/chat/gateway/tech/servers/HostCapsFileEditorTest.kt) — class HostCapsFileEditorTest
- [`JdbcServerRepositoryAuditTest.kt`](../../services/tech/tech-service/src/test/kotlin/chat/gateway/tech/servers/JdbcServerRepositoryAuditTest.kt) — class JdbcServerRepositoryAuditTest
- [`ServerActionExecutorTest.kt`](../../services/tech/tech-service/src/test/kotlin/chat/gateway/tech/servers/ServerActionExecutorTest.kt) — class ServerActionExecutorTest
- [`ServerControlTestSupport.kt`](../../services/tech/tech-service/src/test/kotlin/chat/gateway/tech/servers/ServerControlTestSupport.kt) — class FakeServerRepository, fun localServerRow, fun remoteServerRow, fun fakeEnvironment
- [`ServerServiceTest.kt`](../../services/tech/tech-service/src/test/kotlin/chat/gateway/tech/servers/ServerServiceTest.kt) — class ServerServiceTest

### `chat.gateway.tech.workforce`

- [`WorkforceController.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/workforce/WorkforceController.kt) — class WorkforceController
- [`WorkforceModels.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/workforce/WorkforceModels.kt) — class WorkforceAgentRecord, class WorkforceTeamRecord, class WorkforceScheduleRecord, class WorkforceAvailabilityRecord, class WorkforceTrainingRecord, class WorkforceQualityReviewRecord, class WorkforceCommissionRecord, class WorkforcePerformanceRecord, … (+8)
- [`WorkforceReadRepository.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/workforce/WorkforceReadRepository.kt) — interface WorkforceReadRepository, class JdbcWorkforceReadRepository, class WorkforceTableStats, fun ResultSet
- [`WorkforceService.kt`](../../services/tech/tech-service/src/main/kotlin/chat/gateway/tech/workforce/WorkforceService.kt) — class WorkforceService
- [`JdbcWorkforceReadRepositoryTest.kt`](../../services/tech/tech-service/src/test/kotlin/chat/gateway/tech/workforce/JdbcWorkforceReadRepositoryTest.kt) — class JdbcWorkforceReadRepositoryTest
- [`WorkforceServiceTest.kt`](../../services/tech/tech-service/src/test/kotlin/chat/gateway/tech/workforce/WorkforceServiceTest.kt) — class WorkforceServiceTest, class CapturingWorkforceReadRepository

## customer-success/customer-success-service

_12 files._

### `chat.gateway.customersuccess`

- [`CustomerSuccessController.kt`](../../services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/CustomerSuccessController.kt) — class CustomerSuccessController
- [`CustomerSuccessModels.kt`](../../services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/CustomerSuccessModels.kt) — class CustomerSuccessStakeholder, class CustomerSuccessActivityEvent, class CustomerSuccessAccountSummary, class CustomerSuccessOnboardingMilestone, class CustomerSuccessRenewal, class CustomerSuccessEscalation, class CustomerSuccessQbr, class CustomerSuccessOwnershipEvent, … (+39)
- [`CustomerSuccessReadRepository.kt`](../../services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/CustomerSuccessReadRepository.kt) — interface CustomerSuccessReadRepository, class CustomerSuccessReadException, class CustomerSuccessReadModel, class JdbcCustomerSuccessReadRepository, class CustomerSuccessAccountRow, fun ResultSet
- [`CustomerSuccessSearchController.kt`](../../services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/CustomerSuccessSearchController.kt) — class CustomerSuccessSearchController
- [`CustomerSuccessSearchModels.kt`](../../services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/CustomerSuccessSearchModels.kt) — class CustomerSuccessSearchResultResponse
- [`CustomerSuccessSearchRepository.kt`](../../services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/CustomerSuccessSearchRepository.kt) — class CustomerSuccessSearchRepository
- [`CustomerSuccessSearchService.kt`](../../services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/CustomerSuccessSearchService.kt) — class CustomerSuccessSearchService
- [`CustomerSuccessService.kt`](../../services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/CustomerSuccessService.kt) — class CustomerSuccessService
- [`CustomerSuccessWriteRepository.kt`](../../services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/CustomerSuccessWriteRepository.kt) — interface CustomerSuccessWriteRepository, class CustomerSuccessWriteException, class NullableOwner, class PortalPublishState, class JdbcCustomerSuccessWriteRepository
- [`CustomerSuccessSearchRepositoryTest.kt`](../../services/customer-success/customer-success-service/src/test/kotlin/chat/gateway/customersuccess/CustomerSuccessSearchRepositoryTest.kt) — class CustomerSuccessSearchRepositoryTest
- [`CustomerSuccessServiceTest.kt`](../../services/customer-success/customer-success-service/src/test/kotlin/chat/gateway/customersuccess/CustomerSuccessServiceTest.kt) — class CustomerSuccessServiceTest, class FakeCustomerSuccessReadRepository, class FakeCustomerSuccessWriteRepository
- [`JdbcCustomerSuccessReadRepositoryTest.kt`](../../services/customer-success/customer-success-service/src/test/kotlin/chat/gateway/customersuccess/JdbcCustomerSuccessReadRepositoryTest.kt) — class JdbcCustomerSuccessReadRepositoryTest

