
FROM node:24

WORKDIR /app

RUN apt-get update && apt-get install -y \
    libaio1 \
    libnsl2 \
    tar \
    && rm -rf /var/lib/apt/lists/*

# Copy Oracle Instant Client archive
COPY oracle-instantclient.tar.gz /tmp/oracle-instantclient.tar.gz

# Extract Oracle libraries and preserve Linux symlinks
RUN mkdir -p /opt/oracle/instantclient && \
    tar -xzf /tmp/oracle-instantclient.tar.gz \
    -C /opt/oracle/instantclient \
    --strip-components=1 && \
    rm /tmp/oracle-instantclient.tar.gz

# Configure Oracle Thick Mode
ENV LD_LIBRARY_PATH=/opt/oracle/instantclient

# Install Node.js dependencies
COPY package*.json ./
RUN npm install

# Copy application code
COPY . .

EXPOSE 5002

CMD ["node", "index.js"]
