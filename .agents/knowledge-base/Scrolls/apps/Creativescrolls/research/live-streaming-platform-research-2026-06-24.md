# Creative Live Streaming Platform Research

Date: 2026-06-24
Primary plan: `apps/creative-app/roadmap/live-streaming-platform-integration-plan-2026-06-24.md`

## Summary

The live-streaming integration should be provider-neutral and capability-based. The major split is:

- Native live APIs: YouTube Live, Facebook Live, LinkedIn Live, Vimeo, Mux, Cloudflare Stream, AWS IVS, api.video, Dacast, Wowza, Brightcove, IBM Video Streaming, Restream, Castr.
- RTMP/manual or partner-gated social destinations: Twitch, Instagram Live, TikTok LIVE, X Live, Kick, Rumble, Telegram.
- Not useful as first-class broadcast destinations: Discord Go Live, Reddit RPAN, StreamYard as an embedded/API studio.

The recommended first build is Creative Live Streaming as a channel route with a platform catalog, manual RTMP destination storage, and a managed live hub such as Cloudflare Stream or Mux. Direct YouTube/Facebook/Twitch work can follow once OAuth/app-review and account eligibility are verified.

## Source Notes

- YouTube Live exposes broadcast/stream resources and binding/transition APIs: https://developers.google.com/youtube/v3/live/getting-started
- Meta Live Video API creates and manages Facebook live videos: https://developers.facebook.com/docs/live-video-api/
- Twitch exposes stream keys/ingest metadata, while RTMP starts the stream: https://dev.twitch.tv/docs/video-broadcast/
- LinkedIn Live Events is approval/tier gated: https://learn.microsoft.com/en-us/linkedin/consumer/integrations/live-video/
- Instagram Graph API is content-publishing oriented; Instagram Live Producer is RTMP/operator-key based: https://developers.facebook.com/docs/instagram-platform/content-publishing/ and https://about.instagram.com/blog/tips-and-tricks/instagram-live-producer
- TikTok public developer products center on content posting/display/webhooks rather than general live-event creation: https://developers.tiktok.com/
- X developer docs expose Posts/media/Spaces APIs; X live video is Media Studio Producer: https://docs.x.com/x-api/introduction and https://help.x.com/en/using-x/how-to-use-live-producer
- Cloudflare Stream supports live inputs and simulcast outputs: https://developers.cloudflare.com/stream/stream-live/ and https://developers.cloudflare.com/stream/stream-live/simulcasting/
- Mux, AWS IVS, Vimeo, api.video, Dacast, Wowza, Brightcove, and IBM are viable owned-video/enterprise host connectors.
- Restream and Castr are multistream broker candidates; StreamYard support says no public API.

## Follow-up

Convert the plan into a checklist only after product picks the first hub provider and confirms which social destination credentials are actually available.
