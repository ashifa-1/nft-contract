const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NftCollection", function () {

  async function deployFixture() {
    const [admin, alice, bob, operator] = await ethers.getSigners();

    const NftCollection = await ethers.getContractFactory("NftCollection");
    const nft = await NftCollection.deploy(
      "MyNFT",
      "MNFT",
      2 // maxSupply
    );

    return { nft, admin, alice, bob, operator };
  }

  it("sets correct name, symbol, and max supply", async function () {
    const { nft } = await deployFixture();

    expect(await nft.name()).to.equal("MyNFT");
    expect(await nft.symbol()).to.equal("MNFT");
    expect(await nft.maxSupply()).to.equal(2);
    expect(await nft.totalSupply()).to.equal(0);
  });

  it("only admin can mint", async function () {
    const { nft, alice } = await deployFixture();

    await expect(
      nft.connect(alice).safeMint(alice.address, 1)
    ).to.be.revertedWith("Not admin");
  });

  it("admin can mint and update ownership and balances", async function () {
    const { nft, alice } = await deployFixture();

    await nft.safeMint(alice.address, 1);

    expect(await nft.ownerOf(1)).to.equal(alice.address);
    expect(await nft.balanceOf(alice.address)).to.equal(1);
    expect(await nft.totalSupply()).to.equal(1);
  });

  it("cannot mint the same token twice", async function () {
    const { nft, alice } = await deployFixture();

    await nft.safeMint(alice.address, 1);

    await expect(
      nft.safeMint(alice.address, 1)
    ).to.be.revertedWith("Token already minted");
  });

  it("cannot mint beyond max supply", async function () {
    const { nft, alice, bob } = await deployFixture();

    await nft.safeMint(alice.address, 1);
    await nft.safeMint(bob.address, 2);

    await expect(
      nft.safeMint(alice.address, 3)
    ).to.be.revertedWith("Max supply reached");
  });

  it("owner can transfer token", async function () {
    const { nft, alice, bob } = await deployFixture();

    await nft.safeMint(alice.address, 1);

    await nft.connect(alice).transferFrom(
      alice.address,
      bob.address,
      1
    );

    expect(await nft.ownerOf(1)).to.equal(bob.address);
    expect(await nft.balanceOf(alice.address)).to.equal(0);
    expect(await nft.balanceOf(bob.address)).to.equal(1);
  });

  it("approved address can transfer token", async function () {
    const { nft, alice, bob } = await deployFixture();

    await nft.safeMint(alice.address, 1);
    await nft.connect(alice).approve(bob.address, 1);

    await nft.connect(bob).transferFrom(
      alice.address,
      bob.address,
      1
    );

    expect(await nft.ownerOf(1)).to.equal(bob.address);
  });

  it("operator can transfer token", async function () {
    const { nft, alice, bob, operator } = await deployFixture();

    await nft.safeMint(alice.address, 1);
    await nft.connect(alice).setApprovalForAll(operator.address, true);

    await nft.connect(operator).transferFrom(
      alice.address,
      bob.address,
      1
    );

    expect(await nft.ownerOf(1)).to.equal(bob.address);
  });

  it("emits Transfer event on mint", async function () {
    const { nft, alice } = await deployFixture();

    await expect(nft.safeMint(alice.address, 1))
      .to.emit(nft, "Transfer")
      .withArgs(ethers.ZeroAddress, alice.address, 1);
  });

  it("returns correct tokenURI", async function () {
    const { nft, alice } = await deployFixture();

    await nft.safeMint(alice.address, 1);

    const uri = await nft.tokenURI(1);
    expect(uri).to.equal("https://example.com/metadata/1");
  });

});
