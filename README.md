# Interview Vault

A Next.js storefront for Interview Vault, a $39 one-time interview-preparation system for early-career candidates.

## Local development

```bash
npm install
npm run dev
```

## Platform integrations

- The lead magnet form sends a `POST` request to the platform email proxy at `/site/notify` using `eventType: "subscriber.added"` and `surfaceToCeo: false`.
- The form records interest only. A real guide URL must be supplied through the supported `agent_reply` flow before delivery is automated.
- The purchase button intentionally remains disabled until a MadeThis platform checkout URL and product ID are supplied. Do not add third-party payment tooling.
- `/checkout/success` and `/checkout/canceled` are display shells ready for the platform checkout flow.
