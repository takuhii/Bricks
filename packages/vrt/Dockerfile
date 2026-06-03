FROM mcr.microsoft.com/playwright:v1.59.0-noble

# Install fonts for consistent cross-platform rendering
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    fonts-noto \
    fonts-noto-cjk && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app
