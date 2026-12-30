/* Alla verktyg */
export const toolSections = [
    {
        title: 'Password & Account Security',
        tools: [
            {
                name: 'KeePassXC',
                description:
                    'A free, open-source password manager. Your passwords are kept in an encrypted file on your own computer.',
                url: 'https://keepassxc.org',
                platforms: ['Windows', 'macOS', 'Linux']
            },
            {
                name: 'Aegis Authenticator',
                description:
                    'A free, open-source app for two-factor login codes. Your codes are stored encrypted on your phone and work offline.',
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
                    'A free, open-source office suite for documents, spreadsheets and presentations. A good alternative to Microsoft Office.',
                url: 'https://libreoffice.org',
                platforms: ['Windows', 'macOS', 'Linux']
            },
            {
                name: 'Obsidian',
                description:
                    'A note-taking app that saves your notes as Markdown files on your own device. You can link notes together as your ideas grow.',
                url: 'https://obsidian.md/',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Zotero',
                description:
                    'A free, open-source tool that helps you save, organize and cite your research sources.',
                url: 'https://www.zotero.org/',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Foliate',
                description:
                    'A clean, free and open-source e-book reader for Linux. Opens EPUB, MOBI, AZW3, FB2 and comic (CBZ) files.',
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
                    'A free, open-source email app that collects all your accounts in one place and is easy to customize.',
                url: 'https://thunderbird.net',
                platforms: ['Windows', 'macOS', 'Linux', 'Android']
            },
            {
                name: 'SimpleLogin',
                description:
                    'Create email aliases so you can sign up for things without giving out your real address.',
                url: 'https://simplelogin.io/',
                platforms: ['Web', 'iOS', 'Android']
            },
            {
                name: 'Proton Mail',
                description:
                    'An email service from Switzerland with end-to-end encryption between Proton users. It has a free plan.',
                url: 'https://proton.me/mail',
                platforms: [
                    'Web',
                    'Windows',
                    'macOS',
                    'Linux',
                    'iOS',
                    'Android'
                ]
            },
            {
                name: 'Signal',
                description:
                    'A messaging app where chats, voice calls and video calls are all end-to-end encrypted.',
                url: 'https://signal.org',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Session',
                description:
                    'A private messenger that needs no phone number. It started as a fork of Signal and sends messages through a decentralized network.',
                url: 'https://getsession.org',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            }
        ]
    },
    {
        title: 'Web Browsers',
        tools: [
            {
                name: 'LibreWolf',
                description:
                    'A version of Firefox set up for privacy, with telemetry removed and stronger tracking protection.',
                url: 'https://librewolf.net',
                platforms: ['Windows', 'macOS', 'Linux']
            },
            {
                name: 'Brave',
                description:
                    'A fast browser built on Chromium that blocks ads and trackers from the start.',
                url: 'https://brave.com',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Ladybird',
                description:
                    'A new browser with its own engine, not based on Chrome or Firefox. It is still in alpha, so expect bugs.',
                url: 'https://ladybird.org',
                platforms: ['Linux', 'macOS']
            },
            {
                name: 'Tor Browser',
                description:
                    'Browse more anonymously by sending your traffic through the Tor network. On iPhone, the Tor Project recommends Onion Browser.',
                url: 'https://www.torproject.org',
                platforms: ['Windows', 'macOS', 'Linux', 'Android']
            },
            {
                name: 'uBlock Origin',
                description:
                    'A lightweight blocker for ads and trackers. It no longer works in Chrome, where you can use uBlock Origin Lite instead.',
                url: 'https://github.com/gorhill/uBlock',
                platforms: ['Firefox']
            }
        ]
    },
    {
        title: 'Search Engines',
        tools: [
            {
                name: 'DuckDuckGo',
                description:
                    "A search engine that doesn't track your searches or build a profile about you.",
                url: 'https://duckduckgo.com',
                platforms: ['Web', 'iOS', 'Android']
            },
            {
                name: 'Brave Search',
                description:
                    "A private search engine with its own index. You don't need the Brave browser to use it.",
                url: 'https://search.brave.com',
                platforms: ['Web']
            },
            {
                name: 'Startpage',
                description:
                    'Get results from Google and Bing without being tracked or profiled.',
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
                    'A VPN from the makers of Proton Mail, with open-source apps and a free plan.',
                url: 'https://protonvpn.com/',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Mullvad',
                description:
                    'A paid VPN that asks for no email or personal details. You just get an account number.',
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
                    'Send files between devices on the same network, without going through the cloud.',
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
                    'An image editor in your browser that works much like Photoshop and opens PSD files. Free with ads.',
                url: 'https://www.photopea.com/',
                platforms: ['Web']
            },
            {
                name: 'VLC Media Player',
                description:
                    'A free, open-source media player that can play almost any format.',
                url: 'https://www.videolan.org/',
                platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
            },
            {
                name: 'Manim',
                description:
                    'A Python library for making math animations with code.',
                url: 'https://www.manim.community/',
                platforms: ['Windows', 'macOS', 'Linux']
            }
        ]
    },
    {
        title: 'Android App Stores',
        tools: [
            {
                name: 'F-Droid',
                description:
                    'An app store for Android with only free and open-source apps.',
                url: 'https://f-droid.org/',
                platforms: ['Android']
            },
            {
                name: 'Aurora Store',
                description:
                    'An unofficial, open-source way to download apps from Google Play without the Play Store app.',
                url: 'https://auroraoss.com/',
                platforms: ['Android']
            }
        ]
    }
]
