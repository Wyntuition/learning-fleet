# Learning Fleet web app (bun run web) for Railway or any Docker host.
# Keep the Bun major in step with the version you use locally (bun --version).
FROM oven/bun:1 AS deps
WORKDIR /app
COPY package.json bun.lock tsconfig.base.json ./
COPY packages ./packages
RUN bun install --frozen-lockfile --production

FROM oven/bun:1 AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=8788
COPY --from=deps /app /app
COPY library ./library
COPY reports ./reports
COPY docs ./docs
COPY README.md LEARNING-STRATEGY.md ./
# Learner progress lives here. On Railway, mount a volume at /app/learners so it survives deploys.
RUN mkdir -p /app/learners
EXPOSE 8788
HEALTHCHECK --interval=30s --timeout=3s CMD bun -e "fetch('http://127.0.0.1:'+(process.env.PORT||8788)+'/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["bun", "run", "packages/web/src/server.ts"]
