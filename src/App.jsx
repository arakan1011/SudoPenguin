import { useState } from 'react'
import { motion } from 'framer-motion'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletButton } from './components/WalletButton.jsx'
import { 
  Shield, 
  Radio, 
  Copy, 
  Check, 
  Lock, 
  Menu, 
  X,
  Copy as CopyIcon,
  Github,
  BookOpen,
  ArrowLeft,
  Wallet
} from 'lucide-react'

function App() {
  const { connected } = useWallet()
  const [currentView, setCurrentView] = useState('home')
  const [copied, setCopied] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedChapter, setSelectedChapter] = useState('introduction')

  const copyToClipboard = () => {
    navigator.clipboard.writeText('npm install @sudo-penguin/solana-sdk')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Chapters - unlock premium chapters if wallet is connected
  const chapters = [
    { id: 'introduction', title: 'Introduction', unlocked: true },
    { id: 'setup', title: 'Setup Environment', unlocked: true },
    { id: 'detecting-mints', title: 'Detecting Mints (Mempool)', unlocked: true },
    { id: 'auto-buy', title: 'Auto-Buy Snippet', unlocked: connected },
    { id: 'take-profit', title: 'Take Profit Logic', unlocked: connected },
  ]

  // Home View Component
  const HomeView = () => (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-matrix-green/10 border border-matrix-green/30 rounded-full mb-6">
                <span className="w-2 h-2 bg-matrix-green rounded-full animate-pulse"></span>
                <span className="text-matrix-green text-sm font-mono font-semibold">v1.0.4 Stable Release</span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Automate your Solana Trading.
                <span className="block text-matrix-green">No GUI required.</span>
              </h1>

              {/* Sub-headline */}
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                The lightweight TypeScript SDK for detecting liquidity pools, sniping launches, and automating exits on Raydium/Pump.fun.
              </p>

              {/* Install Bar */}
              <div className="terminal-box mb-8 group hover:border-matrix-green/50 transition-colors">
                <span className="terminal-prompt">$</span>
                <code className="flex-1 text-gray-300 font-mono">npm install @sudo-penguin/solana-sdk</code>
                <button
                  onClick={copyToClipboard}
                  className="text-gray-500 hover:text-matrix-green transition-colors p-2 hover:bg-gray-800 rounded"
                  title="Copy to clipboard"
                >
                  {copied ? <Check size={18} className="text-matrix-green" /> : <CopyIcon size={18} />}
                </button>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => setCurrentView('docs')}
                className="inline-flex items-center gap-2 bg-neon-blue text-white px-8 py-4 rounded-md font-semibold hover:bg-blue-600 transition-colors glow-blue"
              >
                <BookOpen size={20} />
                Read the Docs
              </button>
            </motion.div>

            {/* Right Column - Code Window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="code-window">
                {/* Mac OS Style Controls */}
                <div className="code-header">
                  <div className="flex gap-2">
                    <div className="code-dot bg-red-500"></div>
                    <div className="code-dot bg-yellow-500"></div>
                    <div className="code-dot bg-green-500"></div>
                  </div>
                  <span className="ml-4 text-gray-500 text-sm font-mono">sniper.ts</span>
                </div>
                <div className="code-content">
                  <pre className="text-gray-300">
                    <code>
                      <span className="syntax-keyword">import</span>{' '}
                      <span className="syntax-string">{'{ SudoPenguin }'}</span>{' '}
                      <span className="syntax-keyword">from</span>{' '}
                      <span className="syntax-string">'@sudo/sdk'</span>;<br /><br />
                      <span className="syntax-keyword">const</span>{' '}
                      <span className="syntax-variable">bot</span>{' '}
                      <span className="syntax-keyword">=</span>{' '}
                      <span className="syntax-keyword">new</span>{' '}
                      <span className="syntax-function">SudoPenguin</span>({'{ '}
                      <span className="syntax-variable">mode</span>{': '}
                      <span className="syntax-string">'AGGRESSIVE'</span>{' }'});
                      <br /><br />
                      <span className="syntax-comment">// Listen for new Pump.fun mints</span>
                      <br />
                      <span className="syntax-variable">bot</span>.<span className="syntax-function">on</span>(<span className="syntax-string">'new_token'</span>,{' '}
                      <span className="syntax-keyword">async</span>{' '}
                      <span className="syntax-keyword">(</span>
                      <span className="syntax-variable">token</span>
                      <span className="syntax-keyword">)</span>{' '}
                      <span className="syntax-keyword">=&gt;</span>{' {'}
                      <br />
                      {'  '}
                      <span className="syntax-keyword">if</span>{' '}
                      <span className="syntax-keyword">(</span>
                      <span className="syntax-variable">token</span>.<span className="syntax-variable">riskScore</span>{' '}
                      <span className="syntax-keyword">&lt;</span>{' '}
                      <span className="syntax-number">10</span>
                      <span className="syntax-keyword">)</span>{' {'}
                      <br />
                      {'    '}
                      <span className="syntax-function">console</span>.<span className="syntax-function">log</span>(<span className="syntax-string">{'`🐧 Snipe detected: '}</span>
                      <span className="syntax-keyword">{'${'}</span>
                      <span className="syntax-variable">token</span>.<span className="syntax-variable">symbol</span>
                      <span className="syntax-keyword">{'\u007D'}</span>
                      <span className="syntax-string">{'`'}</span>);
                      <br />
                      {'    '}
                      <span className="syntax-keyword">await</span>{' '}
                      <span className="syntax-variable">bot</span>.<span className="syntax-function">buy</span>({'{ '}
                      <span className="syntax-variable">amount</span>{': '}
                      <span className="syntax-number">0.5</span>{', '}
                      <span className="syntax-variable">slip</span>{': '}
                      <span className="syntax-number">10</span>{' }'});
                      <br />
                      {'  '}
                      <span className="syntax-keyword">}</span>
                      <br />
                      <span className="syntax-keyword">}</span>);
                    </code>
                  </pre>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 lg:px-8 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-8 hover:border-matrix-green/50 transition-colors"
            >
              <div className="w-12 h-12 bg-matrix-green/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="text-matrix-green" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Anti-Rug Detection</h3>
              <p className="text-gray-400 leading-relaxed">
                Analyze top holder distribution in milliseconds.
              </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-8 hover:border-neon-blue/50 transition-colors"
            >
              <div className="w-12 h-12 bg-neon-blue/10 rounded-lg flex items-center justify-center mb-4">
                <Radio className="text-neon-blue" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Mempool Listening</h3>
              <p className="text-gray-400 leading-relaxed">
                React to blocks before they are finalized.
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-8 hover:border-matrix-green/50 transition-colors"
            >
              <div className="w-12 h-12 bg-matrix-green/10 rounded-lg flex items-center justify-center mb-4">
                <Copy className="text-matrix-green" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Copy-Trade Logic</h3>
              <p className="text-gray-400 leading-relaxed">
                Mirror wallets with 0 latency.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Docs Preview Section */}
      <section id="docs" className="py-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">Documentation</h2>
            <p className="text-gray-400 mb-8 text-lg">
              Learn how to build powerful trading bots with Sudo Penguin SDK.
            </p>

            {/* Banner */}
            <div className="bg-gradient-to-r from-matrix-green/10 to-neon-blue/10 border border-matrix-green/30 rounded-lg p-6 mb-8">
              <p className="text-matrix-green font-semibold flex items-center gap-2">
                <Lock size={18} />
                Hold $SUDO to decrypt advanced documentation.
              </p>
            </div>

            {/* Tutorials List */}
            <div className="space-y-4">
              {/* Tutorial 1 - Unlocked */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6 hover:border-matrix-green/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-matrix-green/10 rounded-lg flex items-center justify-center">
                      <Check className="text-matrix-green" size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">Setting up RPC</h3>
                      <p className="text-gray-400 text-sm">Configure your Solana RPC endpoint for optimal performance</p>
                    </div>
                  </div>
                  <span className="text-matrix-green text-sm font-mono">Unlocked</span>
                </div>
              </motion.div>

              {/* Tutorial 2 - Locked */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6 opacity-60"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                      <Lock className="text-gray-600" size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-500 mb-1">Building a Sniper</h3>
                      <p className="text-gray-600 text-sm">Create your first automated token sniper bot</p>
                    </div>
                  </div>
                  <span className="text-gray-600 text-sm font-mono flex items-center gap-2">
                    <Lock size={14} />
                    Locked
                  </span>
                </div>
              </motion.div>

              {/* Tutorial 3 - Locked */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6 opacity-60"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                      <Lock className="text-gray-600" size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-500 mb-1">Exit Strategies</h3>
                      <p className="text-gray-600 text-sm">Implement advanced profit-taking and stop-loss mechanisms</p>
                    </div>
                  </div>
                  <span className="text-gray-600 text-sm font-mono flex items-center gap-2">
                    <Lock size={14} />
                    Locked
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p className="font-mono">© 2025 Sudo Penguin. Built for Solana traders.</p>
        </div>
      </footer>
    </>
  )

  // Docs View Component
  const DocsView = () => {
    const { connected: walletConnected } = useWallet()
    const currentChapter = chapters.find(ch => ch.id === selectedChapter)
    const isUnlocked = currentChapter?.unlocked || false

    const getContext = () => {
      switch (selectedChapter) {
        case 'detecting-mints':
          return 'This script listens to the Solana websocket for new Raydium liquidity pools. When a new pool is detected, it triggers your auto-buy logic instantly.'
        case 'auto-buy':
          return 'Execute a swap instantly using the Jupiter API for best routing. This ensures you get the optimal price when sniping new tokens.'
        case 'take-profit':
          return 'Monitor your token positions and automatically sell when your target profit is reached. Set stop-loss limits to protect your capital.'
        default:
          return ''
      }
    }

    const getFileName = () => {
      switch (selectedChapter) {
        case 'detecting-mints':
          return 'mempool-listener.ts'
        case 'auto-buy':
          return 'sniper.ts'
        case 'take-profit':
          return 'exit-strategy.ts'
        default:
          return 'premium.ts'
      }
    }

    const renderContent = () => {
      if (!currentChapter) return null

      if (isUnlocked) {
        // Unlocked content
        if (selectedChapter === 'introduction') {
          return (
            <div className="space-y-6">
              <h1 className="text-4xl font-bold text-white mb-4">Introduction</h1>
              <p className="text-gray-300 text-lg leading-relaxed">
                The Sudo Penguin SDK is a powerful TypeScript library designed to help Solana traders automate their trading strategies. 
                Whether you're looking to detect new token launches, monitor mempool activity, or implement sophisticated exit strategies, 
                our SDK provides the tools you need.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Built with performance in mind, the SDK leverages Solana's high-speed blockchain to give you an edge in fast-moving markets. 
                Our lightweight architecture ensures minimal overhead while providing maximum functionality.
              </p>
              <div className="mt-8">
                <h2 className="text-2xl font-semibold text-white mb-4">Quick Start</h2>
                <div className="code-window">
                  <div className="code-header">
                    <div className="flex gap-2">
                      <div className="code-dot bg-red-500"></div>
                      <div className="code-dot bg-yellow-500"></div>
                      <div className="code-dot bg-green-500"></div>
                    </div>
                    <span className="ml-4 text-gray-500 text-sm font-mono">terminal</span>
                  </div>
                  <div className="code-content">
                    <code className="text-gray-300 font-mono">npm install @sudo-penguin/sdk</code>
                  </div>
                </div>
              </div>
            </div>
          )
        }

        if (selectedChapter === 'setup') {
          return (
            <div className="space-y-6">
              <h1 className="text-4xl font-bold text-white mb-4">Setup Environment</h1>
              <p className="text-gray-300 text-lg leading-relaxed">
                Before you can start using the Sudo Penguin SDK, you'll need to set up your development environment.
              </p>
              <div className="mt-6">
                <h2 className="text-2xl font-semibold text-white mb-4">Prerequisites</h2>
                <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                  <li>Node.js 18+ installed</li>
                  <li>TypeScript 5.0+</li>
                  <li>A Solana RPC endpoint (public or private)</li>
                  <li>A Solana wallet with SOL for transactions</li>
                </ul>
              </div>
              <div className="mt-8">
                <h2 className="text-2xl font-semibold text-white mb-4">Installation</h2>
                <div className="code-window">
                  <div className="code-header">
                    <div className="flex gap-2">
                      <div className="code-dot bg-red-500"></div>
                      <div className="code-dot bg-yellow-500"></div>
                      <div className="code-dot bg-green-500"></div>
                    </div>
                    <span className="ml-4 text-gray-500 text-sm font-mono">terminal</span>
                  </div>
                  <div className="code-content">
                    <pre className="text-gray-300 font-mono">
                      <code>
                        <span className="syntax-keyword">npm</span> <span className="syntax-function">install</span> <span className="syntax-string">@sudo-penguin/sdk</span>
                        <br /><br />
                        <span className="syntax-comment"># Or with yarn</span>
                        <br />
                        <span className="syntax-keyword">yarn</span> <span className="syntax-function">add</span> <span className="syntax-string">@sudo-penguin/sdk</span>
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )
        }

        // Premium chapters - show full code when unlocked
        if (selectedChapter === 'detecting-mints' || selectedChapter === 'auto-buy' || selectedChapter === 'take-profit') {
          const getUnlockedCode = () => {
            switch (selectedChapter) {
              case 'detecting-mints':
                return (
                  <>
                    <span className="syntax-keyword">import</span>{' '}
                    <span className="syntax-string">{'{ Connection, PublicKey }'}</span>{' '}
                    <span className="syntax-keyword">from</span>{' '}
                    <span className="syntax-string">'@solana/web3.js'</span>;
                    <br /><br />
                    <span className="syntax-keyword">const</span>{' '}
                    <span className="syntax-variable">RAYDIUM_PUBLIC_KEY</span>{' '}
                    <span className="syntax-keyword">=</span>{' '}
                    <span className="syntax-string">"675kPX9M..."</span>;{' '}
                    <span className="syntax-comment">// Raydium V4</span>
                    <br />
                    <span className="syntax-keyword">const</span>{' '}
                    <span className="syntax-variable">connection</span>{' '}
                    <span className="syntax-keyword">=</span>{' '}
                    <span className="syntax-keyword">new</span>{' '}
                    <span className="syntax-function">Connection</span>(
                    <br />
                    {'  '}
                    <span className="syntax-string">"https://api.mainnet-beta.solana.com"</span>,{' '}
                    <span className="syntax-string">"confirmed"</span>
                    <br />);
                    <br /><br />
                    <span className="syntax-function">console</span>.<span className="syntax-function">log</span>(
                    <span className="syntax-string">"🐧 Sudo Penguin: Listening for new pools..."</span>);
                    <br /><br />
                    <span className="syntax-variable">connection</span>.<span className="syntax-function">onLogs</span>(
                    <br />
                    {'  '}
                    <span className="syntax-keyword">new</span>{' '}
                    <span className="syntax-function">PublicKey</span>(<span className="syntax-variable">RAYDIUM_PUBLIC_KEY</span>),
                    <br />
                    {'  '}
                    <span className="syntax-keyword">({' '}</span>
                    <span className="syntax-variable">logs</span>,{' '}
                    <span className="syntax-variable">err</span>,{' '}
                    <span className="syntax-variable">signature</span>{' '}
                    <span className="syntax-keyword">})</span>{' '}
                    <span className="syntax-keyword">=&gt;</span>{' {'}
                    <br />
                    {'    '}
                    <span className="syntax-keyword">if</span>{' '}
                    <span className="syntax-keyword">(</span>
                    <span className="syntax-variable">err</span>
                    <span className="syntax-keyword">)</span>{' '}
                    <span className="syntax-keyword">return</span>;
                    <br />
                    {'    '}
                    <span className="syntax-keyword">if</span>{' '}
                    <span className="syntax-keyword">(</span>
                    <span className="syntax-variable">logs</span>.<span className="syntax-function">some</span>(<span className="syntax-variable">log</span>{' '}
                    <span className="syntax-keyword">=&gt;</span>{' '}
                    <span className="syntax-variable">log</span>.<span className="syntax-function">includes</span>(<span className="syntax-string">"initialize2"</span>))){' '}
                    <span className="syntax-keyword">{'{'}</span>
                    <br />
                    {'      '}
                    <span className="syntax-function">console</span>.<span className="syntax-function">log</span>(<span className="syntax-string">{'`🚨 NEW POOL DETECTED: https://solscan.io/tx/'}</span>
                    <span className="syntax-keyword">{'${'}</span>
                    <span className="syntax-variable">signature</span>
                    <span className="syntax-keyword">{'\u007D'}</span>
                    <span className="syntax-string">{'`'}</span>);
                    <br />
                    {'      '}
                    <span className="syntax-comment">// Trigger Auto-Buy Logic here</span>
                    <br />
                    {'    '}
                    <span className="syntax-keyword">{'\u007D'}</span>
                    <br />
                    {'  '}
                    <span className="syntax-keyword">{'\u007D'}</span>,
                    <br />
                    {'  '}
                    <span className="syntax-string">"finalized"</span>
                    <br />);
                  </>
                )
              case 'auto-buy':
                return (
                  <>
                    <span className="syntax-keyword">import</span>{' '}
                    <span className="syntax-string">{'{ VersionedTransaction }'}</span>{' '}
                    <span className="syntax-keyword">from</span>{' '}
                    <span className="syntax-string">'@solana/web3.js'</span>;
                    <br />
                    <span className="syntax-keyword">import</span>{' '}
                    <span className="syntax-variable">fetch</span>{' '}
                    <span className="syntax-keyword">from</span>{' '}
                    <span className="syntax-string">'cross-fetch'</span>;
                    <br /><br />
                    <span className="syntax-keyword">async function</span>{' '}
                    <span className="syntax-function">sudoSnipe</span>(
                    <span className="syntax-variable">inputMint</span>,{' '}
                    <span className="syntax-variable">outputMint</span>,{' '}
                    <span className="syntax-variable">amount</span>){' '}
                    <span className="syntax-keyword">{'{'}</span>
                    <br />
                    {'  '}
                    <span className="syntax-comment">// 1. Get the Route</span>
                    <br />
                    {'  '}
                    <span className="syntax-keyword">const</span>{' '}
                    <span className="syntax-variable">quoteResponse</span>{' '}
                    <span className="syntax-keyword">=</span>{' '}
                    <span className="syntax-keyword">await</span>{' '}
                    <span className="syntax-function">fetch</span>(
                    <br />
                    {'    '}
                    <span className="syntax-string">{'`https://quote-api.jup.ag/v6/quote?inputMint='}</span>
                    <span className="syntax-keyword">{'${'}</span>
                    <span className="syntax-variable">inputMint</span>
                    <span className="syntax-keyword">{'\u007D'}</span>
                    <span className="syntax-string">{'&outputMint='}</span>
                    <span className="syntax-keyword">{'${'}</span>
                    <span className="syntax-variable">outputMint</span>
                    <span className="syntax-keyword">{'\u007D'}</span>
                    <span className="syntax-string">{'&amount='}</span>
                    <span className="syntax-keyword">{'${'}</span>
                    <span className="syntax-variable">amount</span>
                    <span className="syntax-keyword">{'\u007D'}</span>
                    <span className="syntax-string">{'&slippageBps=50'}</span>
                    <span className="syntax-string">{'`'}</span>
                    <br />
                    {'  '}).<span className="syntax-function">then</span>(<span className="syntax-variable">res</span>{' '}
                    <span className="syntax-keyword">=&gt;</span>{' '}
                    <span className="syntax-variable">res</span>.<span className="syntax-function">json</span>());
                    <br /><br />
                    {'  '}
                    <span className="syntax-comment">// 2. Serialize the Swap</span>
                    <br />
                    {'  '}
                    <span className="syntax-keyword">const</span>{' '}
                    <span className="syntax-keyword">{'{'}</span>
                    <span className="syntax-variable">swapTransaction</span>
                    <span className="syntax-keyword">{' }'}</span>{' '}
                    <span className="syntax-keyword">=</span>{' '}
                    <span className="syntax-keyword">await</span>{' '}
                    <span className="syntax-function">fetch</span>(<span className="syntax-string">'https://quote-api.jup.ag/v6/swap'</span>,{' '}
                    <span className="syntax-keyword">{'{'}</span>
                    <br />
                    {'    '}
                    <span className="syntax-variable">method</span>{': '}
                    <span className="syntax-string">'POST'</span>,
                    <br />
                    {'    '}
                    <span className="syntax-variable">headers</span>{': {'}
                    <br />
                    {'      '}
                    <span className="syntax-string">'Content-Type'</span>{': '}
                    <span className="syntax-string">'application/json'</span>
                    <br />
                    {'    '}
                    <span className="syntax-keyword">{'\u007D'}</span>,
                    <br />
                    {'    '}
                    <span className="syntax-variable">body</span>{': '}
                    <span className="syntax-function">JSON</span>.<span className="syntax-function">stringify</span>(<span className="syntax-keyword">{'{'}</span>
                    <br />
                    {'      '}
                    <span className="syntax-variable">quoteResponse</span>,
                    <br />
                    {'      '}
                    <span className="syntax-variable">userPublicKey</span>{': '}
                    <span className="syntax-variable">wallet</span>.<span className="syntax-variable">publicKey</span>.<span className="syntax-function">toString</span>(),
                    <br />
                    {'      '}
                    <span className="syntax-variable">wrapAndUnwrapSol</span>{': '}
                    <span className="syntax-keyword">true</span>,
                    <br />
                    {'    '}
                    <span className="syntax-keyword">{'\u007D'}</span>)
                    <br />
                    {'  '}).<span className="syntax-function">then</span>(<span className="syntax-variable">res</span>{' '}
                    <span className="syntax-keyword">=&gt;</span>{' '}
                    <span className="syntax-variable">res</span>.<span className="syntax-function">json</span>());
                    <br /><br />
                    {'  '}
                    <span className="syntax-function">console</span>.<span className="syntax-function">log</span>(<span className="syntax-string">"🐧 Snipe Transaction Constructed. Signing..."</span>);
                    <br />
                    {'  '}
                    <span className="syntax-keyword">return</span>{' '}
                    <span className="syntax-variable">swapTransaction</span>;
                    <br />
                    <span className="syntax-keyword">{'\u007D'}</span>
                  </>
                )
              case 'take-profit':
                return (
                  <>
                    <span className="syntax-keyword">import</span>{' '}
                    <span className="syntax-string">{'{ Connection, PublicKey, Keypair }'}</span>{' '}
                    <span className="syntax-keyword">from</span>{' '}
                    <span className="syntax-string">'@solana/web3.js'</span>;
                    <br /><br />
                    <span className="syntax-keyword">async function</span>{' '}
                    <span className="syntax-function">takeProfit</span>(
                    <span className="syntax-variable">tokenMint</span>,{' '}
                    <span className="syntax-variable">targetPrice</span>,{' '}
                    <span className="syntax-variable">wallet</span>){' '}
                    <span className="syntax-keyword">{'{'}</span>
                    <br />
                    {'  '}
                    <span className="syntax-keyword">const</span>{' '}
                    <span className="syntax-variable">connection</span>{' '}
                    <span className="syntax-keyword">=</span>{' '}
                    <span className="syntax-keyword">new</span>{' '}
                    <span className="syntax-function">Connection</span>(<span className="syntax-string">"https://api.mainnet-beta.solana.com"</span>);
                    <br /><br />
                    {'  '}
                    <span className="syntax-comment">// Monitor token price</span>
                    <br />
                    {'  '}
                    <span className="syntax-keyword">const</span>{' '}
                    <span className="syntax-variable">checkPrice</span>{' '}
                    <span className="syntax-keyword">=</span>{' '}
                    <span className="syntax-keyword">async</span>{' '}
                    <span className="syntax-keyword">()</span>{' '}
                    <span className="syntax-keyword">=&gt;</span>{' {'}
                    <br />
                    {'    '}
                    <span className="syntax-keyword">const</span>{' '}
                    <span className="syntax-variable">price</span>{' '}
                    <span className="syntax-keyword">=</span>{' '}
                    <span className="syntax-keyword">await</span>{' '}
                    <span className="syntax-function">getTokenPrice</span>(<span className="syntax-variable">tokenMint</span>);
                    <br />
                    {'    '}
                    <span className="syntax-keyword">if</span>{' '}
                    <span className="syntax-keyword">(</span>
                    <span className="syntax-variable">price</span>{' '}
                    <span className="syntax-keyword">&gt;=</span>{' '}
                    <span className="syntax-variable">targetPrice</span>
                    <span className="syntax-keyword">)</span>{' '}
                    <span className="syntax-keyword">{'{'}</span>
                    <br />
                    {'      '}
                    <span className="syntax-function">console</span>.<span className="syntax-function">log</span>(<span className="syntax-string">{'`💰 Target reached! Selling at $'}</span>
                    <span className="syntax-keyword">{'${'}</span>
                    <span className="syntax-variable">price</span>
                    <span className="syntax-keyword">{'\u007D'}</span>
                    <span className="syntax-string">{'`'}</span>);
                    <br />
                    {'      '}
                    <span className="syntax-keyword">await</span>{' '}
                    <span className="syntax-function">executeSell</span>(<span className="syntax-variable">tokenMint</span>,{' '}
                    <span className="syntax-variable">wallet</span>);
                    <br />
                    {'    '}
                    <span className="syntax-keyword">{'\u007D'}</span>
                    <br />
                    {'  '}
                    <span className="syntax-keyword">{'\u007D'}</span>;
                    <br /><br />
                    {'  '}
                    <span className="syntax-comment">// Check every 5 seconds</span>
                    <br />
                    {'  '}
                    <span className="syntax-function">setInterval</span>(<span className="syntax-variable">checkPrice</span>,{' '}
                    <span className="syntax-number">5000</span>);
                    <br />
                    <span className="syntax-keyword">{'\u007D'}</span>
                  </>
                )
              default:
                return null
            }
          }

          return (
            <div className="space-y-6">
              <h1 className="text-4xl font-bold text-white mb-4">{currentChapter.title}</h1>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                {getContext()}
              </p>
              <div className="code-window">
                <div className="code-header">
                  <div className="flex gap-2">
                    <div className="code-dot bg-red-500"></div>
                    <div className="code-dot bg-yellow-500"></div>
                    <div className="code-dot bg-green-500"></div>
                  </div>
                  <span className="ml-4 text-gray-500 text-sm font-mono">{getFileName()}</span>
                </div>
                <div className="code-content">
                  <pre className="text-gray-300">
                    <code>
                      {getUnlockedCode()}
                    </code>
                  </pre>
                </div>
              </div>
              {selectedChapter === 'detecting-mints' && (
                <div className="border border-matrix-green bg-matrix-green/10 rounded-lg p-6 mt-6">
                  <p className="text-matrix-green font-semibold text-center mb-4">
                    🐧 Now you can SEE the new coins. But can you buy them fast enough? Unlock Chapter 3 to get the Auto-Buy / Sniper Logic.
                  </p>
                  <div className="flex justify-center gap-4">
                    <a
                      href="https://pump.fun"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-matrix-green/20 border border-matrix-green text-matrix-green px-6 py-3 rounded-md font-semibold hover:bg-matrix-green/30 transition-colors font-mono"
                    >
                      Get $SUDO to Unlock
                    </a>
                    <div className="wallet-button-wrapper">
                      <WalletButton />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        }
      } else {
        // Locked content with blur - Chapter-specific code
        const getLockedCode = () => {
          switch (selectedChapter) {
            case 'detecting-mints':
              return (
                <>
                  <span className="syntax-keyword">import</span>{' '}
                  <span className="syntax-string">{'{ Connection, PublicKey }'}</span>{' '}
                  <span className="syntax-keyword">from</span>{' '}
                  <span className="syntax-string">'@solana/web3.js'</span>;
                  <br /><br />
                  <span className="syntax-keyword">const</span>{' '}
                  <span className="syntax-variable">RAYDIUM_PUBLIC_KEY</span>{' '}
                  <span className="syntax-keyword">=</span>{' '}
                  <span className="syntax-string">"675kPX9M..."</span>;{' '}
                  <span className="syntax-comment">// Raydium V4</span>
                  <br />
                  <span className="syntax-keyword">const</span>{' '}
                  <span className="syntax-variable">connection</span>{' '}
                  <span className="syntax-keyword">=</span>{' '}
                  <span className="syntax-keyword">new</span>{' '}
                  <span className="syntax-function">Connection</span>(
                  <br />
                  {'  '}
                  <span className="syntax-string">"https://api.mainnet-beta.solana.com"</span>,{' '}
                  <span className="syntax-string">"confirmed"</span>
                  <br />);
                  <br /><br />
                  <span className="syntax-function">console</span>.<span className="syntax-function">log</span>(
                  <span className="syntax-string">"🐧 Sudo Penguin: Listening for new pools..."</span>);
                  <br /><br />
                  <span className="syntax-variable">connection</span>.<span className="syntax-function">onLogs</span>(
                  <br />
                  {'  '}
                  <span className="syntax-keyword">new</span>{' '}
                  <span className="syntax-function">PublicKey</span>(<span className="syntax-variable">RAYDIUM_PUBLIC_KEY</span>),
                  <br />
                  {'  '}
                  <span className="syntax-keyword">({' '}</span>
                  <span className="syntax-variable">logs</span>,{' '}
                  <span className="syntax-variable">err</span>,{' '}
                  <span className="syntax-variable">signature</span>{' '}
                  <span className="syntax-keyword">})</span>{' '}
                  <span className="syntax-keyword">=&gt;</span>{' {'}
                  <br />
                  {'    '}
                  <span className="syntax-keyword">if</span>{' '}
                  <span className="syntax-keyword">(</span>
                  <span className="syntax-variable">err</span>
                  <span className="syntax-keyword">)</span>{' '}
                  <span className="syntax-keyword">return</span>;
                  <br />
                  {'    '}
                  <span className="syntax-keyword">if</span>{' '}
                  <span className="syntax-keyword">(</span>
                  <span className="syntax-variable">logs</span>.<span className="syntax-function">some</span>(<span className="syntax-variable">log</span>{' '}
                  <span className="syntax-keyword">=&gt;</span>{' '}
                  <span className="syntax-variable">log</span>.<span className="syntax-function">includes</span>(<span className="syntax-string">"initialize2"</span>))){' '}
                  <span className="syntax-keyword">{'{'}</span>
                  <br />
                  {'      '}
                  <span className="syntax-function">console</span>.<span className="syntax-function">log</span>(<span className="syntax-string">{'`🚨 NEW POOL DETECTED: https://solscan.io/tx/'}</span>
                  <span className="syntax-keyword">{'${'}</span>
                  <span className="syntax-variable">signature</span>
                  <span className="syntax-keyword">{'\u007D'}</span>
                  <span className="syntax-string">{'`'}</span>);
                  <br />
                  {'      '}
                  <span className="syntax-comment">// Trigger Auto-Buy Logic here</span>
                  <br />
                  {'    '}
                  <span className="syntax-keyword">{'\u007D'}</span>
                  <br />
                  {'  '}
                  <span className="syntax-keyword">{'\u007D'}</span>,
                  <br />
                  {'  '}
                  <span className="syntax-string">"finalized"</span>
                  <br />);
                </>
              )
            case 'auto-buy':
              return (
                <>
                  <span className="syntax-keyword">import</span>{' '}
                  <span className="syntax-string">{'{ VersionedTransaction }'}</span>{' '}
                  <span className="syntax-keyword">from</span>{' '}
                  <span className="syntax-string">'@solana/web3.js'</span>;
                  <br />
                  <span className="syntax-keyword">import</span>{' '}
                  <span className="syntax-variable">fetch</span>{' '}
                  <span className="syntax-keyword">from</span>{' '}
                  <span className="syntax-string">'cross-fetch'</span>;
                  <br /><br />
                  <span className="syntax-keyword">async function</span>{' '}
                  <span className="syntax-function">sudoSnipe</span>(
                  <span className="syntax-variable">inputMint</span>,{' '}
                  <span className="syntax-variable">outputMint</span>,{' '}
                  <span className="syntax-variable">amount</span>){' '}
                  <span className="syntax-keyword">{'{'}</span>
                  <br />
                  {'  '}
                  <span className="syntax-comment">// 1. Get the Route</span>
                  <br />
                  {'  '}
                  <span className="syntax-keyword">const</span>{' '}
                  <span className="syntax-variable">quoteResponse</span>{' '}
                  <span className="syntax-keyword">=</span>{' '}
                  <span className="syntax-keyword">await</span>{' '}
                  <span className="syntax-function">fetch</span>(
                  <br />
                  {'    '}
                  <span className="syntax-string">{'`https://quote-api.jup.ag/v6/quote?inputMint='}</span>
                  <span className="syntax-keyword">{'${'}</span>
                  <span className="syntax-variable">inputMint</span>
                  <span className="syntax-keyword">{'\u007D'}</span>
                  <span className="syntax-string">{'&outputMint='}</span>
                  <span className="syntax-keyword">{'${'}</span>
                  <span className="syntax-variable">outputMint</span>
                  <span className="syntax-keyword">{'\u007D'}</span>
                  <span className="syntax-string">{'&amount='}</span>
                  <span className="syntax-keyword">{'${'}</span>
                  <span className="syntax-variable">amount</span>
                  <span className="syntax-keyword">{'\u007D'}</span>
                  <span className="syntax-string">{'&slippageBps=50'}</span>
                  <span className="syntax-string">{'`'}</span>
                  <br />
                  {'  '}).<span className="syntax-function">then</span>(<span className="syntax-variable">res</span>{' '}
                  <span className="syntax-keyword">=&gt;</span>{' '}
                  <span className="syntax-variable">res</span>.<span className="syntax-function">json</span>());
                  <br /><br />
                  {'  '}
                  <span className="syntax-comment">// 2. Serialize the Swap</span>
                  <br />
                  {'  '}
                  <span className="syntax-keyword">const</span>{' '}
                  <span className="syntax-keyword">{'{'}</span>
                  <span className="syntax-variable">swapTransaction</span>
                  <span className="syntax-keyword">{' }'}</span>{' '}
                  <span className="syntax-keyword">=</span>{' '}
                  <span className="syntax-keyword">await</span>{' '}
                  <span className="syntax-function">fetch</span>(<span className="syntax-string">'https://quote-api.jup.ag/v6/swap'</span>,{' '}
                  <span className="syntax-keyword">{'{'}</span>
                  <br />
                  {'    '}
                  <span className="syntax-variable">method</span>{': '}
                  <span className="syntax-string">'POST'</span>,
                  <br />
                  {'    '}
                  <span className="syntax-variable">headers</span>{': {'}
                  <br />
                  {'      '}
                  <span className="syntax-string">'Content-Type'</span>{': '}
                  <span className="syntax-string">'application/json'</span>
                  <br />
                  {'    '}
                  <span className="syntax-keyword">{'\u007D'}</span>,
                  <br />
                  {'    '}
                  <span className="syntax-variable">body</span>{': '}
                  <span className="syntax-function">JSON</span>.<span className="syntax-function">stringify</span>(<span className="syntax-keyword">{'{'}</span>
                  <br />
                  {'      '}
                  <span className="syntax-variable">quoteResponse</span>,
                  <br />
                  {'      '}
                  <span className="syntax-variable">userPublicKey</span>{': '}
                  <span className="syntax-variable">wallet</span>.<span className="syntax-variable">publicKey</span>.<span className="syntax-function">toString</span>(),
                  <br />
                  {'      '}
                  <span className="syntax-variable">wrapAndUnwrapSol</span>{': '}
                  <span className="syntax-keyword">true</span>,
                  <br />
                  {'    '}
                  <span className="syntax-keyword">{'\u007D'}</span>)
                  <br />
                  {'  '}).<span className="syntax-function">then</span>(<span className="syntax-variable">res</span>{' '}
                  <span className="syntax-keyword">=&gt;</span>{' '}
                  <span className="syntax-variable">res</span>.<span className="syntax-function">json</span>());
                  <br /><br />
                  {'  '}
                  <span className="syntax-function">console</span>.<span className="syntax-function">log</span>(<span className="syntax-string">"🐧 Snipe Transaction Constructed. Signing..."</span>);
                  <br />
                  {'  '}
                  <span className="syntax-keyword">return</span>{' '}
                  <span className="syntax-variable">swapTransaction</span>;
                  <br />
                  <span className="syntax-keyword">{'\u007D'}</span>
                </>
              )
            case 'take-profit':
              return (
                <>
                  <span className="syntax-keyword">import</span>{' '}
                  <span className="syntax-string">{'{ Connection, PublicKey, Keypair }'}</span>{' '}
                  <span className="syntax-keyword">from</span>{' '}
                  <span className="syntax-string">'@solana/web3.js'</span>;
                  <br /><br />
                  <span className="syntax-keyword">async function</span>{' '}
                  <span className="syntax-function">takeProfit</span>(
                  <span className="syntax-variable">tokenMint</span>,{' '}
                  <span className="syntax-variable">targetPrice</span>,{' '}
                  <span className="syntax-variable">wallet</span>){' '}
                  <span className="syntax-keyword">{'{'}</span>
                  <br />
                  {'  '}
                  <span className="syntax-keyword">const</span>{' '}
                  <span className="syntax-variable">connection</span>{' '}
                  <span className="syntax-keyword">=</span>{' '}
                  <span className="syntax-keyword">new</span>{' '}
                  <span className="syntax-function">Connection</span>(<span className="syntax-string">"https://api.mainnet-beta.solana.com"</span>);
                  <br /><br />
                  {'  '}
                  <span className="syntax-comment">// Monitor token price</span>
                  <br />
                  {'  '}
                  <span className="syntax-keyword">const</span>{' '}
                  <span className="syntax-variable">checkPrice</span>{' '}
                  <span className="syntax-keyword">=</span>{' '}
                  <span className="syntax-keyword">async</span>{' '}
                  <span className="syntax-keyword">()</span>{' '}
                  <span className="syntax-keyword">=&gt;</span>{' {'}
                  <br />
                  {'    '}
                  <span className="syntax-keyword">const</span>{' '}
                  <span className="syntax-variable">price</span>{' '}
                  <span className="syntax-keyword">=</span>{' '}
                  <span className="syntax-keyword">await</span>{' '}
                  <span className="syntax-function">getTokenPrice</span>(<span className="syntax-variable">tokenMint</span>);
                  <br />
                  {'    '}
                  <span className="syntax-keyword">if</span>{' '}
                  <span className="syntax-keyword">(</span>
                  <span className="syntax-variable">price</span>{' '}
                  <span className="syntax-keyword">&gt;=</span>{' '}
                  <span className="syntax-variable">targetPrice</span>
                  <span className="syntax-keyword">)</span>{' '}
                  <span className="syntax-keyword">{'{'}</span>
                  <br />
                  {'      '}
                  <span className="syntax-function">console</span>.<span className="syntax-function">log</span>(<span className="syntax-string">{'`💰 Target reached! Selling at $'}</span>
                  <span className="syntax-keyword">{'${'}</span>
                  <span className="syntax-variable">price</span>
                  <span className="syntax-keyword">{'\u007D'}</span>
                  <span className="syntax-string">{'`'}</span>);
                  <br />
                  {'      '}
                  <span className="syntax-keyword">await</span>{' '}
                  <span className="syntax-function">executeSell</span>(<span className="syntax-variable">tokenMint</span>,{' '}
                  <span className="syntax-variable">wallet</span>);
                  <br />
                  {'    '}
                  <span className="syntax-keyword">{'\u007D'}</span>
                  <br />
                  {'  '}
                  <span className="syntax-keyword">{'\u007D'}</span>;
                  <br /><br />
                  {'  '}
                  <span className="syntax-comment">// Check every 5 seconds</span>
                  <br />
                  {'  '}
                  <span className="syntax-function">setInterval</span>(<span className="syntax-variable">checkPrice</span>,{' '}
                  <span className="syntax-number">5000</span>);
                  <br />
                  <span className="syntax-keyword">{'\u007D'}</span>
                </>
              )
            default:
              return <span className="syntax-comment">{'// Premium content locked'}</span>
          }
        }

        return (
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-white mb-4">{currentChapter.title}</h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {getContext()}
            </p>
            <div className="relative">
              {/* Code Block - blurred if locked */}
              <div className={`code-window ${!isUnlocked ? 'locked-content' : ''}`}>
                <div className="code-header">
                  <div className="flex gap-2">
                    <div className="code-dot bg-red-500"></div>
                    <div className="code-dot bg-yellow-500"></div>
                    <div className="code-dot bg-green-500"></div>
                  </div>
                  <span className="ml-4 text-gray-500 text-sm font-mono">{getFileName()}</span>
                </div>
                <div className="code-content">
                  <pre className="text-gray-300">
                    <code>
                      {getLockedCode()}
                    </code>
                  </pre>
                </div>
              </div>

              {/* Overlay - only show if locked */}
              {!isUnlocked && (
                <div className="absolute inset-0 flex items-center justify-center bg-terminal-bg/80 backdrop-blur-sm rounded-lg">
                  <div className="bg-[#1a1a1a] border-2 border-matrix-green/50 rounded-lg p-8 max-w-md text-center">
                    <Lock className="text-matrix-green mx-auto mb-4" size={48} />
                    <h3 className="text-2xl font-bold text-white mb-2">Premium Content</h3>
                    <p className="text-gray-400 mb-6">
                      Hold 10,000 $SUDO to decrypt this module.
                    </p>
                    <div className="wallet-button-wrapper">
                      <WalletButton />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      }
    }

    return (
      <div className="min-h-screen bg-terminal-bg pt-16">
        {/* Back to Home Button */}
        <div className="fixed top-20 left-6 z-40">
          <button
            onClick={() => setCurrentView('home')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors bg-[#1a1a1a] border border-gray-800 px-4 py-2 rounded-md hover:border-matrix-green/50"
          >
            <ArrowLeft size={18} />
            <span className="font-mono">Back to Home</span>
          </button>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside className="fixed left-0 top-16 bottom-0 w-64 bg-[#0f0f0f] border-r border-gray-800 overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold text-white mb-6 font-mono">Chapters</h2>
              <nav className="space-y-2">
                {chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    onClick={() => setSelectedChapter(chapter.id)}
                    className={`w-full text-left px-4 py-3 rounded-md transition-colors font-mono ${
                      selectedChapter === chapter.id
                        ? 'bg-matrix-green/20 text-matrix-green border border-matrix-green/50'
                        : chapter.unlocked
                        ? 'text-gray-300 hover:bg-[#1a1a1a] hover:text-white'
                        : 'text-gray-500 hover:bg-[#1a1a1a] hover:text-gray-400 opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{chapter.title}</span>
                      {!chapter.unlocked && <Lock size={16} />}
                    </div>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="ml-64 flex-1 p-8">
            <div className="max-w-4xl">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-terminal-bg">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-terminal-bg/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img src="/assets/penguin.png" alt="Sudo Penguin" className="w-8 h-8" />
              <span className="text-xl font-bold font-mono text-white">sudo-penguin</span>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => setCurrentView('docs')}
                className="text-gray-400 hover:text-white transition-colors font-medium"
              >
                Documentation
              </button>
              <a href="#sdk" className="text-gray-400 hover:text-white transition-colors font-medium">
                SDK Reference
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium flex items-center gap-2">
                <Github size={18} />
                GitHub
              </a>
              <div className="wallet-button-wrapper">
                <WalletButton />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-400 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-800">
              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => {
                    setCurrentView('docs')
                    setMobileMenuOpen(false)
                  }}
                  className="text-gray-400 hover:text-white transition-colors text-left"
                >
                  Documentation
                </button>
                <a href="#sdk" className="text-gray-400 hover:text-white transition-colors">SDK Reference</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <Github size={18} />
                  GitHub
                </a>
                <div className="wallet-button-wrapper">
                  <WalletButton />
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Render Current View */}
      {currentView === 'home' ? <HomeView /> : <DocsView />}
    </div>
  )
}

export default App
