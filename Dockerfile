# Download public Facebook videos, Reels & recorded Lives (MP4/MP3) and transcripts from any server
FROM node:22-alpine

WORKDIR /app
COPY package.json index.js index.d.ts LICENSE README.md ./
COPY bin ./bin
RUN chmod +x /app/bin/cli.js \
    && ln -s /app/bin/cli.js /usr/local/bin/facebook-suprsonic \
    && mkdir -p /videos && chown node:node /videos

USER node
WORKDIR /videos
ENTRYPOINT ["facebook-suprsonic"]
CMD ["--help"]
