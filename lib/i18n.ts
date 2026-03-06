export type Locale = "fr" | "en" | "zh";

export const locales: Locale[] = ["fr", "en", "zh"];

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  zh: "中文",
};

export const translations = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Services",
      innovation: "Innovation",
      features: "Fonctionnalités",
      contact: "Contact",
      demo: "Démo",
    },
    hero: {
      tagline: "L'avenir du commerce en ligne",
      subtitle:
        "EshopNova révolutionne le e-commerce avec une marketplace innovante, des boutiques SaaS clé en main et des sites sur-mesure — le tout dans un écosystème B2B connecté.",
      cta: "Découvrir la plateforme",
      ctaSecondary: "Demander une démo",
    },
    about: {
      badge: "À propos",
      title: "Réinventer le commerce électronique",
      description:
        "EshopNova est né de la vision de NeureNova : créer un écosystème complet où chaque acteur du e-commerce peut prospérer. Notre plateforme marketplace électronique fusionne technologie de pointe et expérience utilisateur exceptionnelle.",
      vision: "Notre Vision",
      visionText:
        "Rendre le commerce en ligne accessible, puissant et interconnecté pour tous les entrepreneurs du monde.",
      mission: "Notre Mission",
      missionText:
        "Fournir les outils les plus avancés pour créer, gérer et faire croître des boutiques en ligne avec une infrastructure sécurisée et performante.",
      values: "Nos Valeurs",
      valuesText:
        "Innovation constante, sécurité des données, transparence absolue et accompagnement personnalisé de chaque client.",
    },
    services: {
      badge: "Nos Services",
      title: "Trois piliers pour votre succès",
      subtitle:
        "Des solutions complètes adaptées à chaque besoin du commerce électronique.",
      custom: {
        title: "Sites E-Commerce Sur-Mesure",
        description:
          "Design unique, fonctionnalités avancées et architecture personnalisée pour votre marque. Chaque détail est pensé pour maximiser vos conversions.",
        features: [
          "Design UI/UX exclusif",
          "Architecture scalable",
          "Intégrations sur-mesure",
          "Support dédié 24/7",
        ],
      },
      saas: {
        title: "Boutiques SaaS Clé en Main",
        description:
          "Lancez votre boutique en quelques minutes avec nos templates professionnels. Personnalisez, ajoutez vos produits et vendez immédiatement.",
        features: [
          "Templates premium",
          "Configuration intuitive",
          "Hébergement inclus",
          "Mises à jour automatiques",
        ],
      },
      marketplace: {
        title: "Marketplace Centralisée",
        description:
          "Rejoignez notre supermarché en ligne où les clients parcourent tous les vendeurs et commandent depuis plusieurs boutiques simultanément.",
        features: [
          "Visibilité maximale",
          "Panier multi-vendeurs",
          "Logistique intégrée",
          "Commission transparente",
        ],
      },
    },
    innovation: {
      badge: "Innovation B2B",
      title: "Le réseau qui connecte les boutiques",
      subtitle:
        "Notre innovation clé : un système de communication B2B sécurisé permettant aux boutiques de commander entre elles.",
      description:
        "Imaginez un réseau où Boutique A peut commander directement des produits à Boutique B, via une infrastructure sécurisée EshopNova. C'est la révolution du commerce inter-entrepreneurs.",
      stats: {
        security: "Sécurité",
        securityValue: "Chiffrement de bout en bout",
        speed: "Rapidité",
        speedValue: "Transactions en temps réel",
        network: "Réseau",
        networkValue: "Connexions illimitées",
      },
      features: [
        "Communication fluide entre acteurs du commerce",
        "Commandes inter-boutiques automatisées",
        "Infrastructure réseau sécurisée",
        "Tableau de bord B2B dédié",
      ],
    },
    features: {
      badge: "Fonctionnalités",
      title: "Technologie de pointe",
      subtitle:
        "Des fonctionnalités avancées pour une expérience e-commerce incomparable.",
      items: [
        {
          title: "Intelligence Artificielle",
          description:
            "Recommandations personnalisées, analyse prédictive et automatisation intelligente.",
        },
        {
          title: "Performance Optimale",
          description:
            "Infrastructure cloud haute disponibilité avec temps de chargement ultra-rapides.",
        },
        {
          title: "Sécurité Avancée",
          description:
            "Chiffrement de bout en bout, conformité RGPD et protection contre les fraudes.",
        },
        {
          title: "Analytics Temps Réel",
          description:
            "Tableaux de bord interactifs avec métriques clés et insights exploitables.",
        },
        {
          title: "Multi-Devises & Langues",
          description:
            "Support de 50+ devises et traduction automatique dans 30+ langues.",
        },
        {
          title: "API Ouverte",
          description:
            "Intégration avec vos outils existants via notre API RESTful documentée.",
        },
      ],
    },
    cta: {
      title: "Prêt à révolutionner votre commerce ?",
      subtitle:
        "Rejoignez les entreprises qui transforment leur avenir avec EshopNova.",
      primary: "Commencer gratuitement",
      secondary: "Planifier une démo",
    },
    footer: {
      description:
        "La plateforme marketplace de nouvelle génération par NeureNova.",
      product: "Produit",
      company: "Entreprise",
      legal: "Légal",
      rights: "Tous droits réservés.",
      privacy: "Confidentialité",
      terms: "Conditions",
    },
  },

  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      innovation: "Innovation",
      features: "Features",
      contact: "Contact",
      demo: "Demo",
    },
    hero: {
      tagline: "The future of online commerce",
      subtitle:
        "EshopNova revolutionizes e-commerce with an innovative marketplace, turnkey SaaS stores and custom-built sites — all within a connected B2B ecosystem.",
      cta: "Discover the platform",
      ctaSecondary: "Request a demo",
    },
    about: {
      badge: "About",
      title: "Reinventing electronic commerce",
      description:
        "EshopNova was born from NeureNova's vision: to create a complete ecosystem where every e-commerce player can thrive. Our electronic marketplace platform merges cutting-edge technology with exceptional user experience.",
      vision: "Our Vision",
      visionText:
        "Making online commerce accessible, powerful and interconnected for all entrepreneurs worldwide.",
      mission: "Our Mission",
      missionText:
        "Providing the most advanced tools to create, manage and grow online stores with secure and high-performance infrastructure.",
      values: "Our Values",
      valuesText:
        "Constant innovation, data security, absolute transparency and personalized support for every client.",
    },
    services: {
      badge: "Our Services",
      title: "Three pillars for your success",
      subtitle:
        "Complete solutions tailored to every e-commerce need.",
      custom: {
        title: "Custom E-Commerce Sites",
        description:
          "Unique design, advanced features and personalized architecture for your brand. Every detail is crafted to maximize your conversions.",
        features: [
          "Exclusive UI/UX design",
          "Scalable architecture",
          "Custom integrations",
          "24/7 dedicated support",
        ],
      },
      saas: {
        title: "Turnkey SaaS Stores",
        description:
          "Launch your store in minutes with our professional templates. Customize, add your products and start selling immediately.",
        features: [
          "Premium templates",
          "Intuitive setup",
          "Hosting included",
          "Automatic updates",
        ],
      },
      marketplace: {
        title: "Centralized Marketplace",
        description:
          "Join our online supermarket where customers browse all vendors and order from multiple stores simultaneously.",
        features: [
          "Maximum visibility",
          "Multi-vendor cart",
          "Integrated logistics",
          "Transparent commission",
        ],
      },
    },
    innovation: {
      badge: "B2B Innovation",
      title: "The network that connects stores",
      subtitle:
        "Our key innovation: a secure B2B communication system allowing stores to order from each other.",
      description:
        "Imagine a network where Store A can directly order products from Store B, through EshopNova's secure infrastructure. This is the revolution of inter-entrepreneur commerce.",
      stats: {
        security: "Security",
        securityValue: "End-to-end encryption",
        speed: "Speed",
        speedValue: "Real-time transactions",
        network: "Network",
        networkValue: "Unlimited connections",
      },
      features: [
        "Seamless communication between commerce players",
        "Automated inter-store ordering",
        "Secure network infrastructure",
        "Dedicated B2B dashboard",
      ],
    },
    features: {
      badge: "Features",
      title: "Cutting-edge technology",
      subtitle:
        "Advanced features for an unmatched e-commerce experience.",
      items: [
        {
          title: "Artificial Intelligence",
          description:
            "Personalized recommendations, predictive analytics and intelligent automation.",
        },
        {
          title: "Optimal Performance",
          description:
            "High-availability cloud infrastructure with ultra-fast loading times.",
        },
        {
          title: "Advanced Security",
          description:
            "End-to-end encryption, GDPR compliance and fraud protection.",
        },
        {
          title: "Real-Time Analytics",
          description:
            "Interactive dashboards with key metrics and actionable insights.",
        },
        {
          title: "Multi-Currency & Languages",
          description:
            "Support for 50+ currencies and automatic translation in 30+ languages.",
        },
        {
          title: "Open API",
          description:
            "Integration with your existing tools via our documented RESTful API.",
        },
      ],
    },
    cta: {
      title: "Ready to revolutionize your commerce?",
      subtitle:
        "Join the businesses transforming their future with EshopNova.",
      primary: "Start for free",
      secondary: "Schedule a demo",
    },
    footer: {
      description:
        "The next-generation marketplace platform by NeureNova.",
      product: "Product",
      company: "Company",
      legal: "Legal",
      rights: "All rights reserved.",
      privacy: "Privacy",
      terms: "Terms",
    },
  },

  zh: {
    nav: {
      home: "首页",
      about: "关于",
      services: "服务",
      innovation: "创新",
      features: "功能",
      contact: "联系",
      demo: "演示",
    },
    hero: {
      tagline: "在线商务的未来",
      subtitle:
        "EshopNova以创新的市场平台、即用型SaaS商店和定制网站彻底革新电子商务——一切尽在互联的B2B生态系统中。",
      cta: "探索平台",
      ctaSecondary: "申请演示",
    },
    about: {
      badge: "关于我们",
      title: "重新定义电子商务",
      description:
        "EshopNova源于NeureNova的愿景：创建一个完整的生态系统，让每个电商参与者都能蓬勃发展。我们的电子市场平台融合了尖端技术和卓越的用户体验。",
      vision: "我们的愿景",
      visionText: "让全球所有企业家都能获得强大、互联的在线商务。",
      mission: "我们的使命",
      missionText:
        "提供最先进的工具来创建、管理和发展在线商店，配备安全高效的基础设施。",
      values: "我们的价值观",
      valuesText: "持续创新、数据安全、绝对透明和个性化客户支持。",
    },
    services: {
      badge: "我们的服务",
      title: "成功的三大支柱",
      subtitle: "适应每种电商需求的完整解决方案。",
      custom: {
        title: "定制电商网站",
        description:
          "为您品牌打造独特设计、高级功能和个性化架构。每个细节都经过精心设计以最大化您的转化率。",
        features: ["独家UI/UX设计", "可扩展架构", "定制集成", "24/7专属支持"],
      },
      saas: {
        title: "即用型SaaS商店",
        description:
          "使用我们的专业模板几分钟内启动您的商店。自定义、添加产品并立即开始销售。",
        features: ["高级模板", "直觉式配置", "包含托管", "自动更新"],
      },
      marketplace: {
        title: "集中式市场平台",
        description:
          "加入我们的在线超市，客户可以浏览所有卖家并同时从多个商店订购。",
        features: ["最大曝光度", "多卖家购物车", "综合物流", "透明佣金"],
      },
    },
    innovation: {
      badge: "B2B创新",
      title: "连接商店的网络",
      subtitle: "我们的关键创新：安全的B2B通信系统，允许商店之间相互订购。",
      description:
        "想象一个网络，商店A可以通过EshopNova的安全基础设施直接向商店B订购产品。这是企业间商务的革命。",
      stats: {
        security: "安全性",
        securityValue: "端到端加密",
        speed: "速度",
        speedValue: "实时交易",
        network: "网络",
        networkValue: "无限连接",
      },
      features: [
        "商业参与者之间的流畅沟通",
        "自动化跨店订购",
        "安全网络基础设施",
        "专用B2B仪表板",
      ],
    },
    features: {
      badge: "功能特性",
      title: "尖端技术",
      subtitle: "先进功能带来无与伦比的电商体验。",
      items: [
        {
          title: "人工智能",
          description: "个性化推荐、预测分析和智能自动化。",
        },
        {
          title: "最佳性能",
          description: "高可用性云基础设施，超快加载速度。",
        },
        {
          title: "高级安全",
          description: "端到端加密、GDPR合规和欺诈防护。",
        },
        {
          title: "实时分析",
          description: "交互式仪表板，包含关键指标和可操作洞察。",
        },
        {
          title: "多币种与多语言",
          description: "支持50+种货币和30+种语言自动翻译。",
        },
        {
          title: "开放API",
          description: "通过我们记录完善的RESTful API与您现有工具集成。",
        },
      ],
    },
    cta: {
      title: "准备好革新您的商务了吗？",
      subtitle: "加入正在用EshopNova改变未来的企业。",
      primary: "免费开始",
      secondary: "预约演示",
    },
    footer: {
      description: "NeureNova打造的新一代市场平台。",
      product: "产品",
      company: "公司",
      legal: "法律",
      rights: "版权所有。",
      privacy: "隐私政策",
      terms: "服务条款",
    },
  },
} as const;

export type TranslationKey = (typeof translations)[Locale];
