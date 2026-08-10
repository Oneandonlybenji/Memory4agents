# Design Tokenization Audit

Generated: `2026-06-16T10:25:10.936Z`

Rerun: `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens`

## Summary

- Files scanned: 13969
- Files with any matches: 981
- Allowlisted token-source files with matches: 981
- Debt files: 0
- Total matches: 43386
- Debt matches: 0

## Project Summary

| Project | Score | Debt files | Debt findings | Total findings |
| --- | ---: | ---: | ---: | ---: |
| `apps/app-shell-app` | 0 | 0 | 0 | 11201 |
| `apps/app-shell-next` | 0 | 0 | 0 | 1 |
| `apps/chat-app` | 0 | 0 | 0 | 561 |
| `apps/creative-app` | 0 | 0 | 0 | 11391 |
| `apps/customer-success-app` | 0 | 0 | 0 | 3162 |
| `apps/finance-app` | 0 | 0 | 0 | 1 |
| `apps/game-app` | 0 | 0 | 0 | 8373 |
| `apps/product-app` | 0 | 0 | 0 | 2254 |
| `apps/project-management-app` | 0 | 0 | 0 | 20 |
| `server-launcher` | 0 | 0 | 0 | 1927 |
| `apps/tech-app` | 0 | 0 | 0 | 1346 |
| `design_system/base` | 0 | 0 | 0 | 1166 |
| `design_system/tokens` | 0 | 0 | 0 | 588 |
| `libraries/game/client-engine` | 0 | 0 | 0 | 2 |
| `services/App-Shell` | 0 | 0 | 0 | 1383 |
| `services/chat` | 0 | 0 | 0 | 10 |

## Finding Kinds

| Finding kind | Count |
| --- | ---: |
| `theme_fallback_literal` | 494 |
| `arbitrary_color_utility` | 79 |
| `tailwind_color_utility` | 20145 |
| `arbitrary_px_utility` | 9232 |
| `inline_px_style` | 589 |
| `palette_token_usage` | 1046 |
| `color_literal` | 11801 |

## Top Debt Files

| File | Project | Score | Debt findings | Top kinds |
| --- | --- | ---: | ---: | --- |

## Allowlisted Sources

These files are expected to contain raw literals because they define the token contract, theme bridge, generated template-local visual identity, or checker fixture data.

| File | Surface | Findings |
| --- | --- | ---: |
| `apps/app-shell-app/content/email-templates/src/builder/serialize.tsx` | `email_template` | 5 |
| `apps/app-shell-app/content/email-templates/src/builder/types.ts` | `email_template` | 7 |
| `apps/app-shell-app/mobile-app/src/app/src/App.tsx` | `generated_template` | 34 |
| `apps/app-shell-app/mobile-app/src/app/src/data/workspaces.ts` | `generated_template` | 5 |
| `apps/app-shell-app/platform-ops/scripts/dev/backfill-docker-crm-data.mjs` | `test_fixture` | 8 |
| `apps/app-shell-app/platform-ops/scripts/e2e/creative-publish.spec.ts` | `test_fixture` | 1 |
| `apps/app-shell-app/platform/app-shell/component-coverage.stories.tsx` | `test_fixture` | 1 |
| `apps/app-shell-app/platform/app-shell/src/style/brand.css` | `token_source` | 35 |
| `apps/app-shell-app/platform/app-shell/src/style/chat/legacy-token-bridge.css` | `token_source` | 68 |
| `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css` | `token_source` | 159 |
| `apps/app-shell-app/platform/app-shell/src/style/creative/legacy-token-bridge.css` | `token_source` | 76 |
| `apps/app-shell-app/platform/app-shell/src/style/creative/tokens.css` | `token_source` | 178 |
| `apps/app-shell-app/platform/app-shell/src/style/crm/tokens.css` | `token_source` | 43 |
| `apps/app-shell-app/platform/app-shell/src/style/dark-palette.css` | `token_source` | 35 |
| `apps/app-shell-app/platform/app-shell/src/style/finance/legacy-token-bridge.css` | `token_source` | 41 |
| `apps/app-shell-app/platform/app-shell/src/style/finance/tokens.css` | `token_source` | 50 |
| `apps/app-shell-app/platform/app-shell/src/style/game/tokens.css` | `token_source` | 106 |
| `apps/app-shell-app/platform/app-shell/src/style/legacy-dark-token-bridge.css` | `token_source` | 200 |
| `apps/app-shell-app/platform/app-shell/src/style/legal/chart-token-bridge.css` | `token_source` | 141 |
| `apps/app-shell-app/platform/app-shell/src/style/legal/tokens.css` | `token_source` | 48 |
| `apps/app-shell-app/platform/app-shell/src/style/palette.css` | `token_source` | 246 |
| `apps/app-shell-app/platform/app-shell/src/style/projects/legacy-token-bridge.css` | `token_source` | 214 |
| `apps/app-shell-app/platform/app-shell/src/style/projects/tokens.css` | `token_source` | 51 |
| `apps/app-shell-app/platform/app-shell/src/style/responsive-breakpoint-tokens.css` | `token_source` | 8 |
| `apps/app-shell-app/platform/app-shell/src/style/sandbox/tokens.css` | `token_source` | 106 |
| `apps/app-shell-app/platform/app-shell/src/style/semantic-theme.css` | `token_source` | 455 |
| `apps/app-shell-app/platform/app-shell/src/style/shell-tokens.css` | `token_source` | 11 |
| `apps/app-shell-app/platform/app-shell/src/style/success/tokens.css` | `token_source` | 23 |
| `apps/app-shell-app/platform/app-shell/src/style/tech/tokens.css` | `token_source` | 106 |
| `apps/app-shell-app/platform/public-ui/browser-smoke/CreativeLandingPageRenderer.browser.test.tsx` | `test_fixture` | 9 |
| `apps/app-shell-app/platform/public-ui/component-coverage.stories.tsx` | `test_fixture` | 1 |
| `apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.test.tsx` | `test_fixture` | 28 |
| `apps/app-shell-app/platform/public-ui/src/style/HomePageV2Landing.tokens.module.css` | `token_source` | 14 |
| `apps/app-shell-app/platform/workspace-ui/component-coverage.stories.tsx` | `test_fixture` | 1 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/AIModelPerformance.tsx` | `generated_template` | 24 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/CompetitorRanking.tsx` | `generated_template` | 9 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/Dashboard.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/MetricsChart.tsx` | `generated_template` | 36 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/ModelPerformanceGrid.tsx` | `generated_template` | 4 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/OptimizationChart.tsx` | `generated_template` | 13 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/OptimizationDonut.tsx` | `generated_template` | 11 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/pages/CitationsPage.tsx` | `generated_template` | 54 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/pages/CrawlersPage.tsx` | `generated_template` | 50 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/pages/DashboardPage.tsx` | `generated_template` | 4 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/pages/IntegrationsPage.tsx` | `generated_template` | 19 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/pages/IntelligencePage.tsx` | `generated_template` | 33 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/pages/LLMTrafficPage.tsx` | `generated_template` | 51 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/pages/OptimizePage.tsx` | `generated_template` | 89 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/pages/PromptsPage.tsx` | `generated_template` | 21 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/pages/ReportsPage.tsx` | `generated_template` | 31 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/pages/SentimentPage.tsx` | `generated_template` | 31 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI - Traffic/src/app/components/TopPerformingPrompts.tsx` | `generated_template` | 2 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/src/app/App.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/src/app/components/AddCameraDialog.tsx` | `generated_template` | 9 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/src/app/components/Analytics.tsx` | `generated_template` | 51 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/src/app/components/CameraView.tsx` | `generated_template` | 30 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/src/app/components/Dashboard.tsx` | `generated_template` | 4 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/src/app/components/Header.tsx` | `generated_template` | 6 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/src/app/components/Settings.tsx` | `generated_template` | 40 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/AI CCTV Dashboard Design (Community)/src/app/components/Sidebar.tsx` | `generated_template` | 15 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/CalendarApp.tsx` | `generated_template` | 404 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ChatApp.tsx` | `generated_template` | 455 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ContactsApp.tsx` | `generated_template` | 446 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/Dashboard.tsx` | `generated_template` | 105 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/DocsApp.tsx` | `generated_template` | 489 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/DriveApp.tsx` | `generated_template` | 377 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/FormsApp.tsx` | `generated_template` | 98 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/KeepApp.tsx` | `generated_template` | 422 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/Layout.tsx` | `generated_template` | 61 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/MailApp.tsx` | `generated_template` | 437 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/MeetApp.tsx` | `generated_template` | 228 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/PhotosApp.tsx` | `generated_template` | 216 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SettingsApp.tsx` | `generated_template` | 87 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SheetsApp.tsx` | `generated_template` | 330 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SlidesApp.tsx` | `generated_template` | 405 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/CV Upload and Processing Interface (Community)/src/app/components/CVUploadScreen.tsx` | `generated_template` | 5 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/CV Upload and Processing Interface (Community)/src/app/components/ExtractedFields.tsx` | `generated_template` | 4 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/CV Upload and Processing Interface (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/CV Upload and Processing Interface (Community)/src/app/components/FileUploadWidget.tsx` | `generated_template` | 13 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/CV Upload and Processing Interface (Community)/src/app/components/PDFPreview.tsx` | `generated_template` | 9 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/Smart City Dashboard UI (Community)/src/app/components/AirQualityGauge.tsx` | `generated_template` | 5 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/Smart City Dashboard UI (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/Smart City Dashboard UI (Community)/src/app/components/InfrastructureHealth.tsx` | `generated_template` | 8 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/Smart City Dashboard UI (Community)/src/app/components/MapView.tsx` | `generated_template` | 7 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/Smart City Dashboard UI (Community)/src/app/components/ResponseTimeChart.tsx` | `generated_template` | 16 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/Smart City Dashboard UI (Community)/src/app/components/Sidebar.tsx` | `generated_template` | 7 |
| `apps/app-shell-app/sandbox-apps/admin-dashboard/Smart City Dashboard UI (Community)/src/app/components/TrafficChart.tsx` | `generated_template` | 16 |
| `apps/app-shell-app/sandbox-apps/public-frontend/6. Before_After Image Slider (Community)/src/app/App.tsx` | `generated_template` | 5 |
| `apps/app-shell-app/sandbox-apps/public-frontend/6. Before_After Image Slider (Community)/src/app/components/BeforeAfterSlider.tsx` | `generated_template` | 14 |
| `apps/app-shell-app/sandbox-apps/public-frontend/6. Before_After Image Slider (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Cart Offer Progress Bar (Community)/src/App.tsx` | `generated_template` | 4 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Cart Offer Progress Bar (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Cart Offer Progress Bar (Community)/src/components/PromoProgressCard.tsx` | `generated_template` | 48 |
| `apps/app-shell-app/sandbox-apps/public-frontend/DBS Multi-Step Form Application (Community)/src/App.tsx` | `generated_template` | 65 |
| `apps/app-shell-app/sandbox-apps/public-frontend/DBS Multi-Step Form Application (Community)/src/components/AdditionalDetailsForm.tsx` | `generated_template` | 24 |
| `apps/app-shell-app/sandbox-apps/public-frontend/DBS Multi-Step Form Application (Community)/src/components/AddressDetailsForm.tsx` | `generated_template` | 8 |
| `apps/app-shell-app/sandbox-apps/public-frontend/DBS Multi-Step Form Application (Community)/src/components/BiometricDetailsForm.tsx` | `generated_template` | 8 |
| `apps/app-shell-app/sandbox-apps/public-frontend/DBS Multi-Step Form Application (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/DBS Multi-Step Form Application (Community)/src/components/PassportDetailsForm.tsx` | `generated_template` | 8 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/app/components/JournalGenerator.tsx` | `generated_template` | 36 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/app/components/JournalPreview.tsx` | `generated_template` | 23 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/app/components/Magazine.tsx` | `generated_template` | 15 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/1Page.tsx` | `generated_template` | 2 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/2Page.tsx` | `generated_template` | 97 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/Back-11-712.tsx` | `generated_template` | 17 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/Back.tsx` | `generated_template` | 15 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/Cover.tsx` | `generated_template` | 139 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/CoverNew-4-45.tsx` | `generated_template` | 33 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/CoverNew-5-466.tsx` | `generated_template` | 6 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/CoverNew.tsx` | `generated_template` | 31 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/CreateYourJournalBack.tsx` | `generated_template` | 39 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/CreateYourJournalCover.tsx` | `generated_template` | 57 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/CreateYourJournalLeftPage.tsx` | `generated_template` | 144 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/CreateYourJournalRightPage.tsx` | `generated_template` | 115 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/Frame7-34-556.tsx` | `generated_template` | 13 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/Frame7.tsx` | `generated_template` | 11 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/Frame8-34-653.tsx` | `generated_template` | 13 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/Frame8.tsx` | `generated_template` | 13 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/LeftOne.tsx` | `generated_template` | 2 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/RightOne.tsx` | `generated_template` | 6 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Digital magazine generator (Community)/src/imports/Vector.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Draincore Youth Website Homepage (Community)/src/App.tsx` | `generated_template` | 53 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Draincore Youth Website Homepage (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Film Strip Photo Template (Community)/src/app/App.tsx` | `generated_template` | 13 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Film Strip Photo Template (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Film Strip Photo Template (Community)/src/app/components/FilmStrip.tsx` | `generated_template` | 10 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/App.tsx` | `generated_template` | 6 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/AdvancedGlassSection.tsx` | `generated_template` | 55 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/FeatureCards.tsx` | `generated_template` | 23 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/GlassButtons.tsx` | `generated_template` | 82 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/GlassFooter.tsx` | `generated_template` | 36 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/GlassModal.tsx` | `generated_template` | 36 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/GlassNavigation.tsx` | `generated_template` | 18 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/GlassSidebar.tsx` | `generated_template` | 43 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/HeroSection.tsx` | `generated_template` | 24 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/ImageOverlays.tsx` | `generated_template` | 40 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/PricingCards.tsx` | `generated_template` | 50 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassmorphism Website Showcase (Community)/src/app/components/TestimonialSection.tsx` | `generated_template` | 28 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/src/app/App.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/src/app/components/glass-action-buttons.tsx` | `generated_template` | 9 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/src/app/components/glass-nav-bar.tsx` | `generated_template` | 20 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Glassy Blue Crystal Search Bar (Community)/src/app/components/search-bar.tsx` | `generated_template` | 15 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Google Play Feature Graphic (Community)/src/app/App.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Google Play Feature Graphic (Community)/src/app/components/FeatureGraphic.tsx` | `generated_template` | 58 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Google Play Feature Graphic (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/App.tsx` | `generated_template` | 6 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost1.tsx` | `generated_template` | 2 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost10.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost11.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost12.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost13.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost14.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost15.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost16.tsx` | `generated_template` | 2 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost2.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost3.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost4.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost5.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost6.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost7.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost8.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/grid-posts/GridPost9.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/GridView.tsx` | `generated_template` | 2 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/ProfileView.tsx` | `generated_template` | 26 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/reel-covers/ReelCover1.tsx` | `generated_template` | 4 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/reel-covers/ReelCover3.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/reel-covers/ReelCover4.tsx` | `generated_template` | 4 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/reel-covers/ReelCover5.tsx` | `generated_template` | 2 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/reel-covers/ReelCover6.tsx` | `generated_template` | 15 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/reel-covers/ReelCover7.tsx` | `generated_template` | 8 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/ReelCovers.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Instagram Profile Mockup (Community)/src/app/components/StoryHighlight.tsx` | `generated_template` | 5 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Language Selector Dropdown Design (Community)/src/App.tsx` | `generated_template` | 39 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/CommunityHub.tsx` | `generated_template` | 37 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/ComputerSkills.tsx` | `generated_template` | 48 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/Header.tsx` | `generated_template` | 8 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/Hero.tsx` | `generated_template` | 37 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/LanguageLearning.tsx` | `generated_template` | 43 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/LanguageSelector.tsx` | `generated_template` | 27 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/ProgressTracker.tsx` | `generated_template` | 43 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/SkillsCommunity.tsx` | `generated_template` | 45 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Language Selector Dropdown Design (Community)/src/components/SkillsProgress.tsx` | `generated_template` | 59 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Newspaper Cuttings Template (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Newspaper Cuttings Template (Community)/src/app/components/NewspaperClipping.tsx` | `generated_template` | 6 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Newspaper Cuttings Template (Community)/src/app/components/NewspaperPage.tsx` | `generated_template` | 25 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Newspaper Cuttings Template (Community)/src/app/components/SmallClipping.tsx` | `generated_template` | 2 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Phone Number Login Design (Community)/src/app/components/DesignRationale.tsx` | `generated_template` | 21 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Phone Number Login Design (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Phone Number Login Design (Community)/src/app/components/PhoneInput.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Phone Number Login Design (Community)/src/app/components/PhoneLogin.tsx` | `generated_template` | 12 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Phone Number Login Design (Community)/src/app/components/PhoneLoginDemo.tsx` | `generated_template` | 5 |
| `apps/app-shell-app/sandbox-apps/public-frontend/QR Code Scanning Animation (Community)/src/app/App.tsx` | `generated_template` | 3 |
| `apps/app-shell-app/sandbox-apps/public-frontend/QR Code Scanning Animation (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/QR Code Scanning Animation (Community)/src/app/components/QRScanner.tsx` | `generated_template` | 25 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Tooltip Onboarding Flow (Community)/src/App.tsx` | `generated_template` | 8 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Tooltip Onboarding Flow (Community)/src/components/ComparisonView.tsx` | `generated_template` | 42 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Tooltip Onboarding Flow (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Tooltip Onboarding Flow (Community)/src/components/OnboardingFlow.tsx` | `generated_template` | 14 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Tooltip Onboarding Flow (Community)/src/components/OnboardingTooltip.tsx` | `generated_template` | 12 |
| `apps/app-shell-app/sandbox-apps/public-frontend/Tooltip Onboarding Flow (Community)/src/imports/Glossary.tsx` | `generated_template` | 108 |
| `apps/app-shell-app/sandbox-apps/public-frontend/تطبيق جديد (Community)/src/app/App.tsx` | `generated_template` | 9 |
| `apps/app-shell-app/sandbox-apps/public-frontend/تطبيق جديد (Community)/src/app/components/ChatMessage.tsx` | `generated_template` | 2 |
| `apps/app-shell-app/sandbox-apps/public-frontend/تطبيق جديد (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/app-shell-app/shell_components/AccessibilityGuide.tsx` | `token_source` | 46 |
| `apps/app-shell-app/shell_components/AvatarLibrary.tsx` | `token_source` | 32 |
| `apps/app-shell-app/shell_components/ColorPalette.tsx` | `token_source` | 236 |
| `apps/app-shell-app/shell_components/ComponentShowcase.tsx` | `token_source` | 8 |
| `apps/app-shell-app/shell_components/FullLibrary.tsx` | `token_source` | 24 |
| `apps/app-shell-app/shell_components/IconLibrary.tsx` | `token_source` | 18 |
| `apps/app-shell-app/shell_components/SpacingSystem.tsx` | `token_source` | 11 |
| `apps/app-shell-app/shell_components/ThemeConfiguration.tsx` | `token_source` | 16 |
| `apps/app-shell-app/shell_components/ThemeSettings.tsx` | `token_source` | 25 |
| `apps/app-shell-app/shell_components/TypographySystem.tsx` | `token_source` | 26 |
| `apps/app-shell-app/shell_components/ViewportsGuide.tsx` | `token_source` | 27 |
| `apps/app-shell-app/src/app-shell/theme/themeStyles.test.ts` | `test_fixture` | 40 |
| `apps/app-shell-app/src/app/components/auth/AuthPage.styles.test.ts` | `test_fixture` | 3 |
| `apps/app-shell-app/src/app/components/HomePageV2Landing.tokens.module.css` | `token_source` | 14 |
| `apps/app-shell-app/src/app/components/LaunchpadPage.tokens.module.css` | `token_source` | 35 |
| `apps/app-shell-app/src/style/legacy-token-bridge.css` | `token_source` | 50 |
| `apps/app-shell-app/src/style/palette.css` | `token_source` | 265 |
| `apps/app-shell-app/src/style/style/tokens.css` | `token_source` | 50 |
| `apps/app-shell-app/src/style/tokens.css` | `token_source` | 11 |
| `apps/app-shell-next/contracts/creative/src/index.test.ts` | `test_fixture` | 1 |
| `apps/chat-app/chat_components/ai-voice-interaction/imports/Screen3.tsx` | `generated_template` | 54 |
| `apps/chat-app/sandbox-apps/mobile-device/6. Incoming Call Screen (Community)/src/app/App.tsx` | `generated_template` | 1 |
| `apps/chat-app/sandbox-apps/mobile-device/6. Incoming Call Screen (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/chat-app/sandbox-apps/mobile-device/6. Incoming Call Screen (Community)/src/app/components/IncomingCall.tsx` | `generated_template` | 35 |
| `apps/chat-app/sandbox-apps/mobile-device/Analog clock (Community)/src/components/AnalogClock.tsx` | `generated_template` | 8 |
| `apps/chat-app/sandbox-apps/mobile-device/Analog clock (Community)/src/components/ClockThemePresets.tsx` | `generated_template` | 65 |
| `apps/chat-app/sandbox-apps/mobile-device/Analog clock (Community)/src/components/CustomizableAnalogClock.tsx` | `generated_template` | 14 |
| `apps/chat-app/sandbox-apps/mobile-device/Analog clock (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/chat-app/sandbox-apps/mobile-device/Bluetooth Searching Animation (Community)/src/App.tsx` | `generated_template` | 2 |
| `apps/chat-app/sandbox-apps/mobile-device/Bluetooth Searching Animation (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/chat-app/sandbox-apps/mobile-device/Futuristic Battery Icon Design (Community)/src/app/App.tsx` | `generated_template` | 19 |
| `apps/chat-app/sandbox-apps/mobile-device/Futuristic Battery Icon Design (Community)/src/app/components/BatteryIcon.tsx` | `generated_template` | 5 |
| `apps/chat-app/sandbox-apps/mobile-device/Futuristic Battery Icon Design (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/chat-app/sandbox-apps/mobile-device/IOS Style Timer (Community)/src/App.tsx` | `generated_template` | 8 |
| `apps/chat-app/sandbox-apps/mobile-device/IOS Style Timer (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/chat-app/sandbox-apps/mobile-device/IOS Style Timer (Community)/src/components/TimeWheel.tsx` | `generated_template` | 5 |
| `apps/chat-app/sandbox-apps/mobile-device/Mobile Breathing App (Community)/src/app/components/BreathingApp.tsx` | `generated_template` | 2 |
| `apps/chat-app/sandbox-apps/mobile-device/Mobile Breathing App (Community)/src/app/components/BreathingCircle.tsx` | `generated_template` | 3 |
| `apps/chat-app/sandbox-apps/mobile-device/Mobile Breathing App (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/chat-app/sandbox-apps/mobile-device/Mobile Game Joystick Interface (Community)/src/app/App.tsx` | `generated_template` | 3 |
| `apps/chat-app/sandbox-apps/mobile-device/Mobile Game Joystick Interface (Community)/src/app/components/ControlPanel.tsx` | `generated_template` | 18 |
| `apps/chat-app/sandbox-apps/mobile-device/Mobile Game Joystick Interface (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/chat-app/sandbox-apps/mobile-device/Mobile Game Joystick Interface (Community)/src/app/components/Joystick.tsx` | `generated_template` | 18 |
| `apps/chat-app/sandbox-apps/mobile-device/Mobile Game Joystick Interface (Community)/src/app/components/TopBar.tsx` | `generated_template` | 21 |
| `apps/chat-app/sandbox-apps/mobile-device/Modern Car Gauge Cluster (Community)/src/App.tsx` | `generated_template` | 38 |
| `apps/chat-app/sandbox-apps/mobile-device/Modern Car Gauge Cluster (Community)/src/components/CircularProgressGauge.tsx` | `generated_template` | 2 |
| `apps/chat-app/sandbox-apps/mobile-device/Modern Car Gauge Cluster (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/chat-app/sandbox-apps/mobile-device/Modern Car Gauge Cluster (Community)/src/components/NavigationPanel.tsx` | `generated_template` | 26 |
| `apps/chat-app/sandbox-apps/mobile-device/Responsive Digital Clock (Community)/src/components/ColorSelector.tsx` | `generated_template` | 12 |
| `apps/chat-app/sandbox-apps/mobile-device/Responsive Digital Clock (Community)/src/components/DigitalClock.tsx` | `generated_template` | 31 |
| `apps/chat-app/sandbox-apps/mobile-device/Responsive Digital Clock (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/chat-app/sandbox-apps/mobile-device/Responsive Digital Clock (Community)/src/imports/Clock.tsx` | `generated_template` | 151 |
| `apps/chat-app/sandbox-apps/mobile-device/Responsive Digital Clock (Community)/src/imports/Colors.tsx` | `generated_template` | 11 |
| `apps/creative-app/browser-smoke/BuilderExportRuntime.browser-entry.tsx` | `test_fixture` | 4 |
| `apps/creative-app/browser-smoke/BuilderPaletteDrag.browser.test.tsx` | `test_fixture` | 1 |
| `apps/creative-app/browser-smoke/BuilderPublicParity.browser-entry.tsx` | `test_fixture` | 61 |
| `apps/creative-app/roadmap/editor-workbench/180-Degree Product Rotation Viewer (Community)/src/app/App.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/180-Degree Product Rotation Viewer (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/180-Degree Product Rotation Viewer (Community)/src/app/components/ProductRotationViewer.tsx` | `generated_template` | 44 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/App.tsx` | `generated_template` | 54 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/AIAssetsPanel.tsx` | `generated_template` | 58 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/AssetsPanel.tsx` | `generated_template` | 71 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/BrushesPanel.tsx` | `generated_template` | 41 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/Canvas.tsx` | `generated_template` | 9 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/ColorPicker.tsx` | `generated_template` | 227 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/EditorContext.tsx` | `generated_template` | 4 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/FloatingMenuPanel.tsx` | `generated_template` | 26 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/FontsPanel.tsx` | `generated_template` | 98 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/LayersPanel.tsx` | `generated_template` | 40 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/PropertiesPanel.tsx` | `generated_template` | 141 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/Toolbar.tsx` | `generated_template` | 49 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/TopBar.tsx` | `generated_template` | 83 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/editor/VariablesPanel.tsx` | `generated_template` | 129 |
| `apps/creative-app/roadmap/editor-workbench/2. Graphic Editing App/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/App.tsx` | `generated_template` | 6 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/creativeVideoProjectApi.test.ts` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/EditorContext.tsx` | `generated_template` | 8 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/ExportDialog.tsx` | `generated_template` | 25 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/HuggingFacePanel.tsx` | `generated_template` | 20 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/KeyboardShortcutsDialog.tsx` | `generated_template` | 31 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/MediaEncoderPopup.tsx` | `generated_template` | 76 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/MenuBar.tsx` | `generated_template` | 59 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/ColorPage.tsx` | `generated_template` | 193 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/CutPage.tsx` | `generated_template` | 138 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/DeliverPage.tsx` | `generated_template` | 124 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/FairlightPage.tsx` | `generated_template` | 310 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/FusionPage.tsx` | `generated_template` | 140 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/pages/MediaPage.tsx` | `generated_template` | 98 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/PageSwitcher.tsx` | `generated_template` | 3 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/PreferencesDialog.tsx` | `generated_template` | 91 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/ProgramMonitor.tsx` | `generated_template` | 13 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/ProjectPanel.tsx` | `generated_template` | 18 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/PropertiesPanel.tsx` | `generated_template` | 12 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/SourceMonitor.tsx` | `generated_template` | 15 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/Timeline.tsx` | `generated_template` | 13 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/timelineModel.test.ts` | `generated_template` | 2 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/editor/ToolsPanel.tsx` | `generated_template` | 2 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/3. Video Editing Tool/src/style/index.css` | `token_source` | 39 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/App.tsx` | `generated_template` | 26 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/AddTrackDialog.tsx` | `generated_template` | 35 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ArrangementView.tsx` | `generated_template` | 40 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/BrowserPanel.tsx` | `generated_template` | 8 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/CreatePage.tsx` | `generated_template` | 72 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/DeliverPage.tsx` | `generated_template` | 72 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/DetailPanel.tsx` | `generated_template` | 13 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/DropdownMenu.tsx` | `generated_template` | 13 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/ExportDialog.tsx` | `generated_template` | 25 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/KeyboardShortcutsModal.tsx` | `generated_template` | 9 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/MasteringPage.tsx` | `generated_template` | 72 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/MediaPage.tsx` | `generated_template` | 34 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/MidiPluginRack.tsx` | `generated_template` | 38 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/MixerPanel.tsx` | `generated_template` | 15 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/MixPage.tsx` | `generated_template` | 190 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/PianoRoll.tsx` | `generated_template` | 41 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/PreferencesModal.tsx` | `generated_template` | 47 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/SessionView.tsx` | `generated_template` | 48 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/SoundDesignPage.tsx` | `generated_template` | 64 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/TransportBar.tsx` | `generated_template` | 19 |
| `apps/creative-app/roadmap/editor-workbench/4. Sound Editing App/src/app/components/WorkflowNav.tsx` | `generated_template` | 11 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/App.tsx` | `generated_template` | 9 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ErrorBoundary.tsx` | `generated_template` | 2 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/HotkeyManager.tsx` | `generated_template` | 9 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/MenuBar.tsx` | `generated_template` | 5 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/PluginManager.tsx` | `generated_template` | 12 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/Toolbar.tsx` | `generated_template` | 2 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/Viewport3D.tsx` | `generated_template` | 4 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ViewportGizmo.tsx` | `generated_template` | 48 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/ViewportHeader.tsx` | `generated_template` | 28 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/WorkspaceBar.tsx` | `generated_template` | 3 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/AnimationWorkspace.tsx` | `generated_template` | 93 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/AssetsWorkspace.tsx` | `generated_template` | 213 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/LayoutWorkspace.tsx` | `generated_template` | 112 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/ModelingWorkspace.tsx` | `generated_template` | 132 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/RenderingWorkspace.tsx` | `generated_template` | 55 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/ScriptingWorkspace.tsx` | `generated_template` | 38 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/SculptingWorkspace.tsx` | `generated_template` | 126 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/ShadingWorkspace.tsx` | `generated_template` | 68 |
| `apps/creative-app/roadmap/editor-workbench/5. 3D Object Editor App/src/app/components/workspaces/UVEditingWorkspace.tsx` | `generated_template` | 90 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/App.tsx` | `generated_template` | 3 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ActivityBar.tsx` | `generated_template` | 16 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/AgentPanel.tsx` | `generated_template` | 223 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/AgentsSidebar.tsx` | `generated_template` | 144 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/CodeEditor.tsx` | `generated_template` | 35 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/CommandPalette.tsx` | `generated_template` | 30 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/DebugPanel.tsx` | `generated_template` | 221 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ExtensionsPanel.tsx` | `generated_template` | 199 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/FileExplorer.tsx` | `generated_template` | 45 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/ide-store.ts` | `generated_template` | 23 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/MenuBar.tsx` | `generated_template` | 35 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/SearchPanel.tsx` | `generated_template` | 81 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/SettingsPanel.tsx` | `generated_template` | 261 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/SourceControlPanel.tsx` | `generated_template` | 164 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/StatusBar.tsx` | `generated_template` | 17 |
| `apps/creative-app/roadmap/editor-workbench/99. Comprehensive IDE for Code Editing/src/app/components/TerminalPanel.tsx` | `generated_template` | 38 |
| `apps/creative-app/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/src/app/App.tsx` | `generated_template` | 8 |
| `apps/creative-app/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/src/app/components/ColorPicker.tsx` | `generated_template` | 3 |
| `apps/creative-app/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/src/app/components/RandomGenerator.tsx` | `generated_template` | 62 |
| `apps/creative-app/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/src/app/components/RecordingIndicator.tsx` | `generated_template` | 5 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/App.tsx` | `generated_template` | 127 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/AsciiArt1.tsx` | `generated_template` | 2 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/AsciiArt2.tsx` | `generated_template` | 2 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/AsciiArt3.tsx` | `generated_template` | 2 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/AsciiArt5.tsx` | `generated_template` | 2 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/AsciiArt6.tsx` | `generated_template` | 2 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/ControlsContainer-2-219.tsx` | `generated_template` | 59 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/ControlsContainer-3-300.tsx` | `generated_template` | 93 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/ControlsContainer.tsx` | `generated_template` | 67 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/MacBookAir1.tsx` | `generated_template` | 93 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/Sidebar-17-64.tsx` | `generated_template` | 123 |
| `apps/creative-app/roadmap/editor-workbench/ASCII GEN 0.1 (Community)/src/imports/Sidebar.tsx` | `generated_template` | 99 |
| `apps/creative-app/roadmap/editor-workbench/Color Compass (Community)/src/app/components/ColorHarmonyButtons.tsx` | `generated_template` | 24 |
| `apps/creative-app/roadmap/editor-workbench/Color Compass (Community)/src/app/components/ColorSwatch.tsx` | `generated_template` | 9 |
| `apps/creative-app/roadmap/editor-workbench/Color Compass (Community)/src/app/components/ColorWheel.tsx` | `generated_template` | 10 |
| `apps/creative-app/roadmap/editor-workbench/Color Compass (Community)/src/app/components/CompassIconSizes.tsx` | `generated_template` | 11 |
| `apps/creative-app/roadmap/editor-workbench/Color Compass (Community)/src/app/components/CompassLogo.tsx` | `generated_template` | 6 |
| `apps/creative-app/roadmap/editor-workbench/Color Compass (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Color Compass (Community)/src/app/components/HarmonyWheelIcons.tsx` | `generated_template` | 3 |
| `apps/creative-app/roadmap/editor-workbench/Color Compass (Community)/src/app/components/WheelCenterIcon.tsx` | `generated_template` | 21 |
| `apps/creative-app/roadmap/editor-workbench/Custom Suit Designer Tool/src/App.tsx` | `generated_template` | 12 |
| `apps/creative-app/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ButtonSelector.tsx` | `generated_template` | 15 |
| `apps/creative-app/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/FabricSelector.tsx` | `generated_template` | 15 |
| `apps/creative-app/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/ImageUpload.tsx` | `generated_template` | 3 |
| `apps/creative-app/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/StyleSelector.tsx` | `generated_template` | 26 |
| `apps/creative-app/roadmap/editor-workbench/Custom Suit Designer Tool/src/components/SuitPreview.tsx` | `generated_template` | 14 |
| `apps/creative-app/roadmap/editor-workbench/FigPals Filters (Community)/src/app/App.tsx` | `generated_template` | 21 |
| `apps/creative-app/roadmap/editor-workbench/FigPals Filters (Community)/src/app/components/CMYKHalftoneProcessor.tsx` | `generated_template` | 4 |
| `apps/creative-app/roadmap/editor-workbench/FigPals Filters (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/FigPals Filters (Community)/src/app/components/FilterSelector.tsx` | `generated_template` | 11 |
| `apps/creative-app/roadmap/editor-workbench/FigPals Filters (Community)/src/app/components/GameboyProcessor.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/FigPals Filters (Community)/src/app/components/ImagePreview.tsx` | `generated_template` | 27 |
| `apps/creative-app/roadmap/editor-workbench/FigPals Filters (Community)/src/app/components/ImageSelector.tsx` | `generated_template` | 13 |
| `apps/creative-app/roadmap/editor-workbench/FigPals Filters (Community)/src/app/imports/Frame2.tsx` | `generated_template` | 20 |
| `apps/creative-app/roadmap/editor-workbench/FigPals Filters (Community)/src/app/imports/Frame8-15-191.tsx` | `generated_template` | 14 |
| `apps/creative-app/roadmap/editor-workbench/FigPals Filters (Community)/src/app/imports/Frame8.tsx` | `generated_template` | 14 |
| `apps/creative-app/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/App.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/components/glow-editor/ControlPanel.tsx` | `generated_template` | 60 |
| `apps/creative-app/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/components/glow-editor/GlowEditor.tsx` | `generated_template` | 5 |
| `apps/creative-app/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/components/glow-editor/Preview.tsx` | `generated_template` | 55 |
| `apps/creative-app/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/imports/Frame3.tsx` | `generated_template` | 12 |
| `apps/creative-app/roadmap/editor-workbench/Glow Effect CSS Editor (Community)/src/imports/GlowEffectCssEditor.tsx` | `generated_template` | 384 |
| `apps/creative-app/roadmap/editor-workbench/Halftone Image Converter (Community)/src/app/App.tsx` | `generated_template` | 4 |
| `apps/creative-app/roadmap/editor-workbench/Halftone Image Converter (Community)/src/app/components/CanvasPreview.tsx` | `generated_template` | 7 |
| `apps/creative-app/roadmap/editor-workbench/Halftone Image Converter (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Halftone Image Converter (Community)/src/app/components/HalftoneControls.tsx` | `generated_template` | 33 |
| `apps/creative-app/roadmap/editor-workbench/Pattern Generator Tool (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Pattern Generator Tool (Community)/src/components/PatternCanvas.tsx` | `generated_template` | 8 |
| `apps/creative-app/roadmap/editor-workbench/Pattern Generator Tool (Community)/src/components/PatternSidebar.tsx` | `generated_template` | 7 |
| `apps/creative-app/roadmap/editor-workbench/Pixel Pal Maker (Community)/src/app/App.tsx` | `generated_template` | 68 |
| `apps/creative-app/roadmap/editor-workbench/Pixel Pal Maker (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Pixel Pal Maker (Community)/src/app/components/PixelCharacter.tsx` | `generated_template` | 3 |
| `apps/creative-app/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/components/DragDropOverlay.tsx` | `generated_template` | 14 |
| `apps/creative-app/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/components/ImageUpload.tsx` | `generated_template` | 4 |
| `apps/creative-app/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/components/QRCodeGenerator.tsx` | `generated_template` | 22 |
| `apps/creative-app/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/components/QRCodeStudio.tsx` | `generated_template` | 44 |
| `apps/creative-app/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/imports/Box.tsx` | `generated_template` | 10 |
| `apps/creative-app/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/imports/CardContainer-23-521.tsx` | `generated_template` | 34 |
| `apps/creative-app/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/imports/Frame18.tsx` | `generated_template` | 4 |
| `apps/creative-app/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/imports/已经上传图片.tsx` | `generated_template` | 37 |
| `apps/creative-app/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/imports/文件拖放.tsx` | `generated_template` | 45 |
| `apps/creative-app/roadmap/editor-workbench/QR Code Generator 二维码生成器 (Community)/src/app/imports/输入文字.tsx` | `generated_template` | 36 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/App.tsx` | `generated_template` | 39 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/components/ASCIIColorTrio.tsx` | `generated_template` | 4 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/components/ColorInput.tsx` | `generated_template` | 6 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/components/ExportModal.tsx` | `generated_template` | 9 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/components/FileUpload.tsx` | `generated_template` | 13 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/components/Presets.tsx` | `generated_template` | 15 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/components/PresetSelect.tsx` | `generated_template` | 13 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/components/ThreeJSRenderer.tsx` | `generated_template` | 4 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/imports/Frame3.tsx` | `generated_template` | 8 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/utils/presets.ts` | `generated_template` | 121 |
| `apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/utils/shaders.ts` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Tonal Pattern Generator (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Tonal Pattern Generator (Community)/src/components/PatternGenerator.tsx` | `generated_template` | 31 |
| `apps/creative-app/roadmap/editor-workbench/Tonal Pattern Generator (Community)/src/imports/Frame18.tsx` | `generated_template` | 5 |
| `apps/creative-app/roadmap/editor-workbench/Tonal Pattern Generator (Community)/src/imports/Frame9-2018-381.tsx` | `generated_template` | 32 |
| `apps/creative-app/roadmap/editor-workbench/Tonal Pattern Generator (Community)/src/imports/Frame9.tsx` | `generated_template` | 32 |
| `apps/creative-app/roadmap/editor-workbench/Tonal Pattern Generator (Community)/src/imports/Stripes.tsx` | `generated_template` | 25 |
| `apps/creative-app/roadmap/editor-workbench/Video Storyboard Generator (Community)/src/app/App.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Video Storyboard Generator (Community)/src/app/components/ExportDialog.tsx` | `generated_template` | 4 |
| `apps/creative-app/roadmap/editor-workbench/Video Storyboard Generator (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Wave Animation Generator (Community)/src/app/App.tsx` | `generated_template` | 4 |
| `apps/creative-app/roadmap/editor-workbench/Wave Animation Generator (Community)/src/app/components/ColorPicker.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Wave Animation Generator (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/roadmap/editor-workbench/Wave Animation Generator (Community)/src/app/components/WaveCanvas.tsx` | `generated_template` | 1 |
| `apps/creative-app/src/app/pages/ColorLabPage.tsx` | `token_source` | 2 |
| `apps/creative-app/src/app/pages/ColorPickersPage.tsx` | `token_source` | 2 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/AssetManager.tsx` | `generated_template` | 14 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/AuthScreen.tsx` | `generated_template` | 18 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/DesignTokens.tsx` | `generated_template` | 15 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/MainDashboard.tsx` | `generated_template` | 74 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ProjectDashboard.tsx` | `generated_template` | 9 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/ProjectList.tsx` | `generated_template` | 16 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/AssetsLibraryTab.tsx` | `generated_template` | 240 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/BatchWorkTab.tsx` | `generated_template` | 28 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ClientUpdatesTab.tsx` | `generated_template` | 34 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ContentTab.tsx` | `generated_template` | 354 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/DesignSystemTab.tsx` | `generated_template` | 148 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/DesignTab.tsx` | `generated_template` | 712 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ExportingTab.tsx` | `generated_template` | 8 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/PostingTab.tsx` | `generated_template` | 218 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/ProjectsTab.tsx` | `generated_template` | 267 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/QATab.tsx` | `generated_template` | 33 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs/SetupTab.tsx` | `generated_template` | 367 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/TeamCollaboration.tsx` | `generated_template` | 23 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/style/default_theme.css` | `token_source` | 65 |
| `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/style/globals.css` | `token_source` | 65 |
| `apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/app/App.tsx` | `generated_template` | 9 |
| `apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/app/components/AssetLibrary.tsx` | `generated_template` | 20 |
| `apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/app/components/DataManagement.tsx` | `generated_template` | 23 |
| `apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/app/components/HelpInstructions.tsx` | `generated_template` | 46 |
| `apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/app/components/NamingConventions.tsx` | `generated_template` | 27 |
| `apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/app/components/ProjectList.tsx` | `generated_template` | 19 |
| `apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/app/components/SwapConfigurator.tsx` | `generated_template` | 20 |
| `apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/style/default_theme.css` | `token_source` | 65 |
| `apps/creative-app/XX.&5. Creative Management - Plugin - Video/src/style/globals.css` | `token_source` | 65 |
| `apps/customer-success-app/Active/bookwithbenji/public/design-system-project-sheet.css` | `token_source` | 10 |
| `apps/customer-success-app/Active/leadcarvan/public/tokens.css` | `token_source` | 48 |
| `apps/customer-success-app/Active/oneandonlybenji/public/design-system-project-sheet.css` | `token_source` | 12 |
| `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Cabinet Maker/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Cabinet Maker/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Digital Product/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Digital Product/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Electrician/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Electrician/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - HVAC/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - HVAC/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Landscaping/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Landscaping/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - M&A/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - M&A/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Plumbing/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Plumbing/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Real Estate/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Real Estate/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Roofing/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Roofing/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Solar/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Solar/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment/src/styles/theme.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment/src/styles/vendor/ds-tokens/colors.css` | `token_source` | 246 |
| `apps/customer-success-app/Active/yourhvacinfo/public/tokens.css` | `token_source` | 42 |
| `apps/customer-success-app/Active/yoursolarinfo/design-system-project-sheet.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/yoursolarinfo/public/design-system-project-sheet.css` | `token_source` | 1 |
| `apps/customer-success-app/Active/yoursolarinfo/public/tokens.css` | `token_source` | 42 |
| `apps/customer-success-app/Active/yoursolarinfo/tokens.css` | `token_source` | 42 |
| `apps/finance-app/src/style/app.css` | `token_source` | 1 |
| `apps/game-app-app/game/Game - Auction/src/App.tsx` | `generated_template` | 41 |
| `apps/game-app-app/game/Game - Auction/src/components/AuctionItem.tsx` | `generated_template` | 41 |
| `apps/game-app-app/game/Game - Auction/src/components/BidDialog.tsx` | `generated_template` | 66 |
| `apps/game-app-app/game/Game - Auction/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/Game - Auction/src/components/FilterPanel.tsx` | `generated_template` | 58 |
| `apps/game-app-app/game/Game - Auction/src/components/PlayerWallet.tsx` | `generated_template` | 28 |
| `apps/game-app-app/game/Game - Auction/src/data/mockData.ts` | `generated_template` | 9 |
| `apps/game-app-app/game/Game - game/src/App.tsx` | `generated_template` | 52 |
| `apps/game-app-app/game/Game - game/src/components/AuctionHouse.tsx` | `generated_template` | 146 |
| `apps/game-app-app/game/Game - game/src/components/CharacterCard.tsx` | `generated_template` | 23 |
| `apps/game-app-app/game/Game - game/src/components/CharacterCustomization.tsx` | `generated_template` | 174 |
| `apps/game-app-app/game/Game - game/src/components/CharacterInfo.tsx` | `generated_template` | 73 |
| `apps/game-app-app/game/Game - game/src/components/FactionScreen.tsx` | `generated_template` | 46 |
| `apps/game-app-app/game/Game - game/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/Game - game/src/components/GameWorld.tsx` | `generated_template` | 170 |
| `apps/game-app-app/game/Game - game/src/components/GuildOverlayNew.tsx` | `generated_template` | 320 |
| `apps/game-app-app/game/Game - game/src/components/InventoryScreen.tsx` | `generated_template` | 96 |
| `apps/game-app-app/game/Game - game/src/components/LeaderboardScreen.tsx` | `generated_template` | 104 |
| `apps/game-app-app/game/Game - game/src/components/MapOverlay.tsx` | `generated_template` | 38 |
| `apps/game-app-app/game/Game - game/src/components/PartyScreen.tsx` | `generated_template` | 186 |
| `apps/game-app-app/game/Game - game/src/components/QuestsScreen.tsx` | `generated_template` | 85 |
| `apps/game-app-app/game/Game - game/src/components/ServerSelect.tsx` | `generated_template` | 109 |
| `apps/game-app-app/game/Game - game/src/components/SettingsScreen.tsx` | `generated_template` | 257 |
| `apps/game-app-app/game/Game - game/src/components/SkillTreeScreen.tsx` | `generated_template` | 83 |
| `apps/game-app-app/game/Game - game/src/components/StatsScreen.tsx` | `generated_template` | 268 |
| `apps/game-app-app/game/Game - Loadout/src/App.tsx` | `generated_template` | 5 |
| `apps/game-app-app/game/Game - Loadout/src/components/DraggableItem.tsx` | `generated_template` | 5 |
| `apps/game-app-app/game/Game - Loadout/src/components/EquipmentSlots.tsx` | `generated_template` | 8 |
| `apps/game-app-app/game/Game - Loadout/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/Game - Loadout/src/components/InventoryGrid.tsx` | `generated_template` | 4 |
| `apps/game-app-app/game/Game - Loadout/src/components/InventorySlot.tsx` | `generated_template` | 11 |
| `apps/game-app-app/game/Game - Loadout/src/components/InventorySystem.tsx` | `generated_template` | 3 |
| `apps/game-app-app/game/Game - Loadout/src/components/ItemBar.tsx` | `generated_template` | 8 |
| `apps/game-app-app/game/Game - Loadout/src/components/Overview.tsx` | `generated_template` | 41 |
| `apps/game-app-app/game/Game - Loadout/src/components/StatsPanel.tsx` | `generated_template` | 40 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/App.tsx` | `generated_template` | 16 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/CharacterPreview.tsx` | `generated_template` | 13 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/EquipmentOverview.tsx` | `generated_template` | 36 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/EquipmentSlots.tsx` | `generated_template` | 34 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/GuildChat.tsx` | `generated_template` | 57 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/GuildInfo.tsx` | `generated_template` | 60 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/GuildMembersList.tsx` | `generated_template` | 31 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/GuildPage.tsx` | `generated_template` | 18 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/GuildVault.tsx` | `generated_template` | 66 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/InventoryGrid.tsx` | `generated_template` | 7 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/ItemCard.tsx` | `generated_template` | 12 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/ItemCustomization.tsx` | `generated_template` | 69 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/ItemDetails.tsx` | `generated_template` | 28 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/ServerSelection.tsx` | `generated_template` | 67 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/StatsPanel.tsx` | `generated_template` | 25 |
| `apps/game-app-app/game/Game - Map_ Inventory_ Guild/src/components/WorldMap.tsx` | `generated_template` | 61 |
| `apps/game-app-app/game/Game - Vehicle/src/app/App.tsx` | `generated_template` | 22 |
| `apps/game-app-app/game/Game - Vehicle/src/app/components/AchievementBadge.tsx` | `generated_template` | 21 |
| `apps/game-app-app/game/Game - Vehicle/src/app/components/AchievementsPanel.tsx` | `generated_template` | 15 |
| `apps/game-app-app/game/Game - Vehicle/src/app/components/CourseSelectionScreen.tsx` | `generated_template` | 92 |
| `apps/game-app-app/game/Game - Vehicle/src/app/components/CustomizationScreen.tsx` | `generated_template` | 100 |
| `apps/game-app-app/game/Game - Vehicle/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/Game - Vehicle/src/app/components/RacingGame.tsx` | `generated_template` | 111 |
| `apps/game-app-app/game/Game - Vehicle/src/app/components/Vehicle3DPreview.tsx` | `generated_template` | 14 |
| `apps/game-app-app/game/Game - Vehicle/src/app/components/VehicleCard.tsx` | `generated_template` | 19 |
| `apps/game-app-app/game/game-interactive/Animated Glow Card Display (Community)/src/components/AnimatedGlowCard.tsx` | `generated_template` | 7 |
| `apps/game-app-app/game/game-interactive/Animated Glow Card Display (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Audio Waveform Visualizer (Community)/src/app/App.tsx` | `generated_template` | 17 |
| `apps/game-app-app/game/game-interactive/Audio Waveform Visualizer (Community)/src/app/components/AudioVisualizer.tsx` | `generated_template` | 13 |
| `apps/game-app-app/game/game-interactive/Audio Waveform Visualizer (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Card Stack (Community)/src/app/App.tsx` | `generated_template` | 63 |
| `apps/game-app-app/game/game-interactive/Card Stack (Community)/src/app/components/EmbedPage.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Card Stack (Community)/src/app/components/ExportHTMLDialog.tsx` | `generated_template` | 17 |
| `apps/game-app-app/game/game-interactive/Card Stack (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Confetti Burst Animation (Community)/src/App.tsx` | `generated_template` | 14 |
| `apps/game-app-app/game/game-interactive/Confetti Burst Animation (Community)/src/components/ConfettiBurst.tsx` | `generated_template` | 10 |
| `apps/game-app-app/game/game-interactive/Confetti Burst Animation (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/dot matrix background (Community)/src/App.tsx` | `generated_template` | 5 |
| `apps/game-app-app/game/game-interactive/dot matrix background (Community)/src/components/ColorPalette.tsx` | `generated_template` | 24 |
| `apps/game-app-app/game/game-interactive/dot matrix background (Community)/src/components/ControlPanel.tsx` | `generated_template` | 47 |
| `apps/game-app-app/game/game-interactive/dot matrix background (Community)/src/components/DotPatternCanvas.tsx` | `generated_template` | 8 |
| `apps/game-app-app/game/game-interactive/dot matrix background (Community)/src/components/DotPatternControlPanel.tsx` | `generated_template` | 91 |
| `apps/game-app-app/game/game-interactive/dot matrix background (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/dot matrix background (Community)/src/components/MatrixCanvas.tsx` | `generated_template` | 19 |
| `apps/game-app-app/game/game-interactive/dot matrix background (Community)/src/components/PixelCanvas.tsx` | `generated_template` | 11 |
| `apps/game-app-app/game/game-interactive/dot matrix background (Community)/src/components/TerminalCanvas.tsx` | `generated_template` | 11 |
| `apps/game-app-app/game/game-interactive/dot matrix background (Community)/src/components/TerminalControlPanel.tsx` | `generated_template` | 47 |
| `apps/game-app-app/game/game-interactive/Emotional Faces Display (Community)/src/components/EmotionalFace.tsx` | `generated_template` | 25 |
| `apps/game-app-app/game/game-interactive/Emotional Faces Display (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Emotional Faces Display (Community)/src/components/Logo.tsx` | `generated_template` | 10 |
| `apps/game-app-app/game/game-interactive/Emotional Faces Display (Community)/src/components/StuckEmoticon.tsx` | `generated_template` | 11 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/App.tsx` | `generated_template` | 51 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/components/AssetWrapper.tsx` | `generated_template` | 8 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/components/DraggablePart.tsx` | `generated_template` | 16 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/components/InteractiveBoundingBox.tsx` | `generated_template` | 19 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/components/MonsterCanvas.tsx` | `generated_template` | 15 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/components/MonsterPart.tsx` | `generated_template` | 64 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/components/PartsPalette.tsx` | `generated_template` | 35 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/components/SelectionOverlay.tsx` | `generated_template` | 15 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/components/SelectorCard.tsx` | `generated_template` | 6 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/components/SelectorRow.tsx` | `generated_template` | 4 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Body-12-478.tsx` | `generated_template` | 86 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Body.tsx` | `generated_template` | 86 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Depth5Frame0.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Eyes.tsx` | `generated_template` | 116 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame1.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame10.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame11.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame12.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame13.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame14.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame15.tsx` | `generated_template` | 3 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame16.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame17.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame18.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame19-16-450.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame19.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame2.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame20-16-457.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame20.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame21-16-464.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame21.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame22.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame23.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame24.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame25.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame3.tsx` | `generated_template` | 3 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame4.tsx` | `generated_template` | 3 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame43.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame44.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame45.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame46-16-165.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame46.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame47-16-172.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame47.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame48-16-179.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame48.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame49.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame5.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame50.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame51.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame52.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame53.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame54.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame55.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame56.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame6.tsx` | `generated_template` | 3 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame7.tsx` | `generated_template` | 3 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame8.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Frame9.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/Mouths.tsx` | `generated_template` | 121 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/StitchDesign-10-278.tsx` | `generated_template` | 121 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/StitchDesign-3-306.tsx` | `generated_template` | 74 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/StitchDesign-4-500.tsx` | `generated_template` | 73 |
| `apps/game-app-app/game/game-interactive/FrankenFigs (Community)/src/app/imports/StitchDesign.tsx` | `generated_template` | 68 |
| `apps/game-app-app/game/game-interactive/Gooey (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Gooey (Community)/src/components/GenerativeIconBuilder.tsx` | `generated_template` | 55 |
| `apps/game-app-app/game/game-interactive/Gooey (Community)/src/components/MetaballGrid.tsx` | `generated_template` | 3 |
| `apps/game-app-app/game/game-interactive/Gooey (Community)/src/components/PNGTracer.tsx` | `generated_template` | 15 |
| `apps/game-app-app/game/game-interactive/Gooey (Community)/src/imports/IconFrame.tsx` | `generated_template` | 15 |
| `apps/game-app-app/game/game-interactive/Gooey (Community)/src/imports/Rectangle1.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Gooey (Community)/src/imports/Union-4-145.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Gooey (Community)/src/imports/Union-4-154.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Gooey (Community)/src/imports/Union.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Interactive Eye-Following Card (Community)/src/App.tsx` | `generated_template` | 5 |
| `apps/game-app-app/game/game-interactive/Interactive Eye-Following Card (Community)/src/components/Eye.tsx` | `generated_template` | 3 |
| `apps/game-app-app/game/game-interactive/Interactive Eye-Following Card (Community)/src/components/EyeCard.tsx` | `generated_template` | 14 |
| `apps/game-app-app/game/game-interactive/Interactive Eye-Following Card (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Interactive Eye-Following Card (Community)/src/imports/MonsterCard-4-146.tsx` | `generated_template` | 14 |
| `apps/game-app-app/game/game-interactive/Interactive Eye-Following Card (Community)/src/imports/MonsterCard.tsx` | `generated_template` | 16 |
| `apps/game-app-app/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/src/app/App.tsx` | `generated_template` | 8 |
| `apps/game-app-app/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/src/app/components/ControlPanel.tsx` | `generated_template` | 10 |
| `apps/game-app-app/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/src/app/components/FileUpload.tsx` | `generated_template` | 14 |
| `apps/game-app-app/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/src/app/components/FlagPresets.tsx` | `generated_template` | 11 |
| `apps/game-app-app/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/src/app/components/FlagScene.tsx` | `generated_template` | 6 |
| `apps/game-app-app/game/game-interactive/Rekah_ Interactive Grid Gallery (Community)/src/app/App.tsx` | `generated_template` | 3 |
| `apps/game-app-app/game/game-interactive/Rekah_ Interactive Grid Gallery (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Rotating Spherical Plexus Animation (Community)/src/App.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/Rotating Spherical Plexus Animation (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Rotating Spherical Plexus Animation (Community)/src/components/SphericalPlexus.tsx` | `generated_template` | 6 |
| `apps/game-app-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/App.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/components/ui/CameraConfigOverlay.jsx` | `generated_template` | 25 |
| `apps/game-app-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/components/ui/ControlPanel.jsx` | `generated_template` | 8 |
| `apps/game-app-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/components/ui/ImageDropZone.jsx` | `generated_template` | 20 |
| `apps/game-app-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/components/ui/ImageUploadOverlay.jsx` | `generated_template` | 11 |
| `apps/game-app-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/components/webgl/KineticScene.jsx` | `generated_template` | 6 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/App.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/BigCardsView.tsx` | `generated_template` | 6 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/BigFlipCard.tsx` | `generated_template` | 13 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/CountdownView.tsx` | `generated_template` | 80 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/DarkFlipCard.tsx` | `generated_template` | 45 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/DoubleFlipCard.tsx` | `generated_template` | 45 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/FlipCard.tsx` | `generated_template` | 30 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/MessageDisplay.tsx` | `generated_template` | 3 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/SingleFlipCard.tsx` | `generated_template` | 51 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/components/SingleFlipCardDark.tsx` | `generated_template` | 50 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/imports/BlackFridayCountdownTimer-25-431.tsx` | `generated_template` | 231 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/imports/BlackFridayCountdownTimer.tsx` | `generated_template` | 381 |
| `apps/game-app-app/game/game-interactive/Skeuomorphism Countdown Timer Message Skepticism (Community)/src/app/imports/Frame175038.tsx` | `generated_template` | 548 |
| `apps/game-app-app/game/game-interactive/Spinning Wheel Icebreaker Game (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Spinning Wheel Icebreaker Game (Community)/src/app/components/SpinningWheel.tsx` | `generated_template` | 21 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/Footer.tsx` | `generated_template` | 13 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/Header.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/Logo.tsx` | `generated_template` | 5 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/MagicalBackground.tsx` | `generated_template` | 8 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/Navbar.tsx` | `generated_template` | 24 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/pages/CardSelection.tsx` | `generated_template` | 12 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/pages/ChooseSpread.tsx` | `generated_template` | 26 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/pages/JournalPage.tsx` | `generated_template` | 36 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/pages/LandingPage.tsx` | `generated_template` | 9 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/pages/ReadingPage.tsx` | `generated_template` | 93 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/TarotCard.tsx` | `generated_template` | 14 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/ui/mystic-button.tsx` | `generated_template` | 11 |
| `apps/game-app-app/game/game-interactive/Tarot Reading Web App (Community)/src/app/components/ui/ornate-button.tsx` | `generated_template` | 22 |
| `apps/game-app-app/game/game-interactive/Vinyl Record Player Music App (Community)/src/app/App.tsx` | `generated_template` | 7 |
| `apps/game-app-app/game/game-interactive/Vinyl Record Player Music App (Community)/src/app/components/ControlPanel.tsx` | `generated_template` | 18 |
| `apps/game-app-app/game/game-interactive/Vinyl Record Player Music App (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Vinyl Record Player Music App (Community)/src/app/components/Playlist.tsx` | `generated_template` | 11 |
| `apps/game-app-app/game/game-interactive/Vinyl Record Player Music App (Community)/src/app/components/Tonearm.tsx` | `generated_template` | 6 |
| `apps/game-app-app/game/game-interactive/Vinyl Record Player Music App (Community)/src/app/components/TrackInfo.tsx` | `generated_template` | 9 |
| `apps/game-app-app/game/game-interactive/Vinyl Record Player Music App (Community)/src/app/components/VinylRecord.tsx` | `generated_template` | 18 |
| `apps/game-app-app/game/game-interactive/Viro Particles (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/game-interactive/Viro Particles (Community)/src/app/components/Particle.ts` | `generated_template` | 5 |
| `apps/game-app-app/game/game-interactive/Viro Particles (Community)/src/app/components/ParticleSystem.tsx` | `generated_template` | 16 |
| `apps/game-app-app/game/game-interactive/Viro Particles (Community)/src/app/components/ScientificDataPanel.tsx` | `generated_template` | 115 |
| `apps/game-app-app/game/game-interactive/Viro Particles (Community)/src/app/components/VirusMeshRenderer.ts` | `generated_template` | 6 |
| `apps/game-app-app/game/game-interactive/Viro Particles (Community)/src/app/components/VirusParticleDesign.tsx` | `generated_template` | 187 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/app/App.tsx` | `generated_template` | 4 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/app/components/CardGame-v31-new-layout.tsx` | `generated_template` | 204 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/app/components/EndTurnButton.tsx` | `generated_template` | 2 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/app/components/GameMessageBox.tsx` | `generated_template` | 33 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/app/components/GameOverPopup.tsx` | `generated_template` | 67 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/app/components/PileButton.tsx` | `generated_template` | 20 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/app/components/PixelGame.tsx` | `generated_template` | 45 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/app/components/PreScreen.tsx` | `generated_template` | 6 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/app/components/TutorialHint.tsx` | `generated_template` | 9 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/imports/Frame427323098.tsx` | `generated_template` | 47 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/imports/Frame427323160-2006-238.tsx` | `generated_template` | 45 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/imports/Frame427323160.tsx` | `generated_template` | 46 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/imports/Frame427323270-36-389.tsx` | `generated_template` | 68 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/imports/Frame427323270.tsx` | `generated_template` | 68 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/imports/Group427323298.tsx` | `generated_template` | 38 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/imports/Group427323302.tsx` | `generated_template` | 48 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/imports/Group427323304.tsx` | `generated_template` | 8 |
| `apps/game-app-app/game/Genshin Impact TCG (Community)/src/imports/Secondary.tsx` | `generated_template` | 20 |
| `apps/product-app/product_components/offer-creation/scenario/scenario-comparison.tsx` | `generated_template` | 6 |
| `apps/product-app/product_components/offer-creation/scenario/scenario-library.tsx` | `generated_template` | 1 |
| `apps/product-app/product_components/offer-creation/scenario/what-if-studio.tsx` | `generated_template` | 4 |
| `apps/product-app/product_components/offer-creation/screens/analytics-center.tsx` | `generated_template` | 17 |
| `apps/product-app/product_components/offer-creation/screens/analytics-hub.tsx` | `generated_template` | 20 |
| `apps/product-app/product_components/offer-creation/screens/dashboard.tsx` | `generated_template` | 7 |
| `apps/product-app/product_components/offer-creation/screens/experiment-comparison.tsx` | `generated_template` | 3 |
| `apps/product-app/product_components/offer-creation/screens/funnel-builder.tsx` | `generated_template` | 38 |
| `apps/product-app/product_components/offer-creation/screens/revenue-simulator.tsx` | `generated_template` | 24 |
| `apps/product-app/product_components/offer-management/AdvancedFilters.tsx` | `generated_template` | 33 |
| `apps/product-app/product_components/offer-management/AIAssistant.tsx` | `generated_template` | 57 |
| `apps/product-app/product_components/offer-management/AnalyticsDashboard.tsx` | `generated_template` | 125 |
| `apps/product-app/product_components/offer-management/ApprovalWorkflow.tsx` | `generated_template` | 20 |
| `apps/product-app/product_components/offer-management/AssetLibrary.tsx` | `generated_template` | 53 |
| `apps/product-app/product_components/offer-management/BrandsManager.tsx` | `generated_template` | 40 |
| `apps/product-app/product_components/offer-management/BulkActionsToolbar.tsx` | `generated_template` | 20 |
| `apps/product-app/product_components/offer-management/CalendarListView.tsx` | `generated_template` | 43 |
| `apps/product-app/product_components/offer-management/CalendarTimelineView.tsx` | `generated_template` | 77 |
| `apps/product-app/product_components/offer-management/CalendarViewSwitcher.tsx` | `generated_template` | 8 |
| `apps/product-app/product_components/offer-management/CalendarWeekView.tsx` | `generated_template` | 44 |
| `apps/product-app/product_components/offer-management/CampaignManager.tsx` | `generated_template` | 88 |
| `apps/product-app/product_components/offer-management/CommentsPanel.tsx` | `generated_template` | 25 |
| `apps/product-app/product_components/offer-management/ContentCalendar.tsx` | `generated_template` | 109 |
| `apps/product-app/product_components/offer-management/EmptyState.tsx` | `generated_template` | 10 |
| `apps/product-app/product_components/offer-management/LocationsManager.tsx` | `generated_template` | 135 |
| `apps/product-app/product_components/offer-management/NicheManager.tsx` | `generated_template` | 79 |
| `apps/product-app/product_components/offer-management/NotificationsPanel.tsx` | `generated_template` | 40 |
| `apps/product-app/product_components/offer-management/ProductsManager.tsx` | `generated_template` | 62 |
| `apps/product-app/product_components/offer-management/ServicesManager.tsx` | `generated_template` | 146 |
| `apps/product-app/product_components/offer-management/TeamManager.tsx` | `generated_template` | 89 |
| `apps/product-app/product_components/tracking-app/metric-card.tsx` | `generated_template` | 6 |
| `apps/product-app/product_components/tracking-app/page-header.tsx` | `generated_template` | 7 |
| `apps/product-app/product_components/tracking-app/sidebar.tsx` | `generated_template` | 5 |
| `apps/product-app/product_pages/tracking-app/alerts.tsx` | `generated_template` | 50 |
| `apps/product-app/product_pages/tracking-app/cohorts.tsx` | `generated_template` | 19 |
| `apps/product-app/product_pages/tracking-app/dashboard.tsx` | `generated_template` | 45 |
| `apps/product-app/product_pages/tracking-app/events.tsx` | `generated_template` | 52 |
| `apps/product-app/product_pages/tracking-app/funnels.tsx` | `generated_template` | 51 |
| `apps/product-app/product_pages/tracking-app/identity-resolution.tsx` | `generated_template` | 38 |
| `apps/product-app/product_pages/tracking-app/journeys.tsx` | `generated_template` | 18 |
| `apps/product-app/product_pages/tracking-app/privacy-manager.tsx` | `generated_template` | 54 |
| `apps/product-app/product_pages/tracking-app/reports.tsx` | `generated_template` | 40 |
| `apps/product-app/product_pages/tracking-app/schema-manager.tsx` | `generated_template` | 31 |
| `apps/product-app/product_pages/tracking-app/session-replay.tsx` | `generated_template` | 35 |
| `apps/product-app/product_pages/tracking-app/settings.tsx` | `generated_template` | 55 |
| `apps/product-app/product_pages/tracking-app/users.tsx` | `generated_template` | 33 |
| `apps/product-app/src/app/models/tracking-app-mock-data.ts` | `generated_template` | 12 |
| `apps/product-app/src/app/standalone-imports/offer-management/AIContentSuggestions.ts` | `generated_template` | 1 |
| `apps/product-app/src/app/standalone-imports/offer-management/App.tsx` | `generated_template` | 34 |
| `apps/product-app/src/style/offer-creation/index.css` | `token_source` | 4 |
| `apps/product-app/src/style/offer-creation/theme.css` | `token_source` | 93 |
| `apps/product-app/src/style/offer-management/theme.css` | `token_source` | 65 |
| `apps/product-app/src/style/tracking-app/index.css` | `token_source` | 6 |
| `apps/product-app/src/style/tracking-app/theme.css` | `token_source` | 65 |
| `apps/product-app/templates/Project - Integrated Factoring/src/style/theme.css` | `token_source` | 1 |
| `apps/product-app/templates/Template - Cabinet Maker/src/style/theme.css` | `token_source` | 1 |
| `apps/product-app/templates/Template - Digital Product/src/style/theme.css` | `token_source` | 1 |
| `apps/product-app/templates/Template - Electrician/src/style/theme.css` | `token_source` | 1 |
| `apps/product-app/templates/Template - HVAC/src/style/theme.css` | `token_source` | 1 |
| `apps/product-app/templates/Template - Landscaping/src/style/theme.css` | `token_source` | 1 |
| `apps/product-app/templates/Template - M&A/src/style/theme.css` | `token_source` | 1 |
| `apps/product-app/templates/Template - Plumbing/src/style/theme.css` | `token_source` | 1 |
| `apps/product-app/templates/Template - Real Estate/src/style/theme.css` | `token_source` | 1 |
| `apps/product-app/templates/Template - Roofing/src/style/theme.css` | `token_source` | 1 |
| `apps/product-app/templates/Template - Solar/src/style/theme.css` | `token_source` | 1 |
| `apps/product-app/templates/Template - Suppliment/src/style/theme.css` | `token_source` | 1 |
| `apps/project-management-app/src/style/app.css` | `token_source` | 20 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/App.tsx` | `generated_template` | 2 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/components/AgentsPage.tsx` | `generated_template` | 3 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/components/BookmarksPage.tsx` | `generated_template` | 4 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/components/BrowserFrame.tsx` | `generated_template` | 2 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/components/ProfileMenu.tsx` | `generated_template` | 8 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/components/PWAInstallPrompt.tsx` | `generated_template` | 26 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/components/PWAUpdateNotification.tsx` | `generated_template` | 16 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/components/SettingsDropdown.tsx` | `generated_template` | 12 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/components/SettingsPage.tsx` | `generated_template` | 10 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/components/TabBar.tsx` | `generated_template` | 2 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/components/ZoomPage.tsx` | `generated_template` | 2 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/electron-main.js` | `generated_template` | 2 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/index.html` | `generated_template` | 5 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/public/icons/icon-generator.html` | `generated_template` | 27 |
| `server-launcher/03-platform-runtime/69. Browser/src/app/public/offline.html` | `generated_template` | 38 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/apps/CloudStorageManager.tsx` | `generated_template` | 135 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/apps/FileExplorer.tsx` | `generated_template` | 157 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/apps/MediaPlayer.tsx` | `generated_template` | 41 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/apps/Settings.tsx` | `generated_template` | 827 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/apps/SystemMonitor.tsx` | `generated_template` | 28 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/apps/Terminal.tsx` | `generated_template` | 6 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/AssistantModal.tsx` | `generated_template` | 33 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/ContextMenu.tsx` | `generated_template` | 20 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/Desktop.tsx` | `generated_template` | 16 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/LockScreen.tsx` | `generated_template` | 34 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/modals/ComputeModal.tsx` | `generated_template` | 33 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/modals/EnergyModal.tsx` | `generated_template` | 39 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/modals/GpuModal.tsx` | `generated_template` | 41 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/modals/LinkDeviceModal.tsx` | `generated_template` | 55 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/modals/NetworkModal.tsx` | `generated_template` | 27 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/modals/TimeModal.tsx` | `generated_template` | 33 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/modals/TrafficModal.tsx` | `generated_template` | 52 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/modals/VolumeModal.tsx` | `generated_template` | 32 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/modals/WeatherModal.tsx` | `generated_template` | 30 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/NotificationBar.tsx` | `generated_template` | 17 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/StartMenu.tsx` | `generated_template` | 35 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/Taskbar.tsx` | `generated_template` | 30 |
| `server-launcher/03-platform-runtime/69. OS/src/app/components/Window.tsx` | `generated_template` | 13 |
| `server-launcher/src/app/src/renderer/tokens.css` | `token_source` | 32 |
| `apps/tech-app/sandbox-apps/data-tools/Add Mermaid Diagram (Community)/src/app/App.tsx` | `generated_template` | 12 |
| `apps/tech-app/sandbox-apps/data-tools/Add Mermaid Diagram (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/Add Mermaid Diagram (Community)/src/app/components/MermaidViewer.tsx` | `generated_template` | 2 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/App.tsx` | `generated_template` | 9 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/Controls.tsx` | `generated_template` | 76 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/DebugPanel.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/Header.tsx` | `generated_template` | 5 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/InstagramButton.tsx` | `generated_template` | 20 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/InterfaceEvaluation.tsx` | `generated_template` | 4 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/PrivacyConsent.tsx` | `generated_template` | 7 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/StatusPanel.tsx` | `generated_template` | 4 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/SystemInfo.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/SystemInfoDialog.tsx` | `generated_template` | 6 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/UploadCard.tsx` | `generated_template` | 22 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/components/Viewer.tsx` | `generated_template` | 8 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/imports/Button.tsx` | `generated_template` | 17 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/imports/Controls-72-1438.tsx` | `generated_template` | 32 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/imports/Controls-72-1470.tsx` | `generated_template` | 51 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/imports/Footer.tsx` | `generated_template` | 13 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/imports/Frame1171274933.tsx` | `generated_template` | 11 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/imports/HeatMap.tsx` | `generated_template` | 121 |
| `apps/tech-app/sandbox-apps/data-tools/Attention Heat Map (Community)/src/lib/canvas.ts` | `generated_template` | 9 |
| `apps/tech-app/sandbox-apps/data-tools/Design Circular Organogram (Community)/src/app/App.tsx` | `generated_template` | 2 |
| `apps/tech-app/sandbox-apps/data-tools/Design Circular Organogram (Community)/src/app/components/ConnectionLine.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/Design Circular Organogram (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/Design Circular Organogram (Community)/src/app/components/OrgNode.tsx` | `generated_template` | 4 |
| `apps/tech-app/sandbox-apps/data-tools/IoT Water Level Monitoring Flowchart (Copy) (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/IoT Water Level Monitoring Flowchart (Copy) (Community)/src/components/IoTFlowchart.tsx` | `generated_template` | 33 |
| `apps/tech-app/sandbox-apps/data-tools/IoT Water Level Monitoring Flowchart (Copy) (Community)/src/components/Login.tsx` | `generated_template` | 50 |
| `apps/tech-app/sandbox-apps/data-tools/IoT Water Level Monitoring Flowchart (Copy) (Community)/src/components/WaterLevelDashboard.tsx` | `generated_template` | 115 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/App.tsx` | `generated_template` | 3 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/AboutModal.tsx` | `generated_template` | 22 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/CustomCursor.tsx` | `generated_template` | 11 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/EventCard.tsx` | `generated_template` | 30 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/MapCanvas.tsx` | `generated_template` | 15 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/OnboardingCard.tsx` | `generated_template` | 60 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/OnboardingTooltip.tsx` | `generated_template` | 7 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/Sidebar.tsx` | `generated_template` | 44 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/SimultaneousPanel.tsx` | `generated_template` | 29 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/TimelineBar.tsx` | `generated_template` | 36 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/app/components/TopBar.tsx` | `generated_template` | 8 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/imports/Container.tsx` | `generated_template` | 228 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/imports/Group6.tsx` | `generated_template` | 6 |
| `apps/tech-app/sandbox-apps/data-tools/Mappistry (Community)/src/imports/LinkedInIcon2.tsx` | `generated_template` | 2 |
| `apps/tech-app/sandbox-apps/data-tools/n8n Workflow Diagram Visualization (Community)/src/App.tsx` | `generated_template` | 33 |
| `apps/tech-app/sandbox-apps/data-tools/n8n Workflow Diagram Visualization (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/Organizational Structure Chart (Community)/src/App.tsx` | `generated_template` | 105 |
| `apps/tech-app/sandbox-apps/data-tools/Organizational Structure Chart (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/Swimlane Diagram Creation (Community)/src/App.tsx` | `generated_template` | 5 |
| `apps/tech-app/sandbox-apps/data-tools/Swimlane Diagram Creation (Community)/src/components/Connector.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/Swimlane Diagram Creation (Community)/src/components/figma/ImageWithFallback.tsx` | `generated_template` | 1 |
| `apps/tech-app/sandbox-apps/data-tools/Swimlane Diagram Creation (Community)/src/components/FlowchartNode.tsx` | `generated_template` | 20 |
| `apps/tech-app/sandbox-apps/data-tools/Swimlane Diagram Creation (Community)/src/components/SwimlaneDiagram.tsx` | `generated_template` | 37 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/AccessibilityGuide.tsx` | `generated_template` | 46 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/AvatarLibrary.tsx` | `generated_template` | 32 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/badge.tsx` | `generated_template` | 1 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/ColorPalette.tsx` | `generated_template` | 236 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/ComponentShowcase.tsx` | `generated_template` | 8 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/FullLibrary.tsx` | `generated_template` | 24 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/IconLibrary.tsx` | `generated_template` | 18 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/SpacingSystem.tsx` | `generated_template` | 11 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/ThemeConfiguration.tsx` | `generated_template` | 16 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/ThemeSettings.tsx` | `generated_template` | 25 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/TypographySystem.tsx` | `generated_template` | 26 |
| `design_system/base/mirrored-components/apps/app-shell-app/shell_components/ViewportsGuide.tsx` | `generated_template` | 27 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/App.tsx` | `generated_template` | 28 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/components/CarCockpit.tsx` | `generated_template` | 59 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/components/KeyboardKeys.tsx` | `generated_template` | 56 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/components/Phone.tsx` | `generated_template` | 55 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/components/PS5Controller.tsx` | `generated_template` | 56 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/components/SettingsMenu.tsx` | `generated_template` | 48 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/components/Tablet.tsx` | `generated_template` | 68 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/components/ThreeDGlasses.tsx` | `generated_template` | 54 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/components/VRGoggles.tsx` | `generated_template` | 111 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/components/XboxController.tsx` | `generated_template` | 84 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/docs/source-app/index.html` | `generated_template` | 2 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/controller/docs/standalone/public/icons/icon-generator.html` | `generated_template` | 20 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/HomePageV2Landing.tokens.module.css` | `generated_template` | 14 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/LaunchpadPage.tokens.module.css` | `generated_template` | 35 |
| `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` | `generated_template` | 3 |
| `design_system/base/mirrored-components/apps/creative-app/src/app/features/landing-page-builder/components/builder/BuilderContext.tsx` | `generated_template` | 2 |
| `design_system/base/mirrored-components/apps/creative-app/src/app/features/landing-page-builder/components/builder/ElementRenderer.tsx` | `generated_template` | 1 |
| `design_system/tokens/CSS/brand-palette.css` | `token_source` | 24 |
| `design_system/tokens/CSS/colors.css` | `token_source` | 246 |
| `design_system/tokens/CSS/figma.css` | `token_source` | 238 |
| `design_system/tokens/CSS/project-admin-design-system.css` | `token_source` | 4 |
| `design_system/tokens/CSS/theme.css` | `token_source` | 1 |
| `design_system/tokens/CSS/themes/dark.css` | `token_source` | 37 |
| `design_system/tokens/CSS/themes/light.css` | `token_source` | 38 |
| `libraries/game/client-engine/src/particles/particle-system.test.ts` | `test_fixture` | 2 |
| `services/App-Shell/app-style-contracts/check-app-style-contracts.test.mjs` | `test_fixture` | 1 |
| `services/App-Shell/model-management/webApp/public/declared-schema-report.html` | `generated_template` | 1382 |
| `services/chat/chat-gateway/src/main/kotlin/chat/gateway/email/EmailPublicController.kt` | `email_template` | 10 |

## Top File Details


## Notes

- This is a static text-pattern audit. It does not understand runtime theming, computed style objects, or whether a literal is intentionally persisted user data.
- Findings inside token source files are allowlisted so the audit can preserve the current semantic token contract without treating its raw literals as migration debt.
- High-score files are the best migration candidates for replacing hard-coded colors, palette references, and arbitrary px values with semantic tokens or shared scales.

## Recommended Next Steps

- Split mixed app-shell theme files into token-only sources and component/layout CSS so raw token definitions can be allowlisted without hiding implementation debt.
- Retire `crm/dark-overrides.css` by replacing legacy hard-coded Tailwind color utilities with semantic classes or shared component variants.
- Replace direct `var(--dt-palette-___)` usage in app feature code with semantic surface, status, field, button, or tag tokens.
- Convert the highest-score app surfaces, especially onboarding, chat panels, and creative preview tools, away from raw palette values and arbitrary pixel utilities.
- Decide explicit policy for non-app surfaces such as email templates, model-management web UIs, and backend-stored brand defaults.
- Normalize generated front-end templates into semantic tokens before promotion into a manifest app or shared package.
- Add a CI or pre-merge step once the allowlist is stable enough that new debt should fail review.

