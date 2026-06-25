/* Alla verktyg */
export const toolSections = [
    {
        title: 'Password & Account Security',
        tools: [
            {
                name: 'KeePassXC',
                description:
                    'A free and open-source password manager that securely stores all your passwords in an encrypted, password protected local file fully under your control.',
                url: 'https://keepassxc.org',
                platforms: ['Windows', 'macOS', 'Linux']
            },
            {
                name: 'Aegis Authenticator',
                description:
                    'A free and open-source two-factor authentication app that safely stores your OTP tokens offline on your device.',
                url: 'https://getaegis.app',
                platforms: ['Android']
            }
        ]
    },
    {
        title: 'Productivity & Writing',
        tools: [
            {
                name: 'LibreOffice',
                description:
                    'A free and open-source office suite for documents, spreadsheets, and presentations, offering a strong alternative to Microsoft Office.',
                url: 'https://libreoffice.org',
                platforms: ['Windows', 'macOS', 'Linux']
            },
            {
                name: 'Obsidian',
                description:
                    'A powerful, Markdown-based note-taking app for organizing thoughts, ideas, and knowledge locally on your device.',
                url: 'https://obsidian.md/',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Zotero',
                description:
                    'A free and open-source tool to collect, organize, annotate, cite, and share research.',
                url: 'https://www.zotero.org/',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Foliate',
                description:
                    'A free and open-source eBook reader for Linux with support for EPUB, MOBI, AZW, FB2, and comic formats, with a clean, distraction-free reading interface.',
                url: 'https://johnfactotum.github.io/foliate/',
                platforms: ['Linux']
            }
        ]
    },
    {
        title: 'Email & Communication',
        tools: [
            {
                name: 'Thunderbird',
                description:
                    'A free and open-source desktop email client that lets you manage multiple email accounts in one place with advanced customization.',
                url: 'https://thunderbird.net',
                platforms: ['Windows', 'macOS', 'Linux']
            },
            {
                name: 'SimpleLogin',
                description:
                    'A privacy service that lets you create email aliases to protect your real address from spam, tracking, and data breaches.',
                url: 'https://simplelogin.io/',
                platforms: ['Web', 'iOS', 'Android']
            },
            {
                name: 'Proton Mail',
                description:
                    'A privacy-focused email provider with end-to-end encryption and strong security to keep your messages protected.',
                url: 'https://proton.me/mail',
                platforms: ['Web', 'iOS', 'Android']
            },
            {
                name: 'Signal',
                description:
                    'A fully end-to-end encrypted messaging app for private chats, voice calls, and video calls, with a strong focus on privacy and security.',
                url: 'https://signal.org',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Session',
                description:
                    'A privacy-focused messaging app inspired by Signal that routes messages over a decentralized network and removes phone-number identifiers.',
                url: 'https://getsession.org',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            }
        ]
    },
    {
        title: 'Web Browsers & Online Privacy',
        tools: [
            {
                name: 'LibreWolf',
                description:
                    'A privacy-enhanced Firefox fork designed to reduce telemetry, tracking, and data collection while browsing the web.',
                url: 'https://librewolf.net',
                platforms: ['Windows', 'macOS', 'Linux']
            },
            {
                name: 'Brave',
                description:
                    'A fast Chromium-based browser that blocks ads and trackers by default, helping make browsing faster, cleaner, and safer.',
                url: 'https://brave.com',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Ladybird',
                description:
                    'An experimental, independent web browser project built with a strong focus on security, performance, and engine transparency.',
                url: 'https://ladybird.dev',
                platforms: ['Linux', 'macOS']
            },
            {
                name: 'Tor Browser',
                description:
                    'A browser that routes your traffic through the Tor network to help you browse anonymously and protect your identity online.',
                url: 'https://www.torproject.org',
                platforms: ['Windows', 'macOS', 'Linux', 'Android', 'IOS']
            },
            {
                name: 'uBlock Origin',
                description:
                    'A lightweight and efficient content blocker that removes ads, trackers, and malicious scripts across websites.',
                url: 'https://ublockorigin.com',
                platforms: ['Firefox', 'Chrome']
            },
            {
                name: 'Zen',
                description:
                    'A privacy-focused, Firefox-based browser with a minimalist interface, workspaces, and split-view tabs designed to reduce distraction.',
                url: 'https://zen-browser.app/',
                platforms: ['macOS', 'Windows', 'Linux']
            }
        ]
    },
    {
        title: 'Search Engines',
        tools: [
            {
                name: 'DuckDuckGo',
                description:
                    "A privacy-focused search engine that doesn't track your searches or build a personal advertising profile.",
                url: 'https://duckduckgo.com',
                platforms: ['Web', 'iOS', 'Android']
            },
            {
                name: 'Brave Search',
                description:
                    'A privacy-respecting search engine with its own independent index, available with or without the Brave browser.',
                url: 'https://search.brave.com',
                platforms: ['Web']
            },
            {
                name: 'Startpage',
                description:
                    'A privacy-centric search engine that delivers Google search results without tracking or profiling users.',
                url: 'https://www.startpage.com/',
                platforms: ['Web']
            }
        ]
    },
    {
        title: 'VPN',
        tools: [
            {
                name: 'Proton VPN',
                description:
                    'A secure, privacy-focused VPN service with strong encryption and a transparent security-first approach.',
                url: 'https://protonvpn.com/',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Mullvad',
                description:
                    'A highly privacy-focused VPN that avoids user tracking and allows anonymous account creation without emails or personal details.',
                url: 'https://mullvad.net/',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            }
        ]
    },
    {
        title: 'File Sharing',
        tools: [
            {
                name: 'LocalSend',
                description:
                    'A simple and secure way to share files between devices on the same network without using the cloud.',
                url: 'https://localsend.org',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            }
        ]
    },
    {
        title: 'Media',
        tools: [
            {
                name: 'Photopea',
                description:
                    'A completely free, browser-based image editor that works similarly to Photoshop and supports PSD and other common file formats.',
                url: 'https://www.photopea.com/',
                platforms: ['Web']
            },
            {
                name: 'VLC Media Player',
                description:
                    'A great open source media player that can play almost any format.',
                url: 'https://www.videolan.org/',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Manim',
                description:
                    'A Python library for creating precise, programmatic mathematical animations, originally developed by 3Blue1Brown.',
                url: 'https://www.manim.community/',
                platforms: ['Windows', 'macOS', 'Linux']
            }
        ]
    },
    {
        title: 'Third-Party Apps',
        tools: [
            {
                name: 'F-Droid',
                description:
                    'An alternative Android app store focused on free, open-source, and privacy-respecting applications.',
                url: 'https://f-droid.org/',
                platforms: ['Android']
            },
            {
                name: 'Aurora Store',
                description: 'An open source Play Store frontend.',
                url: 'https://auroraoss.com/',
                platforms: ['Android']
            }
        ]
    }
]
