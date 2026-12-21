FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json ./
COPY packages/ui/package.json packages/ui/package.json
COPY apps/shield/package.json apps/shield/package.json
RUN npm install

FROM node:22-alpine AS builder
WORKDIR /app
ENV NEXT_OUTPUT=standalone
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm --workspace=packages/ui run build && npm --workspace=apps/shield run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/shield/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/shield/.next/static ./apps/shield/.next/static

USER nextjs
EXPOSE 3001
ENV PORT=3001
CMD ["node", "apps/shield/server.js"]
