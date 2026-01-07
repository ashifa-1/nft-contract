FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy rest of the project
COPY . .

# Compile contracts
RUN npx hardhat compile

# Run tests by default
CMD ["npx", "hardhat", "test"]
