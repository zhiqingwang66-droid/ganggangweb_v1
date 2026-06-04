# 港港跨境 IP 风险检测网页端

Next.js + React + TypeScript + Tailwind CSS implementation for a cross-border e-commerce intellectual property risk detection platform.

## Local Toolchain

Use a local Node.js installation. During development on this machine, Node.js was installed under `/Volumes/ZX110 1TB/kuajinggangg/tools/node-v22.16.0`.

Use this PATH prefix when running commands on this machine:

```bash
PATH="/Volumes/ZX110 1TB/kuajinggangg/tools/node-v22.16.0/bin:$PATH"
```

## Commands

```bash
npm install
npm run dev
npm run test
npm run lint
npm run typecheck
npm run build
```

## Routes

- `/`: homepage
- `/detect`: detection upload
- `/results/1001`: detection result
- `/dashboard`: user center
- `/reports/1001`: report viewer
- `/auth`: login/register
- `/admin`: admin view
- `/api/jobs/1001/report/pdf`: PDF download stub
