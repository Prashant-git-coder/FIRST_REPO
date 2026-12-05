FROM node:24

WORKDIR /app

RUN apt-get update && apt-get install -y \
    libaio1 \
    libnsl2 \
    && rm -rf /var/lib/apt/lists/*

# Copy Oracle Instant Client
COPY oracle-instantclient/lib /opt/oracle/instantclient

# Configure Oracle Thick Mode library path
ENV LD_LIBRARY_PATH=/opt/oracle/instantclient

# Install Node.js dependencies
COPY package*.json ./
RUN npm install

# Copy application code
COPY . .

EXPOSE 5002

CMD ["node", "index.js"]