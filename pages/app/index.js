import React from "react";
import Base from "@layouts/Baseof";
import Image from "next/image";
import Link from "@components/NextLink";
import {
  FaShieldAlt,
  FaBookReader,
  FaBitcoin,
  FaUsers,
  FaTools,
  FaChevronDown,
  FaWifi,
  FaMobile,
  FaThLarge,
  FaFire,
  FaNewspaper,
} from "react-icons/fa";
import config from "@config/config.json";

const SectionTitle = ({ children, subtitle }) => (
  <div className="mb-12 text-center">
    <h2 className="mb-4 text-4xl font-bold">{children}</h2>
    {subtitle && (
      <p className="mx-auto max-w-2xl text-lg text-gray-400">{subtitle}</p>
    )}
  </div>
);

const AppStoreBadges = () => (
  <div className="mt-8 flex flex-wrap justify-center gap-6">
    <Link
      href="https://apps.apple.com/de/app/crypto-wiki/id6742765176"
      target="_blank"
    >
      <Image
        src="/app-store-badge-ios.png"
        alt="Download on the App Store"
        width={180}
        height={60}
        unoptimized
      />
    </Link>
    <Link
      href="https://play.google.com/store/apps/details?id=com.shadev.thecryptowiki"
      target="_blank"
    >
      <Image
        src="/google-play-badge.png"
        alt="Get it on Google Play"
        width={185}
        height={60}
        unoptimized
      />
    </Link>
  </div>
);

const FEATURES = [
  {
    icon: <FaBookReader className="text-4xl text-primary" />,
    title: "Educational Content",
    description: "Plain-language guides and tutorials for all skill levels.",
    highlight: "100+ Articles",
  },
  {
    icon: <FaShieldAlt className="text-4xl text-primary" />,
    title: "Smart Security",
    description:
      "Exchange reviews covering fees, regulation and security history.",
    highlight: "35+ Exchanges",
  },
  {
    icon: <FaBitcoin className="text-4xl text-primary" />,
    title: "Real-Time Data",
    description:
      "Stay informed with live market data and in-depth analysis updates.",
    highlight: "24/7 Updates",
  },
];

const KEY_FEATURES = [
  {
    icon: <FaBookReader className="text-5xl text-primary" />,
    title: "Articles",
  },
  {
    icon: <FaBitcoin className="text-5xl text-primary" />,
    title: "Exchanges",
  },
  {
    icon: <FaUsers className="text-5xl text-primary" />,
    title: "Crypto OG's",
  },
  {
    icon: <FaTools className="text-5xl text-primary" />,
    title: "Trading Tools",
  },
];

const PORTFOLIO_FEATURES = [
  {
    icon: <FaBitcoin className="text-3xl text-primary" />,
    title: "500+ Cryptocurrencies",
    description: "Track any cryptocurrency from Bitcoin to the newest altcoins",
  },
  {
    icon: <FaShieldAlt className="text-3xl text-primary" />,
    title: "Real-Time Monitoring",
    description: "Live portfolio value updates and performance tracking",
  },
  {
    icon: <FaUsers className="text-3xl text-primary" />,
    title: "Secure Data Storage",
    description: "Your data stays on your device - no cloud storage required",
  },
];

const WIDGETS_FEATURES = [
  {
    icon: <FaThLarge className="text-3xl text-primary" />,
    title: "Portfolio at a Glance",
    description:
      "See your total value and 24h profit/loss right on your home screen",
  },
  {
    icon: <FaFire className="text-3xl text-primary" />,
    title: "Live Market Widgets",
    description:
      "Fear & Greed index and a color-coded market heatmap, always up to date",
  },
  {
    icon: <FaNewspaper className="text-3xl text-primary" />,
    title: "Latest Content",
    description:
      "Newest article, exchange review and crypto OG, just one tap away",
  },
];

const OFFLINE_FEATURES = [
  {
    icon: <FaBookReader className="text-3xl text-primary" />,
    title: "Download Articles",
    description: "Save content for offline reading anywhere",
  },
  {
    icon: <FaWifi className="text-3xl text-primary" />,
    title: "Offline Access",
    description: "Access your saved content without connection",
  },
  {
    icon: <FaMobile className="text-3xl text-primary" />,
    title: "Perfect for Travel",
    description: "Learn during commutes or when traveling",
  },
];

const ADVANCED_TOOLS = [
  {
    name: "Fear & Greed Index",
    description: "Follow market sentiment in real time",
    icon: "📊",
  },
  {
    name: "Bitcoin Rainbow Chart",
    description: "Visualize BTC's price trends at a glance",
    icon: "🌈",
  },
  {
    name: "Market Heatmap",
    description: "Spot booming sectors and tokens with live data",
    icon: "🔥",
  },
  {
    name: "Staking Calculator",
    description: "Estimate rewards and optimize your passive income",
    icon: "💰",
  },
  {
    name: "Random Coin Generator",
    description: "Feeling lucky? Discover new investment ideas instantly!",
    icon: "🎲",
  },
  {
    name: "More Coming Soon",
    description: "We're working hard to grow our collection of trading tools",
    icon: "🚀",
  },
];

const App = () => {
  return (
    <Base
      layoutAds="none"
      title="Crypto Wiki App | Your All-In-One Crypto Hub for iOS & Android"
      meta_title="Crypto Wiki App | Crypto Guides, News & Insights on iOS & Android"
      description="Download the Crypto Wiki App for iOS and Android. Stay updated with real-time crypto news, expert analysis, and comprehensive guides - your go-to crypto resource on the go."
      image="/images/app.jpg"
      canonical={`${config.site.base_url}/app`}
    >
      <div className="container my-7">
        <div className="relative rounded-2xl p-8 text-center">
          <h1 className="to-secondary mb-4 bg-primary bg-clip-text text-4xl font-extrabold text-transparent md:text-5xl">
            CRYPTO WIKI APP
          </h1>
          <p className="mx-auto max-w-2xl text-lg md:text-xl">
            Guides, exchange reviews, a portfolio tracker and widgets in one app
          </p>
        </div>

        <div className="relative mb-8 overflow-hidden rounded-2xl">
          <Image
            src="/images/app.jpg"
            alt="Crypto Wiki App Interface"
            layout="responsive"
            width={815}
            height={351}
          />
        </div>

        <div className="mb-16 rounded-2xl bg-gradient-to-b from-black/20 to-transparent p-6 text-center md:p-12">
          <h2 className="mb-6 text-2xl font-bold md:text-3xl">
            What the App Does
          </h2>
          <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed">
            Learn how crypto works, look up an exchange before you sign up,
            track your portfolio and check the market from your home screen.
          </p>

          <div className="flex items-center justify-center gap-4 text-gray-400">
            <span>Free to download</span>
            <span aria-hidden="true">|</span>
            <span>iOS and Android</span>
          </div>
        </div>

        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="flex h-full flex-col items-center gap-4 rounded-2xl border border-white/10 bg-[#1a1a1a] p-8 transition-all duration-300"
            >
              <div className="flex h-[80px] w-[80px] items-center justify-center rounded-2xl bg-[#242424] text-primary shadow-lg">
                {feature.icon}
              </div>
              <div className="flex flex-1 flex-col text-center">
                <h3 className="mb-2 text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mb-4 flex-1 text-gray-400">
                  {feature.description}
                </p>
                <span className="inline-block rounded-lg bg-[#242424] px-4 py-2 text-sm text-primary">
                  {feature.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="my-20 rounded-2xl bg-gradient-to-b from-black/20 to-transparent p-12">
          <SectionTitle subtitle="What you will find in the app">
            Key Features
          </SectionTitle>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {KEY_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-lg transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-2xl"
              >
                <div className="mb-4 flex h-20 items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-primary">
                  {feature.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        <div className="my-20 rounded-2xl bg-gradient-to-b from-black/20 to-transparent p-12">
          <SectionTitle subtitle="Track Your Crypto Portfolio">
            Portfolio Management
          </SectionTitle>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PORTFOLIO_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="flex h-full flex-col items-center gap-4 rounded-2xl border border-white/10 bg-[#1a1a1a] p-8 transition-all duration-300 hover:bg-white/5"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#242424] text-primary shadow-lg">
                  {feature.icon}
                </div>
                <div className="flex flex-1 flex-col text-center">
                  <h3 className="mb-2 text-xl font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="my-20 rounded-2xl bg-gradient-to-b from-black/20 to-transparent p-12">
          <SectionTitle subtitle="Your crypto, right on your home screen">
            Home Screen Widgets
          </SectionTitle>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {WIDGETS_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="flex h-full flex-col items-center gap-4 rounded-2xl border border-white/10 bg-[#1a1a1a] p-8 transition-all duration-300 hover:bg-white/5"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#242424] text-primary shadow-lg">
                  {feature.icon}
                </div>
                <div className="flex flex-1 flex-col text-center">
                  <h3 className="mb-2 text-xl font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="my-20 rounded-2xl bg-gradient-to-b from-black/20 to-transparent p-12">
          <SectionTitle subtitle="Read Offline, Learn Anywhere">
            Offline Capabilities
          </SectionTitle>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {OFFLINE_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="flex h-full flex-col items-center gap-4 rounded-2xl border border-white/10 bg-[#1a1a1a] p-8 transition-all duration-300 hover:bg-white/5"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#242424] text-primary shadow-lg">
                  {feature.icon}
                </div>
                <div className="flex flex-1 flex-col text-center">
                  <h3 className="mb-2 text-xl font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="my-20 rounded-2xl bg-gradient-to-b from-black/20 to-transparent p-12">
          <SectionTitle subtitle="Smarter Tools, Smarter Wins">
            Advanced Trading Tools
          </SectionTitle>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ADVANCED_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 transition-all duration-300 hover:bg-white/5"
              >
                <div className="mb-4 flex items-center gap-4">
                  <span className="text-3xl">{tool.icon}</span>
                  <h3 className="text-lg font-bold text-white">{tool.name}</h3>
                </div>
                <p className="text-gray-400">{tool.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative rounded-2xl bg-gradient-to-b from-black/20 to-transparent p-12 text-center">
          <h2 className="mb-4 text-3xl font-bold">
            Ready to Start Your Crypto Journey?
          </h2>
          <p className="mb-8 text-lg">Free to download on iOS and Android.</p>
          <FaChevronDown className="mx-auto mb-8 animate-bounce text-2xl text-primary" />

          <AppStoreBadges />
        </div>
      </div>
    </Base>
  );
};

export default App;
