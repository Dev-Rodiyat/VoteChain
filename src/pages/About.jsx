import FAQItem from "../components/FAQItem";

// src/pages/About.jsx
const About = () => {
  return (
    <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 px-4 py-16">
      <div className="max-w-4xl mx-auto space-y-12">

        {/* Heading */}
        <section className="text-center">
          <h1 className="text-4xl font-bold mb-4">About VoteChain</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Empowering users to participate in decentralized decisions and earn for their voice.
          </p>
        </section>

        {/* What It Is */}
        <section>
          <h2 className="text-2xl font-semibold mb-2">What is VoteChain?</h2>
          <p>
            VoteChain is a Web3 voting platform that allows users to connect their wallet, cast votes on polls or proposals, and get rewarded for participating. It simulates a decentralized governance experience using blockchain technology — making civic engagement easy, transparent, and rewarding.
          </p>
        </section>

        {/* Why It Exists */}
        <section>
          <h2 className="text-2xl font-semibold mb-2">Why was it built?</h2>
          <p>
            Many decentralized communities struggle with engagement. People want their voices heard, but there's little incentive to participate. VoteChain solves this by offering simple, one-click voting with token or badge rewards — turning governance into a gamified experience.
          </p>
        </section>

        {/* How It Works */}
        <section>
          <h2 className="text-2xl font-semibold mb-2">How does it work?</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Users connect their Web3 wallet (like MetaMask)</li>
            <li>They vote on a poll or proposal</li>
            <li>They instantly receive a reward (testnet token or NFT badge)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <FAQItem
              question="Do I need crypto to use VoteChain?"
              answer="No. You can connect your wallet and interact on testnets without real funds. It's free and safe to explore."
            />
            <FAQItem
              question="What kind of rewards can I earn?"
              answer="You may receive test tokens, badges, or other incentives based on the voting system. Real assets can be integrated in the future."
            />
            <FAQItem
              question="Which blockchain is used?"
              answer="VoteChain is currently built on the Polygon Mumbai testnet. It's easy to connect with MetaMask and ideal for testing."
            />
            <FAQItem
              question="Can I create my own polls?"
              answer="In this current version, only admin-defined polls are available. Future updates may include user-created polls."
            />
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;
