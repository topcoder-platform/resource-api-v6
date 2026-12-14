# syntax=docker/dockerfile:1

ARG NODE_VERSION=26.13.1

FROM node:${NODE_VERSION}-alpine AS build

ARG PNPM_VERSION=11.15.1

ENV CI=true
WORKDIR /resources-api

RUN apk upgrade --no-cache \
  && apk add --no-cache 'zlib>=1.4-r0' bash git openssh-client openssl \
  && npm install --global "pnpm@${PNPM_VERSION}" \
  && npm cache clean --force

# Install from the lockfile before copying the rest of the application. The
# package postinstall hook generates the three Prisma 7 service clients
# without connecting to a database. The committed external client is copied
# later with the rest of the source tree and is not regenerated.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml prisma.config.ts tsconfig.json tsconfig.build.json ./
COPY tools ./tools
COPY patches ./patches
COPY prisma ./prisma
RUN pnpm install --frozen-lockfile

COPY . .
RUN mkdir -p src/scripts/seed \
  && pnpm run test:dependency-compat \
  && pnpm lint \
  && pnpm test:logger \
  && pnpm build \
  && pnpm prune --prod

FROM alpine:3.24 AS production

ARG NODE_VERSION

ENV NODE_ENV=production
WORKDIR /resources-api

RUN apk upgrade --no-cache \
  && apk add --no-cache 'libcrypto3>=3.5.9-r1' 'libssl3>=3.5.9-r1' 'zlib>=1.4-r0' bash 'nodejs-current~26.13.1' \
  && test "$(node -p 'process.versions.node')" = "${NODE_VERSION}" \
  && addgroup -S -g 10001 app \
  && adduser -S -D -H -u 10001 -G app app

COPY --from=build --chown=app:app /resources-api/dist ./dist
COPY --from=build --chown=app:app /resources-api/node_modules ./node_modules
COPY --from=build --chown=app:app /resources-api/package.json ./package.json
COPY --from=build --chown=app:app /resources-api/config ./config
COPY --from=build --chown=app:app /resources-api/prisma.config.ts ./prisma.config.ts
COPY --from=build --chown=app:app /resources-api/prisma ./prisma
COPY --from=build --chown=app:app /resources-api/docs ./docs
COPY --from=build --chown=app:app /resources-api/packages/resources-prisma-client ./packages/resources-prisma-client
COPY --from=build --chown=app:app /resources-api/src/generated ./src/generated
COPY --from=build --chown=app:app /resources-api/src/scripts/seed ./src/scripts/seed
COPY --from=build --chown=app:app --chmod=755 /resources-api/appStartUp.sh ./appStartUp.sh

# Public RDS roots for verified PostgreSQL connections.
ADD --checksum=sha256:b1711d12bae51838581281e23b6cb97b1074016873b4dafc80ed14002462dd77 --chmod=0444 \
    https://truststore.pki.rds.amazonaws.com/us-east-1/us-east-1-bundle.pem /etc/ssl/certs/rds-us-east-1.pem

USER app
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=120s --retries=3 \
  CMD ["node", "-e", "const r=require('node:http').get('http://127.0.0.1:3000/v6/resources/health',r=>{r.resume();process.exit(r.statusCode>=200&&r.statusCode<300?0:1)});r.setTimeout(4000,()=>{r.destroy();process.exit(1)});r.on('error',()=>process.exit(1))"]
CMD ["./appStartUp.sh"]
