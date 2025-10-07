import React, { useEffect, useState } from "react";

interface TokenConfig {
  tokenName: string;
  tokenSymbol: string;
  tokenDescription: string;
  tokenContract: string;
  telegram: string;
  twitter: string;
  buyLink: string;
}

const TokenLanding: React.FC = () => {
  const [config, setConfig] = useState<TokenConfig | null>(null);

  useEffect(() => {
    fetch("/tokenConfig.json")
      .then((res) => res.json())
      .then(setConfig)
      .catch((err) => console.error("Failed to load config:", err));
  }, []);

  if (!config) return <div className="text-center mt-20 text-white">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white px-6 py-12">
      <h1 className="text-5xl font-bold mb-3">{config.tokenName}</h1>
      <p className="text-lg text-gray-300 mb-4">${config.tokenSymbol}</p>
      <p className="text-center max-w-2xl text-gray-400 mb-8">{config.tokenDescription}</p>

      <div className="bg-gray-800/60 px-6 py-3 rounded-2xl mb-8">
        <p className="text-sm text-gray-300 mb-1">Contract Address:</p>
        <p className="font-mono text-xs text-green-400 break-all">{config.tokenContract}</p>
      </div>

      <a
        href={config.buyLink}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-600 hover:bg-green-700 transition px-8 py-3 rounded-full font-semibold text-white mb-8"
      >
        Buy Now
      </a>

      <div className="flex gap-4">
        <a href={config.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">Twitter</a>
        <a href={config.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">Telegram</a>
      </div>
    </div>
  );
};

export default TokenLanding;
