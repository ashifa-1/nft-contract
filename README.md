# NFT Collection Smart Contract

This repository contains an ERC-721–compatible NFT smart contract implemented in Solidity, along with a comprehensive automated test suite and a Dockerized testing environment.

## Features

- ERC-721–compatible ownership and transfer mechanics
- Unique token IDs with strict ownership guarantees
- Admin-only minting with maximum supply enforcement
- Approval and operator approval support
- Metadata support via tokenURI
- Clear revert behavior for invalid operations
- Automated test suite covering core and edge cases
- Fully Dockerized setup for reproducible testing

## Project Structure

contracts/
NftCollection.sol
test/
NftCollection.test.js
Dockerfile
hardhat.config.js
package.json


## Running Tests with Docker

Build the Docker image:

```bash
docker build -t nft-contract .
```

Run the test suite:

```bash
docker run nft-contract
```

The Docker setup ensures the project can be evaluated in a clean, reproducible environment without any manual setup.

The container installs all dependencies, compiles the contract, and runs the full test suite automatically.

## Tooling

Solidity ^0.8.20

Hardhat (JavaScript)

Mocha / Chai for testing

Docker for containerization

## Notes

No frontend or deployment scripts are included, as this project focuses on smart contract correctness, testing, and reproducibility.

All tests pass consistently in a clean Docker environment.

