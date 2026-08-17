# LEARN-X Frontend
Run: `npm install` then `npm run dev`.
This is a runnable frontend-first prototype using local/mock data. Core interactions work in-browser: navigation, diagnostic flow, gap filters, concept map, adaptive activity completion, tutor interaction, notes generation, course browsing, teacher analytics, attendance session/check-in and interventions.
Connect the real FastAPI backend by replacing the mock data/service calls with typed API functions. Keep LLM keys on the server only.
Recommended integration order: Auth -> courses/content -> concepts -> diagnostics -> learning gaps -> prerequisite tracing -> adaptive -> mastery -> retention -> AI/RAG -> notes -> attendance -> analytics -> PWA/offline sync.
