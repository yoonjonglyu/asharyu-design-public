export type SupportedLang = 'en' | 'ko' | 'zh-TW' | 'ja';

export interface TranslationDictionary {
  nav: {
    home: string;
    overview: string;
    philosophy: string;
    tokens: string;
    figmaAi: string;
    button: string;
    card: string;
    modal: string;
    input: string;
    navigation: string;
    badge: string;
    tag: string;
    loading: string;
    alert: string;
    avatar: string;
    accordion: string;
    checkbox: string;
    radio: string;
    switch: string;
    select: string;
    slider: string;
    textarea: string;
    textfield: string;
    toast: string;
    progress: string;
    tooltip: string;
    popover: string;
    divider: string;
    typography: string;
    surface: string;
    box: string;
    field: string;
    groupOverview: string;
    groupFoundation: string;
    groupComponents: string;
    skipLink: string;
    themeToggleLight: string;
    themeToggleDark: string;
    menuOpen: string;
    menuClose: string;
    systemTitle: string;
  };
  hero: {
    mainTitle: string;
    mainTitleHighlight: string;
    subTitle: string;
    exploreBtn: string;
    tokenSpecBtn: string;
    yinyangTitle: string;
    yinyangDesc: string;
    wuxingTitle: string;
    wuxingDesc: string;
    strokeTitle: string;
    strokeDesc: string;
    kiunTitle: string;
    kiunDesc: string;
    orbitWood: string;
    orbitFire: string;
    orbitEarth: string;
    orbitMetal: string;
    orbitWater: string;
  };
  sangsaeng: {
    title: string;
    subtitle: string;
    srDescription: string;
    wood: string;
    fire: string;
    earth: string;
    metal: string;
    water: string;
  };
  concept: {
    tag: string;
    title: string;
    subtitle: string;
    copied: string;
    clickToCopy: string;
    roles: {
      wood: string;
      fire: string;
      earth: string;
      metal: string;
      water: string;
      nok: string;
      hong: string;
      byeok: string;
      yuhwang: string;
      ja: string;
    };
  };
  about: {
    tag: string;
    title: string;
    subtitle: string;
    p1Badge: string;
    p1Title: string;
    p1Desc: string;
    p2Badge: string;
    p2Title: string;
    p2Desc: string;
    p3Badge: string;
    p3Title: string;
    p3Desc: string;
    p4Badge: string;
    p4Title: string;
    p4Desc: string;
  };
  usage: {
    tag: string;
    title: string;
    subtitle: string;
    copy: string;
    copied: string;
    step1Comment: string;
    step2Comment: string;
  };
  footer: {
    copyright: string;
  };
  aboutPage: {
    tag: string;
    heroTitle: string;
    heroSubtitle: string;
    heroDesc: string;
    coreTitle: string;
    coreDesc: string;
    yinYangTitle: string;
    yinYangText: string;
    strokeTitle: string;
    strokeText: string;
    voidTitle: string;
    voidText: string;
    nongdamTitle: string;
    nongdamText: string;
    kiunTitle: string;
    kiunText: string;
    wuxingTitle: string;
    wuxingDesc: string;
    wuxingWood: string;
    wuxingWoodDesc: string;
    wuxingFire: string;
    wuxingFireDesc: string;
    wuxingEarth: string;
    wuxingEarthDesc: string;
    wuxingMetal: string;
    wuxingMetalDesc: string;
    wuxingWater: string;
    wuxingWaterDesc: string;
  };
  docsOverview: {
    badge: string;
    title: string;
    subtitle: string;
    viewTokensBtn: string;
    integrationBtn: string;
    componentsBtn: string;
    principlesTitle: string;
    principlesDesc: string;
    wuxingTitle: string;
    wuxingDesc: string;
    colElement: string;
    colColor: string;
    colRole: string;
    colVar: string;
    colWcag: string;
    quickStartTitle: string;
    quickStartDesc: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    copy: string;
    copied: string;
    packagesTitle: string;
    pkgTokenTitle: string;
    pkgTokenDesc: string;
    pkgComponentsTitle: string;
    pkgComponentsDesc: string;
    pkgAiTitle: string;
    pkgAiDesc: string;
  };
  tokensPage: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    tabAll: string;
    tabColors: string;
    tabSpacing: string;
    tabRadius: string;
    tabTypography: string;
    tabStroke: string;
    tabElevation: string;
    tabMotion: string;
    tabZIndex: string;
    copiedToast: string;
    colorSemanticTitle: string;
    colorSemanticDesc: string;
    colorScaleTitle: string;
    colorScaleDesc: string;
    spacingTitle: string;
    spacingDesc: string;
    radiusTitle: string;
    radiusDesc: string;
    typographyTitle: string;
    typographyDesc: string;
    strokeTitle: string;
    strokeDesc: string;
    elevationTitle: string;
    elevationDesc: string;
    motionTitle: string;
    motionDesc: string;
    zIndexTitle: string;
    zIndexDesc: string;
  };
  integrationPage: {
    badge: string;
    title: string;
    subtitle: string;
    figmaTokensTitle: string;
    figmaTokensDesc: string;
    figmaVariablesTitle: string;
    figmaVariablesDesc: string;
    aiAgentsTitle: string;
    aiAgentsDesc: string;
    aiCard1Title: string;
    aiCard1Desc: string;
    aiCard2Title: string;
    aiCard2Desc: string;
    aiCard3Title: string;
    aiCard3Desc: string;
    aiCard4Title: string;
    aiCard4Desc: string;
    aiChecklistTitle: string;
    aiChecklist1: string;
    aiChecklist2: string;
    aiChecklist3: string;
    aiChecklist4: string;
    aiChecklist5: string;
    workflowTitle: string;
    workflowDesc: string;
    cliTitle: string;
    cliDesc: string;
    copy: string;
    copied: string;
  };
  foundations: {
    badge: string;
    typographyTitle: string;
    typographySubtitle: string;
    typographyDemoTitle: string;
    typographyDemoDesc: string;
    dividerTitle: string;
    dividerSubtitle: string;
    dividerDemoTitle: string;
    dividerDemoDesc: string;
    surfaceTitle: string;
    surfaceSubtitle: string;
    surfaceDemoTitle: string;
    surfaceDemoDesc: string;
    boxTitle: string;
    boxSubtitle: string;
    boxDemoTitle: string;
    boxDemoDesc: string;
  };
  componentShowcase: {
    badge: string;
    interactiveDemo: string;
    propsTitle: string;
    codeSnippet: string;
    copy: string;
    copied: string;
    thProperty: string;
    thType: string;
    thDefault: string;
    thDescription: string;
    sectionVariants: string;
    sectionVariantsDesc: string;
    sectionSizes: string;
    sectionSizesDesc: string;
    sectionCode: string;
    sectionCodeDesc: string;
    sectionProps: string;
    sectionPropsDesc: string;
    sectionAesthetics: string;
    aestheticStrokeTitle: string;
    aestheticStrokeDesc: string;
    aestheticMotionTitle: string;
    aestheticMotionDesc: string;
    tabReact: string;
    tabWebComponent: string;
    tabSpec: string;
    buttonTitle: string;
    buttonSubtitle: string;
    cardTitle: string;
    cardSubtitle: string;
    modalTitle: string;
    modalSubtitle: string;
    inputTitle: string;
    inputSubtitle: string;
    navTitle: string;
    navSubtitle: string;
    badgeTitle: string;
    badgeSubtitle: string;
    tagTitle: string;
    tagSubtitle: string;
    avatarTitle: string;
    avatarSubtitle: string;
    accordionTitle: string;
    accordionSubtitle: string;
    checkboxTitle: string;
    checkboxSubtitle: string;
    radioTitle: string;
    radioSubtitle: string;
    switchTitle: string;
    switchSubtitle: string;
    selectTitle: string;
    selectSubtitle: string;
    sliderTitle: string;
    sliderSubtitle: string;
    textareaTitle: string;
    textareaSubtitle: string;
    textfieldTitle: string;
    textfieldSubtitle: string;
    toastTitle: string;
    toastSubtitle: string;
    loadingTitle: string;
    loadingSubtitle: string;
    progressTitle: string;
    progressSubtitle: string;
    tooltipTitle: string;
    tooltipSubtitle: string;
    popoverTitle: string;
    popoverSubtitle: string;
    alertTitle: string;
    alertSubtitle: string;
    fieldTitle: string;
    fieldSubtitle: string;
    openModalBtn: string;
    closeModalBtn: string;
    modalSampleTitle: string;
    modalSampleText: string;
    confirmBtn: string;
    cancelBtn: string;
    primaryVariant: string;
    secondaryVariant: string;
    dangerVariant: string;
    ghostVariant: string;
    sizeSmall: string;
    sizeMedium: string;
    sizeLarge: string;
    stateDefault: string;
    stateDisabled: string;
    stateLoading: string;
  };
}

export const translations: Record<SupportedLang, TranslationDictionary> = {
  en: {
    nav: {
      home: 'Home',
      overview: 'Documentation Overview',
      philosophy: 'Philosophy & Principles',
      tokens: 'Design Tokens',
      figmaAi: 'Figma & AI Integration',
      button: 'Button',
      card: 'Card Surface',
      modal: 'Modal Dialog',
      input: 'Input Field',
      navigation: 'Navigation Bar',
      badge: 'Badge',
      tag: 'Tag',
      loading: 'Loading Indicator',
      alert: 'Alert Feedback',
      avatar: 'Avatar',
      accordion: 'Accordion',
      checkbox: 'Checkbox',
      radio: 'Radio',
      switch: 'Switch',
      select: 'Select',
      slider: 'Slider',
      textarea: 'Textarea',
      textfield: 'TextField',
      toast: 'Toast Notification',
      progress: 'Progress Bar',
      tooltip: 'Tooltip',
      popover: 'Popover',
      divider: 'Divider Line',
      typography: 'Typography',
      surface: 'Surface',
      box: 'Box',
      field: 'Field',
      groupOverview: 'Overview',
      groupFoundation: 'Foundation',
      groupComponents: 'Components',
      skipLink: 'Skip to main content',
      themeToggleLight: 'Switch to Dark Mode (Yin)',
      themeToggleDark: 'Switch to Light Mode (Yang)',
      menuOpen: 'Open Navigation Menu',
      menuClose: 'Close Navigation Menu',
      systemTitle: 'Asharyu Design System',
    },
    hero: {
      mainTitle: 'Asharyu Design System: ',
      mainTitleHighlight: 'Philosophical Precision',
      subTitle: 'The coexistence of Eastern traditional harmony and modern digital precision',
      exploreBtn: 'Explore Documentation →',
      tokenSpecBtn: 'Token Specifications',
      yinyangTitle: 'Yin & Yang: Light and Dark Order',
      yinyangDesc: 'Defining foundational visual legibility through the natural contrast between Yang (light surface) and Yin (deep ink strokes).',
      wuxingTitle: 'Wu Xing: Five Functional Component Roles',
      wuxingDesc: 'Mapping Wood (Action), Fire (Danger), Earth (Surface), Metal (Border), and Water (Info) directly to UI roles.',
      strokeTitle: 'Stroke: 0.5px Sharpness & Ink Bleed',
      strokeDesc: 'Combining razor-sharp 0.5px boundary lines with gentle ink bleed gradient depth on Korean Hanji paper.',
      kiunTitle: 'Ki-un Motion: Generating & Overcoming Flow',
      kiunDesc: 'Designing organic micro-interactions with gentle Sang-Saeng flow and disciplined Sang-Geuk control boundaries.',
      orbitWood: 'Wood (Wood/Blue) • Action',
      orbitFire: 'Fire (Fire/Red) • Danger',
      orbitEarth: 'Earth (Earth/Yellow) • Surface',
      orbitMetal: 'Metal (Metal/Silver) • Border',
      orbitWater: 'Water (Water/Ink) • Info',
    },
    sangsaeng: {
      title: 'Sang-Saeng: Circulation of Vital Energy (相生)',
      subtitle: 'Visualizing the natural generation flow (Wood → Fire → Earth → Metal → Water) and disciplinary control balance of Wu Xing.',
      srDescription: 'Animated diagram illustrating the 5-element generative cycle (Wood generates Fire, Fire generates Earth, Earth generates Metal, Metal generates Water, Water generates Wood) and the 5-element control lines.',
      wood: 'Wood (木)',
      fire: 'Fire (火)',
      earth: 'Earth (土)',
      metal: 'Metal (金)',
      water: 'Water (水)',
    },
    concept: {
      tag: 'Color System',
      title: 'Wu Xing (Five Elements) & Intermediate Palette',
      subtitle: 'Click any traditional element card to instantly copy its CSS custom variable to your clipboard.',
      copied: '✓ Copied',
      clickToCopy: 'Click or press Enter to copy variable',
      roles: {
        wood: 'Action (Primary Trigger)',
        fire: 'Danger (Critical Alert)',
        earth: 'Surface (Hanji Paper)',
        metal: 'Border (0.5px Boundary)',
        water: 'Text / Info (Deep Ink)',
        nok: 'Success (Confirmation)',
        hong: 'Alert-Hover (Warning Hover)',
        byeok: 'Focus (Action Glow)',
        yuhwang: 'Sub-Surface (Secondary)',
        ja: 'Info-Active (Active State)',
      },
    },
    about: {
      tag: 'Design Philosophy',
      title: '4 Core Principles of Ink Wash Aesthetics',
      subtitle: 'Stripping away artificial complexity to create natural harmony where user, information, and space breathe together.',
      p1Badge: 'Principle 01 • Line',
      p1Title: '0.5px Razor Sharpness (Sharpness)',
      p1Desc: 'The tension of the brush tip touching paper is realized in modern digital UI as a 0.5px razor-sharp ink stroke (--asharyu-stroke-weight-sharp).',
      p2Badge: 'Principle 02 • Void',
      p2Title: 'Hanji Paper Void (Void, 24px)',
      p2Desc: 'Emptiness is not absence, but fullness of possibility. Disciplined spacing provides breathing room and eliminates visual exhaustion.',
      p3Badge: 'Principle 03 • Nong-Dam',
      p3Title: 'Depth of Ink Density (Nong-dam Elevation)',
      p3Desc: 'Four subtle tiers of ink gradation (Dam-muk, Jung-muk, Nong-muk, Geuk-muk) diffuse gently into Hanji paper without artificial glare.',
      p4Badge: 'Principle 04 • Motion',
      p4Title: 'Vital Energy in Motion (Ki-un Flow Motion)',
      p4Desc: 'Micro-interactions embody the rhythmic brush cadence of Korean landscape painting, harmonizing swift response with gentle settling.',
    },
    usage: {
      tag: 'Quick Installation',
      title: 'Start in Your Project',
      subtitle: 'Install design tokens via package manager and import global CSS variables instantly into your application.',
      copy: 'Copy',
      copied: '✓ Copied',
      step1Comment: '# 1. Install design token package',
      step2Comment: '# 2. Import CSS variables and global theme in your root file',
    },
    footer: {
      copyright: '© 2026 Asharyu Design System • The Aesthetics of Ink, Wash, and Wu Xing',
    },
    aboutPage: {
      tag: 'Philosophy & Foundations',
      heroTitle: '雅使流 : Asharyu Aesthetics',
      heroSubtitle: 'Harmony of Eastern Natural Order and Modern Digital Precision',
      heroDesc: 'Asharyu synthesizes centuries of East Asian philosophical wisdom—Yin-Yang, the Five Elements (Wu Xing), and ink-and-wash painting—into a modern, accessible design system for digital interfaces.',
      coreTitle: 'Core Aesthetic Pillars',
      coreDesc: 'Four disciplined principles that distinguish Asharyu from generic digital component libraries.',
      yinYangTitle: '☯️ Yin & Yang (陰陽)',
      yinYangText: 'The contrast of Hanji ecru (Yang) and abyssal ink black (Yin) defines the foundational order of light and dark modes. We seek harmony between void and clarity.',
      strokeTitle: '🖌️ Modern Damchae & 0.5px Line',
      strokeText: 'The razor-sharp 0.5px ink stroke symbolizes structural clarity and precision, while subtle bleed gradients introduce natural warmth into cold screens.',
      voidTitle: '📜 The Aesthetics of Void (余白)',
      voidText: 'Spacing is not empty vacuum, but space that lets content breathe. Guided by 24px void increments, information retains dignity and comfort.',
      nongdamTitle: '🌫️ Nong-Dam Elevation (濃淡)',
      nongdamText: 'Replacing heavy drop shadows with four levels of ink diffusion (Dam-muk, Jung-muk, Nong-muk, Geuk-muk) mimicking ink soaking into mulberry paper.',
      kiunTitle: '🌊 Ki-un Vitality (氣韻生動)',
      kiunText: 'Transitions mimic the fluid brush trajectory across paper, balancing instantaneous response with organic deceleration.',
      wuxingTitle: 'The Five Elements (Wu Xing) System',
      wuxingDesc: 'Each element corresponds to a definitive architectural UI role, creating intuitive visual hierarchies.',
      wuxingWood: 'Wood (木, Dam-cheong)',
      wuxingWoodDesc: 'Represents growth, life, and primary user interactions (Action Primary).',
      wuxingFire: 'Fire (火, Yeon-jeok)',
      wuxingFireDesc: 'Represents passion, intensity, alerts, and critical destructiveness (Danger / Error).',
      wuxingEarth: 'Earth (土, Dam-hwang)',
      wuxingEarthDesc: 'Represents the grounding foundation of Hanji paper, embracing cards and surfaces (Surface).',
      wuxingMetal: 'Metal (金, Eun-baek)',
      wuxingMetalDesc: 'Represents decisiveness, structure, and 0.5px demarcation lines (Border / Divider).',
      wuxingWater: 'Water (水, Sim-muk)',
      wuxingWaterDesc: 'Represents deep intellect, flow, clarity of typography, and navigation (Text / Info).',
    },
    docsOverview: {
      badge: 'SYSTEM v2.1.0 • WCAG 2.1 AAA',
      title: 'Asharyu Design System Overview',
      subtitle: 'Modern design system embedded with Yin-Yang, Wu Xing, and traditional ink-wash aesthetics. Featuring 0.5px sharp ink strokes, Hanji voids, ink gradations, and vital motion.',
      viewTokensBtn: 'Explore Design Tokens →',
      integrationBtn: 'Figma & AI Agent Integration',
      componentsBtn: 'Component Showcase',
      principlesTitle: '🏛️ 4 Core Aesthetic Principles',
      principlesDesc: 'Asharyu is more than a UI toolkit; it brings Eastern philosophy and ink wash techniques into modern software interfaces.',
      wuxingTitle: '☯️ Wu Xing Semantic Color System',
      wuxingDesc: 'Mapping the 5 Eastern elements and primary/intermediate hues into UI semantic roles with WCAG AAA accessibility.',
      colElement: 'Element (五行)',
      colColor: 'Korean Hue',
      colRole: 'Semantic Role',
      colVar: 'CSS Variable',
      colWcag: 'Accessibility (WCAG)',
      quickStartTitle: '⚡ Quick Start Guide',
      quickStartDesc: 'The asharyu-design-token package is 100% framework-agnostic, supporting React, Vue, Svelte, and Vanilla JS.',
      step1Title: '1. Package Installation',
      step2Title: '2. Import CSS Tokens',
      step3Title: '3. Applying CSS Variables',
      copy: 'Copy',
      copied: '✓ Copied',
      packagesTitle: '📦 Monorepo Package Ecosystem',
      pkgTokenTitle: '🎨 asharyu-design-token',
      pkgTokenDesc: 'Source of tokens. Generates CSS variables (dist/index.css), W3C DTCG Figma tokens (dist/tokens.json), and Figma Variables (dist/figma-variables.json).',
      pkgComponentsTitle: '🧩 components',
      pkgComponentsDesc: 'React 18 component library with Vite, Storybook, and Emotion. Providing Button, Card, Modal, Input, and Navigation.',
      pkgAiTitle: '🤖 AI Agent Architecture',
      pkgAiDesc: 'Built-in Rules and Skills for Antigravity, Claude, and Cursor AI agents to build interfaces strictly adhering to Asharyu tokens.',
    },
    tokensPage: {
      title: 'Design Token Specifications',
      subtitle: 'Complete token catalog covering colors, spacing, radius, typography, stroke weights, elevations, motion, and z-index.',
      searchPlaceholder: 'Search tokens by name or variable (e.g. action, void, sharp)...',
      tabAll: 'All Tokens',
      tabColors: 'Colors',
      tabSpacing: 'Spacing',
      tabRadius: 'Border Radius',
      tabTypography: 'Typography',
      tabStroke: 'Stroke & Ink',
      tabElevation: 'Elevation',
      tabMotion: 'Motion & Flow',
      tabZIndex: 'Z-Index',
      copiedToast: '✓ Token Copied',
      colorSemanticTitle: 'Wu Xing Semantic Colors',
      colorSemanticDesc: 'Primary functional color roles derived from the Five Elements and traditional Korean pigments.',
      colorScaleTitle: 'Ink & Element Density Scales',
      colorScaleDesc: 'Full gradient spectrum from subtle wash to deep concentrated ink pigments.',
      spacingTitle: 'Hanji Void Spacing System',
      spacingDesc: 'Rooted in 4px multiples with the signature 24px void spacing providing visual breathability.',
      radiusTitle: 'Border Radius System',
      radiusDesc: 'Subtle curvature tokens resembling the gentle curve of traditional Korean tiled eaves (Cheoma).',
      typographyTitle: 'Typography System',
      typographyDesc: 'Combining modern sans-serif readability with classic Korean calligraphy serif accents.',
      strokeTitle: 'Ink Stroke System',
      strokeDesc: '0.5px ultra-sharp lines combined with soft ink-bleed border accents.',
      elevationTitle: 'Nong-dam Elevation Shadows',
      elevationDesc: 'Four tiers of ink diffusion replacing artificial harsh drop shadows.',
      motionTitle: 'Ki-un Flow Motion System',
      motionDesc: 'Natural deceleration curves emulating the flow of vital energy and brush gestures.',
      zIndexTitle: 'Layering Z-Index Scale',
      zIndexDesc: 'Systematic visual depth ordering for dropdowns, tooltips, drawers, and modal dialogs.',
    },
    integrationPage: {
      badge: 'DEV & DESIGN SYNC',
      title: 'Figma & AI Agent Integration',
      subtitle: 'Automate two-way token synchronization between Figma Design Tokens (W3C DTCG) and AI coding agents.',
      figmaTokensTitle: '🎨 W3C DTCG Figma Tokens',
      figmaTokensDesc: 'Standard JSON tokens compatible with Figma Tokens Studio and Token Transformer.',
      figmaVariablesTitle: '📐 Figma Variables Export',
      figmaVariablesDesc: 'Ready-to-import native Figma Variables JSON for light and dark modes.',
      aiAgentsTitle: '🤖 AI Agent Rules & Skills',
      aiAgentsDesc: 'Equipped with dedicated workspace rules and skills for Google Antigravity, Cursor, and Claude Code (bundled directly in asharyu-design-token v2.1.1+).',
      aiCard1Title: '1. Install & Extract Skills',
      aiCard1Desc: 'Install the token package via npm/pnpm. The skills/ and rules/ directories are included for direct copy into .agents/.',
      aiCard2Title: '2. Antigravity Portable Skill (.skill)',
      aiCard2Desc: 'Import the asharyu-design-system.skill bundle directly into the IDE Agent Skill Manager or via CLI.',
      aiCard3Title: '3. Cursor / Claude Code / Copilot',
      aiCard3Desc: 'Point your .cursorrules or system prompt to the bundled SKILL.md and rules/asharyu-design-system.md.',
      aiCard4Title: '4. Production Component Prompt',
      aiCard4Desc: 'Standard prompt pattern enforcing 0.5px ink stroke, Hanji void, Nong-dam shadows, and Wu Xing semantics.',
      aiChecklistTitle: '✨ AI Agent Code Quality Checklist',
      aiChecklist1: 'Clear boundary using 0.5px sharp ink stroke (--asharyu-stroke-weight-sharp)?',
      aiChecklist2: 'Breathing room preserved with Hanji void (--asharyu-spacing-void) instead of arbitrary px?',
      aiChecklist3: 'Natural ink depth using Nong-dam shadows (--asharyu-elevation-dam-muk / jung-muk / nong-muk)?',
      aiChecklist4: 'Wu Xing semantic colors respected (Action: Wood, Danger: Fire, Surface: Earth, Info: Water)?',
      aiChecklist5: 'Organic easing applied via Sang-Saeng motion curves (--asharyu-interaction-flow-sang-saeng)?',
      workflowTitle: '🔄 Automated Build & Sync Workflow',
      workflowDesc: 'A single build command compiles tokens into CSS, W3C JSON, and Figma Variable payloads simultaneously.',
      cliTitle: '💻 Terminal Commands',
      cliDesc: 'Run linting, WCAG contrast verification tests, and artifact builds with pnpm.',
      copy: 'Copy',
      copied: '✓ Copied',
    },
    foundations: {
      badge: 'FOUNDATION SPEC',
      typographyTitle: 'Typography',
      typographySubtitle: 'Conveys clear information hierarchy and calligraphy stroke aesthetics. Grounded in deep ink black to bestow definitive presence.',
      typographyDemoTitle: '🔤 Font Hierarchy Live Demo',
      typographyDemoDesc: 'Harmonious hierarchy combining oriental serif aesthetics with modern sans-serif legibility.',
      dividerTitle: 'Divider',
      dividerSubtitle: 'Sharp 0.5px ink stroke partition for Hanji void. Supports 3 grades of ink density (Dam, Jung, Nong).',
      dividerDemoTitle: '📏 Ink Stroke Divider Live Demo',
      dividerDemoDesc: 'Experience density gradations and aligned text labels.',
      surfaceTitle: 'Surface',
      surfaceSubtitle: 'Embodying the Earth (土) element to provide a foundational ground where elements reside in harmony.',
      surfaceDemoTitle: '🏞️ Hanji Earth Surface Live Demo',
      surfaceDemoDesc: 'Combine ink wash depth, bleed diffusion, and 0.5px stroke pressure.',
      boxTitle: 'Box',
      boxSubtitle: 'The foundational Hanji container for all UI layout, managing Yang (陽) void so information breathes.',
      boxDemoTitle: '📦 Hanji Void Container Live Demo',
      boxDemoDesc: 'Compose flexible layouts by combining Void spacing and Stroke pressure.',
    },
    componentShowcase: {
      badge: 'COMPONENTS SHOWCASE',
      interactiveDemo: 'Interactive Preview',
      propsTitle: 'Component Props & API',
      codeSnippet: 'Usage Example',
      copy: 'Copy',
      copied: '✓ Copied',
      thProperty: 'Property',
      thType: 'Type',
      thDefault: 'Default',
      thDescription: 'Description',
      sectionVariants: '🎨 Semantic & Wu-Xing Variants Demo',
      sectionVariantsDesc: 'Interactive component implementing the unified Spec standard directly.',
      sectionSizes: '📏 Sizes, Pressure & Ink Bleed',
      sectionSizesDesc: 'Supports calligraphy brush pressure, ink diffusion bleed, and rounded radius options.',
      sectionCode: '💻 3-Way Runtime Code Comparison',
      sectionCodeDesc: 'Compare React, W3C Custom Element, and Meta Spec based on the unified specification.',
      sectionProps: '📋 Component Spec (Props & Events)',
      sectionPropsDesc: 'TypeScript interface definition and dispatched CustomEvents specification.',
      sectionAesthetics: '🖋️ Ink Wash Aesthetics',
      aestheticStrokeTitle: '0.5px Sharp Stroke',
      aestheticStrokeDesc: 'All components are enclosed by --asharyu-stroke-weight-sharp (0.5px) to provide clear and crisp boundaries on screen.',
      aestheticMotionTitle: 'Qi-Un Flow Motion',
      aestheticMotionDesc: 'Provides fluid kinetic transitions via --asharyu-interaction-flow-sang-saeng, mimicking the contact and release of a calligraphy brush.',
      tabReact: 'React',
      tabWebComponent: 'Web Component',
      tabSpec: 'ComponentSpec',
      buttonTitle: 'Button Component',
      buttonSubtitle: 'Interactive triggers embodying the 0.5px razor-sharp boundary and ink bleed hover effect.',
      cardTitle: 'Card Surface Component',
      cardSubtitle: 'Surface container grounded in Hanji Earth color and Nong-dam elevation shadows.',
      modalTitle: 'Modal Dialog Component',
      modalSubtitle: 'Focused overlay layer maintaining high contrast and accessibility with smooth Sang-Saeng entrance.',
      inputTitle: 'Input Field Component',
      inputSubtitle: 'Form field with 0.5px ink stroke borders and delicate ink bleed focus rings.',
      navTitle: 'Navigation Bar Component',
      navSubtitle: 'Header and sidebar navigation elements with clear hierarchy and mobile collapse support.',
      badgeTitle: 'Badge Component',
      badgeSubtitle: 'Compact status and category indicator featuring Wu-Xing colors, monospace typography, and 0.5px sharp stroke.',
      tagTitle: 'Tag Component',
      tagSubtitle: 'Interactive Hanji tag component supporting keyword classification and selectable filtering.',
      avatarTitle: 'Avatar Component',
      avatarSubtitle: 'Elegantly displays user profiles and status inspired by traditional oriental seals and stamps.',
      accordionTitle: 'Accordion Component',
      accordionSubtitle: 'Progressive disclosure component expanding smoothly like an unraveling oriental scroll.',
      checkboxTitle: 'Checkbox Component',
      checkboxSubtitle: 'Stamp-style checkbox component expressing clear user selection like a decisive ink press.',
      radioTitle: 'Radio Component',
      radioSubtitle: 'Harmonious circular Taegeuk radio component conveying singular choices with clarity.',
      switchTitle: 'Switch Component',
      switchSubtitle: 'Visualizes Yin-Yang phase transitions through a fluid, organic toggle motion.',
      selectTitle: 'Select Component',
      selectSubtitle: 'Dropdown select component with ink-wash depth and refined Hanji padding.',
      sliderTitle: 'Slider Component',
      sliderSubtitle: 'Fluid slider allowing intuitive continuous range adjustment like gliding a calligraphy brush.',
      textareaTitle: 'Textarea Component',
      textareaSubtitle: 'Multi-line text input area with Hanji texture designed for comfortable long-form reading and writing.',
      textfieldTitle: 'TextField Component',
      textfieldSubtitle: 'Full-featured text input combining label, helper text, and real-time character count.',
      toastTitle: 'Toast Component',
      toastSubtitle: 'Transient toast notification appearing softly like ink bleeding onto Hanji paper.',
      loadingTitle: 'Loading Component',
      loadingSubtitle: 'Graceful loading indicators symbolizing circular Qi motion and dynamic Taegeuk flow.',
      progressTitle: 'Progress Component',
      progressSubtitle: 'Progress bar intuitively tracking task completion like a smooth stroke of calligraphy.',
      tooltipTitle: 'Tooltip Component',
      tooltipSubtitle: 'Contextual tooltip revealing supplementary hints with subtle ink elevation on hover/focus.',
      popoverTitle: 'Popover Component',
      popoverSubtitle: 'Floating popover card accommodating rich interactive content with elegant ink boundaries.',
      alertTitle: 'Alert Component',
      alertSubtitle: 'Feedback alert card with a distinct left ink bar and Wu-Xing semantics.',
      fieldTitle: 'Field Component',
      fieldSubtitle: 'Accessible form field wrapper orchestrating label, input, and validation messaging with unified spacing.',
      openModalBtn: 'Open Demo Modal',
      closeModalBtn: 'Close Modal',
      modalSampleTitle: 'Ink & Wash Confirmation',
      modalSampleText: 'This modal demonstrates the Asharyu aesthetic with backdrop blur and gentle Nong-dam elevation.',
      confirmBtn: 'Confirm Action',
      cancelBtn: 'Cancel',
      primaryVariant: 'Primary (Wood)',
      secondaryVariant: 'Secondary (Surface)',
      dangerVariant: 'Danger (Fire)',
      ghostVariant: 'Ghost (Border)',
      sizeSmall: 'Small',
      sizeMedium: 'Medium',
      sizeLarge: 'Large',
      stateDefault: 'Default State',
      stateDisabled: 'Disabled State',
      stateLoading: 'Loading State',
    },
  },
  ko: {
    nav: {
      home: '홈',
      overview: '문서 개요',
      philosophy: '철학 및 미학 원칙',
      tokens: '디자인 토큰 사양',
      figmaAi: '피그마 & AI 에이전트 연동',
      button: '버튼 (Button)',
      card: '카드 (Card)',
      modal: '모달 (Modal)',
      input: '입력필드 (Input)',
      navigation: '네비게이션 (Navigation)',
      badge: '배지 (Badge)',
      tag: '태그 (Tag)',
      loading: '로딩 (Loading)',
      alert: '알림 (Alert)',
      avatar: '아바타 (Avatar)',
      accordion: '아코디언 (Accordion)',
      checkbox: '체크박스 (Checkbox)',
      radio: '라디오 (Radio)',
      switch: '스위치 (Switch)',
      select: '셀렉트 (Select)',
      slider: '슬라이더 (Slider)',
      textarea: '텍스트에어리어 (Textarea)',
      textfield: '텍스트필드 (TextField)',
      toast: '토스트 (Toast)',
      progress: '프로그레스 (Progress)',
      tooltip: '툴팁 (Tooltip)',
      popover: '팝오버 (Popover)',
      divider: '디바이더 (Divider)',
      typography: '타이포그래피 (Typography)',
      surface: '서피스 (대지)',
      box: '박스 (컨테이너)',
      field: '필드 (입력 폼)',
      groupOverview: '개요',
      groupFoundation: '파운데이션',
      groupComponents: '컴포넌트',
      skipLink: '본문 바로가기',
      themeToggleLight: '어두운 묵빛(음) 모드로 전환',
      themeToggleDark: '밝은 한지(양) 모드로 전환',
      menuOpen: '전체 메뉴 열기',
      menuClose: '전체 메뉴 닫기',
      systemTitle: '아샤류 디자인 시스템',
    },
    hero: {
      mainTitle: '아샤류(雅使流) 디자인 시스템: ',
      mainTitleHighlight: '철학적 정밀함',
      subTitle: '동양의 전통적 조화로움과 현대 디지털 정밀성의 공존',
      exploreBtn: '문서 살펴보기 →',
      tokenSpecBtn: '토큰 사양 확인',
      yinyangTitle: '음양(陰陽): 빛과 어둠의 질서',
      yinyangDesc: '한지의 미색(양)과 심연의 묵빛(음)의 대비를 통해 라이트/다크 모드의 본질적인 시각적 질서를 정의합니다.',
      wuxingTitle: '오행(五行): 5가지 기능적 역할',
      wuxingDesc: '목(액션)·화(위험)·토(바탕)·금(경계)·수(정보)를 UI 역할에 직접 매핑하여 직관적인 조화를 이룹니다.',
      strokeTitle: '묵선(筆墨): 0.5px 예리함과 번짐',
      strokeDesc: '0.5px의 날카로운 묵선과 한지 위에 은은하게 스며드는 번짐 효과로 디지털 인터페이스에 온기를 불어넣습니다.',
      kiunTitle: '기운생동(氣韻生動): 상생과 상극의 흐름',
      kiunDesc: '상생의 유려한 흐름과 상극의 명확한 제어 질서를 인터랙션 타이밍과 곡률로 시각화합니다.',
      orbitWood: '목(木/청) • 액션',
      orbitFire: '화(火/적) • 위험',
      orbitEarth: '토(土/황) • 바탕',
      orbitMetal: '금(金/백) • 경계',
      orbitWater: '수(水/흑) • 정보',
    },
    sangsaeng: {
      title: '상생(相生)의 기운 순환',
      subtitle: '목(木)→화(火)→토(土)→금(金)→수(水)로 이어지는 오행의 조화로운 에너지 순환과 상극 제어의 균형.',
      srDescription: '목생화, 화생토, 토생금, 금생수, 수생목으로 순환하는 5원소 상생 궤도와 상극 묵선 제어 구조를 나타낸 다이어그램입니다.',
      wood: '목 (木)',
      fire: '화 (火)',
      earth: '토 (土)',
      metal: '금 (金)',
      water: '수 (水)',
    },
    concept: {
      tag: 'Color System',
      title: '오행(五行) 및 오간색(五間色) 팔레트',
      subtitle: '카드를 클릭하면 해당 색상의 CSS 토큰 변수명이 클립보드에 바로 복사됩니다.',
      copied: '✓ 복사됨',
      clickToCopy: '클릭 또는 Enter 키를 눌러 CSS 변수명을 복사하세요',
      roles: {
        wood: '액션 (Primary Action)',
        fire: '위험 / 에러 (Danger)',
        earth: '바탕 / 한지 (Surface)',
        metal: '경계선 (0.5px Border)',
        water: '본문 / 묵색 (Text/Info)',
        nok: '성공 (상태 색상)',
        hong: '경고 호버 (Alert-Hover)',
        byeok: '포커스 글로우 (Focus)',
        yuhwang: '보조 표면 (Sub-Surface)',
        ja: '정보 활성 (Info-Active)',
      },
    },
    about: {
      tag: 'Design Philosophy',
      title: '수묵·담채화의 4대 핵심 미학 원칙',
      subtitle: '인위적인 장식을 덜어내고 사용자와 정보, 공간이 가장 편안하게 숨 쉴 수 있는 조화로운 시각 질서를 만듭니다.',
      p1Badge: '원칙 01 • 필선',
      p1Title: '0.5px 예리한 묵선 (Sharpness)',
      p1Desc: '붓끝이 한지에 닿는 찰나의 예리함을 0.5px 묵선(--asharyu-stroke-weight-sharp)으로 구현하여 둔탁함 없는 세련된 정보 구분을 만듭니다.',
      p2Badge: '원칙 02 • 여백',
      p2Title: '한지의 여백 (Void, 24px)',
      p2Desc: '비어 있음은 부재가 아닌 충만의 가능성입니다. 24px 여백을 기준 축으로 삼아 화면의 답답함을 없애고 본질에 집중하게 돕습니다.',
      p3Badge: '원칙 03 • 농담',
      p3Title: '농담의 깊이 (Nong-dam Elevation)',
      p3Desc: '담묵, 중묵, 농묵, 극묵. 먹이 물에 번져 나가는 4단계 깊이감으로 눈부심 없는 자연스러운 공간감을 형성합니다.',
      p4Badge: '원칙 04 • 동세',
      p4Title: '기운생동 (Ki-un Flow Motion)',
      p4Desc: '상생의 부드러운 연결과 호버 시 피어나는 은은한 먹 번짐(Bleed) 효과로 살아 숨 쉬는 생명력 있는 인터랙션을 제공합니다.',
    },
    usage: {
      tag: 'Quick Installation',
      title: '프로젝트에 즉시 적용하기',
      subtitle: '패키지 매니저로 토큰을 설치하고 프로젝트 전역에서 표준 CSS 변수를 즉시 사용할 수 있습니다.',
      copy: '복사',
      copied: '✓ 복사됨',
      step1Comment: '# 1. 디자인 토큰 패키지 설치',
      step2Comment: '# 2. 전역 스타일 및 CSS 변수 파일 임포트',
    },
    footer: {
      copyright: '© 2026 Asharyu Design System • 음양오행과 수묵의 미학',
    },
    aboutPage: {
      tag: 'Philosophy & Foundations',
      heroTitle: '雅使流 : 아샤류의 미학 철학',
      heroSubtitle: '동양의 자연 질서와 현대 디지털 정밀성의 조화',
      heroDesc: '아샤류는 수천 년을 이어온 동양의 음양오행 사상과 수묵화의 예술적 깊이를 현대 디지털 인터페이스 기술과 융합하여 정밀하고 조화로운 사용자 경험을 제공합니다.',
      coreTitle: '4대 핵심 미학 기둥',
      coreDesc: '단순한 스타일링 규칙을 넘어 아샤류만의 독보적인 시각적 정체성을 규정하는 4가지 원칙입니다.',
      yinYangTitle: '☯️ 음양 (陰陽)',
      yinYangText: '한지의 따스한 미색(양)과 심연의 묵빛(음)의 조화를 통해 라이트/다크 모드의 근본적인 대비와 가독성을 설계합니다.',
      strokeTitle: '🖌️ 수묵의 필치와 0.5px 묵선',
      strokeText: '붓끝의 정교함을 담은 0.5px 묵선은 시스템의 긴장감과 정돈된 구조를 완성하며, 은은한 번짐은 차가운 디지털에 따스한 숨결을 부여합니다.',
      voidTitle: '📜 한지의 여백 (余白의 美)',
      voidText: '불필요한 장식을 덜어내고 24px의 정제된 여백을 배치하여 정보와 사용자가 함께 호흡할 수 있는 심리적 안정감을 제공합니다.',
      nongdamTitle: '🌫️ 농담(濃淡)의 깊이감',
      nongdamText: '인위적인 고대비 드롭 섀도 대신 담묵, 중묵, 농묵, 극묵 4단계의 자연스러운 먹 번짐으로 품격 있는 레이어 깊이를 표현합니다.',
      kiunTitle: '🌊 기운생동 (氣韻生動)',
      kiunText: '붓끝이 종이 위를 유려하게 흐르듯 반응하는 상생 인터랙션 타이밍 곡선으로 역동적이면서도 안정된 움직임을 구현합니다.',
      wuxingTitle: '오행(五行) 시맨틱 체계',
      wuxingDesc: '우주를 구성하는 5가지 원소를 현대 웹 인터페이스의 주요 시맨틱 역할로 정의했습니다.',
      wuxingWood: '목 (木, 담청색)',
      wuxingWoodDesc: '생명력과 활력을 상징하며, 사용자의 주요 트리거 액션(Primary Action)을 담당합니다.',
      wuxingFire: '화 (火, 연적색)',
      wuxingFireDesc: '역동성과 위험을 상징하며, 오류 경고 및 파괴적 액션(Danger / Error)을 표현합니다.',
      wuxingEarth: '토 (土, 담황색/한지)',
      wuxingEarthDesc: '모든 것을 품어주는 대지처럼, 카드와 컴포넌트의 배경 표면(Surface)을 형성합니다.',
      wuxingMetal: '금 (金, 은백색)',
      wuxingMetalDesc: '결단력과 단단함을 상징하며, 정보의 경계를 가르는 0.5px 테두리(Border)를 맡습니다.',
      wuxingWater: '수 (水, 심묵색)',
      wuxingWaterDesc: '지혜와 깊이를 상징하며, 가장 명확한 텍스트 가독성과 네비게이션(Text / Nav)을 책임집니다.',
    },
    docsOverview: {
      badge: 'SYSTEM v2.1.0 • WCAG 2.1 AAA',
      title: '아샤류 디자인 시스템 개요',
      subtitle: '음양오행(陰陽五行)과 수묵·담채화의 미학을 담은 현대적 디자인 시스템. 0.5px 예리한 묵선, 한지의 여백, 먹의 농담(濃淡), 기운생동의 인터랙션.',
      viewTokensBtn: '디자인 토큰 살펴보기 →',
      integrationBtn: '피그마 & AI 에이전트 연동',
      componentsBtn: '컴포넌트 쇼케이스',
      principlesTitle: '🏛️ 4대 핵심 미학 원칙',
      principlesDesc: '아샤류 디자인 시스템은 단순한 UI 도구가 아닌, 동양의 자연 철학과 수묵화 기법을 현대 디지털 환경에 구현합니다.',
      wuxingTitle: '☯️ 오행(五行) 시맨틱 색상 체계',
      wuxingDesc: '동양의 5가지 원소와 한국 고유색을 현대 UI 시맨틱 역할로 치환하여 색상 간의 조화를 직관적으로 구조화했습니다.',
      colElement: '오행 (五行)',
      colColor: '한국 고유색',
      colRole: '시맨틱 역할',
      colVar: 'CSS 변수명',
      colWcag: '접근성 (WCAG)',
      quickStartTitle: '⚡ 빠른 시작 (Quick Start)',
      quickStartDesc: 'asharyu-design-token 패키지는 React, Vue, Svelte, Vanilla JS 등 모든 프론트엔드 환경에서 100% 호환됩니다.',
      step1Title: '1. 패키지 설치',
      step2Title: '2. CSS 및 토큰 임포트',
      step3Title: '3. 스타일 시트 적용',
      copy: '복사',
      copied: '✓ 복사됨',
      packagesTitle: '📦 모노레포 패키지 구성',
      pkgTokenTitle: '🎨 asharyu-design-token',
      pkgTokenDesc: '토큰의 원천. CSS 변수(dist/index.css), W3C DTCG 피그마 토큰(dist/tokens.json), 피그마 변수(dist/figma-variables.json) 빌드.',
      pkgComponentsTitle: '🧩 components',
      pkgComponentsDesc: 'React 18 기반의 고도화된 UI 컴포넌트 세트. Button, Card, Modal, Input, Navigation 제공.',
      pkgAiTitle: '🤖 AI Agent Architecture',
      pkgAiDesc: 'Antigravity 및 Claude/Cursor 에이전트가 asharyu 미학과 토큰을 100% 준수하여 자동 개발할 수 있는 Rule & Skill 내장.',
    },
    tokensPage: {
      title: '디자인 토큰 사양 (Token Specs)',
      subtitle: '색상, 여백, 곡률, 타이포그래피, 묵선, 농담 엘리베이션, 모션, Z-인덱스에 이르는 전체 디자인 토큰 명세입니다.',
      searchPlaceholder: '토큰 이름 또는 변수명을 검색하세요 (예: action, void, sharp)...',
      tabAll: '전체 토큰',
      tabColors: '색상 (Colors)',
      tabSpacing: '여백 (Spacing)',
      tabRadius: '곡률 (Radius)',
      tabTypography: '서체 (Typography)',
      tabStroke: '묵선 (Stroke)',
      tabElevation: '농담 (Elevation)',
      tabMotion: '모션 (Motion)',
      tabZIndex: 'Z-인덱스 (Z-Index)',
      copiedToast: '✓ 토큰 변수 복사 완료',
      colorSemanticTitle: '오행 시맨틱 색상 (Wu Xing)',
      colorSemanticDesc: '동양의 오행과 전통 안료에서 유래한 주요 기능별 시맨틱 컬러 토큰입니다.',
      colorScaleTitle: '먹색 및 오행 농담 스케일',
      colorScaleDesc: '담채에서 심묵에 이르는 농담의 연속적인 스펙트럼 스케일입니다.',
      spacingTitle: '한지 여백 시스템 (Spacing)',
      spacingDesc: '4px 단위 배수와 시그니처 24px void 여백을 기본 축으로 삼아 화면에 시각적 호흡을 부여합니다.',
      radiusTitle: '처마선 곡률 시스템 (Border Radius)',
      radiusDesc: '한국 전통 기와 처마선의 유려한 곡률을 본뜬 섬세한 반경 토큰입니다.',
      typographyTitle: '타이포그래피 시스템 (Typography)',
      typographyDesc: '현대 고딕의 높은 가독성과 전통 붓글씨 명조의 정취를 결합한 서체 시스템입니다.',
      strokeTitle: '0.5px 예리한 묵선 시스템 (Stroke)',
      strokeDesc: '0.5px 초정밀 묵선과 은은한 먹 번짐(Bleed) 효과를 정의합니다.',
      elevationTitle: '농담(濃淡) 엘리베이션 시스템 (Shadows)',
      elevationDesc: '담묵, 중묵, 농묵, 극묵 4단계의 깊이감으로 자연스러운 공간을 형성합니다.',
      motionTitle: '기운생동 모션 시스템 (Motion)',
      motionDesc: '붓끝의 율동감과 상생의 흐름을 반영한 인터랙션 가감속 곡선입니다.',
      zIndexTitle: '위계별 Z-인덱스 시스템 (Layering)',
      zIndexDesc: '드롭다운, 툴팁, 드로어, 모달 등의 명확한 시각적 계층 순서를 보장합니다.',
    },
    integrationPage: {
      badge: 'DEV & DESIGN SYNC',
      title: '피그마 & AI 에이전트 연동',
      subtitle: '피그마 W3C DTCG 디자인 토큰과 AI 코딩 에이전트(Antigravity / Cursor) 간의 완벽한 자동 동기화 워크플로우를 제공합니다.',
      figmaTokensTitle: '🎨 W3C DTCG 표준 피그마 토큰',
      figmaTokensDesc: 'Figma Tokens Studio 및 Token Transformer와 100% 호환되는 표준 JSON 토큰 세트입니다.',
      figmaVariablesTitle: '📐 피그마 변수 (Variables) 익스포트',
      figmaVariablesDesc: '라이트 모드와 다크 모드가 분리된 네이티브 피그마 변수 JSON을 즉시 가져올 수 있습니다.',
      aiAgentsTitle: '🤖 AI 에이전트 룰 & 스킬 탑재',
      aiAgentsDesc: 'asharyu-design-token (v2.1.1+) 패키지 내에 Google Antigravity, Cursor, Claude Code를 위한 공식 스킬과 룰이 탑재되어 배포됩니다.',
      aiCard1Title: '1. 패키지 설치 & 스킬 추출',
      aiCard1Desc: 'pnpm/npm으로 토큰 패키지를 설치하면 skills/ 및 rules/ 폴더가 동봉되어 프로젝트의 .agents/ 폴더에 바로 복사할 수 있습니다.',
      aiCard2Title: '2. Antigravity 포터블 스킬 (.skill)',
      aiCard2Desc: 'IDE 내 Agent Skill Manager 또는 CLI에서 원클릭으로 불러올 수 있는 asharyu-design-system.skill 번들을 제공합니다.',
      aiCard3Title: '3. Cursor / Claude Code / Copilot 연동',
      aiCard3Desc: '.cursorrules 또는 프로젝트 가이드에 내장된 SKILL.md 및 rules/asharyu-design-system.md 경로를 지정합니다.',
      aiCard4Title: '4. 컴포넌트 생성 실전 프롬프트',
      aiCard4Desc: '0.5px 묵선, 한지 여백(void), 농담 그림자, 오행 시맨틱 색상 원칙을 준수하는 표준 프롬프트 패턴입니다.',
      aiChecklistTitle: '✨ AI 에이전트 생성 품질 검증 체크리스트',
      aiChecklist1: '0.5px 예리한 묵선 (--asharyu-stroke-weight-sharp)으로 정보의 경계를 명확히 구분했는가?',
      aiChecklist2: '임의의 픽셀 대신 한지의 숨구멍 여백 (--asharyu-spacing-void)을 준수했는가?',
      aiChecklist3: '인위적인 그림자 대신 수묵의 농담 (--asharyu-elevation-dam-muk / jung-muk / nong-muk)을 적용했는가?',
      aiChecklist4: '오행 시맨틱 원칙(목=Action, 화=Danger, 토=Surface, 금=Border, 수=Info)을 준수했는가?',
      aiChecklist5: '상생 모션 커브 (--asharyu-motion-ki-un-gentle / transition-flow-sang-saeng)를 사용했는가?',
      workflowTitle: '🔄 자동화된 빌드 & 싱크 파이프라인',
      workflowDesc: '단 한 번의 빌드 명령어로 CSS 변수, W3C 토큰, 피그마 변수 파일이 동시에 생성됩니다.',
      cliTitle: '💻 개발자 터미널 명령어',
      cliDesc: '토큰 빌드, WCAG 접근성 검증 테스트, 모노레포 전체 빌드 명령어를 확인하세요.',
      copy: '복사',
      copied: '✓ 복사됨',
    },
    foundations: {
      badge: 'FOUNDATION SPEC',
      typographyTitle: '타이포그래피 (Typography)',
      typographySubtitle: '시스템의 목소리를 담아 정보의 계층과 예리한 획의 미학을 전달합니다. 심연의 묵빛(陰)을 기본으로 하여 명확한 존재감을 부여합니다.',
      typographyDemoTitle: '🔤 서체 위계(Hierarchy) 라이브 데모',
      typographyDemoDesc: '동양의 세리프 미학과 현대적인 고딕(Sans)이 조화를 이루는 위계 체계입니다.',
      dividerTitle: '디바이더 (Divider)',
      dividerSubtitle: '한지의 여백을 분할하는 0.5px 예리한 묵선 구분선입니다. 담묵, 중묵, 농묵의 3단계 농담 표현을 지원합니다.',
      dividerDemoTitle: '📏 묵선 구분선 라이브 데모',
      dividerDemoDesc: '농담(濃淡)의 차이와 가운데 라벨 정렬을 확인해보세요.',
      surfaceTitle: '서피스 (Surface)',
      surfaceSubtitle: '토(土)의 기운을 담아 요소들이 조화롭게 머무를 수 있는 대지를 제공합니다. 정보의 배경이 되어 안정감을 부여하고 시각적 계층을 형성합니다.',
      surfaceDemoTitle: '🏞️ 한지 대지 서피스 라이브 데모',
      surfaceDemoDesc: '농담의 깊이와 번짐(Bleed), 0.5px 예리한 묵선 필압(Pressure)을 조합해보세요.',
      boxTitle: '박스 (Box)',
      boxSubtitle: '모든 정보의 근간이 되는 한지와 같은 컨테이너입니다. 양(陽)의 여백을 관리하며 정보가 숨 쉴 수 있는 공간을 제공합니다.',
      boxDemoTitle: '📦 한지 여백 컨테이너 라이브 데모',
      boxDemoDesc: '여백(Void)과 필압(Pressure)을 조합하여 유연하게 레이아웃을 구성합니다.',
    },
    componentShowcase: {
      badge: 'COMPONENTS SHOWCASE',
      interactiveDemo: '인터랙티브 데모 (Interactive Preview)',
      propsTitle: '컴포넌트 속성 (Props & API)',
      codeSnippet: '사용 예시 코드 (Code Snippet)',
      copy: '복사',
      copied: '✓ 복사됨',
      thProperty: '속성명 (Property)',
      thType: '타입 (Type)',
      thDefault: '기본값 (Default)',
      thDescription: '설명 (Description)',
      sectionVariants: '🎨 시맨틱 & 오행(五行) 변형 데모',
      sectionVariantsDesc: 'Spec 메타 규격을 직접 구현한 실제 컴포넌트입니다.',
      sectionSizes: '📏 규격(Sizes) 및 필압(Pressure) / 번짐(Bleed)',
      sectionSizesDesc: '수묵화의 굵기감(필압), 번짐(Bleed), 그리고 부드러운 둥근 모서리 옵션을 지원합니다.',
      sectionCode: '💻 3대 런타임 코드 스펙 비교',
      sectionCodeDesc: '동일한 Spec을 기반으로 React, W3C Custom Element, 그리고 메타 Spec 코드를 선택하여 확인하세요.',
      sectionProps: '📋 컴포넌트 스펙 규격 (Props & Events)',
      sectionPropsDesc: 'TypeScript 인터페이스와 발송되는 CustomEvent 명세입니다.',
      sectionAesthetics: '🖋️ Ink Wash Aesthetics',
      aestheticStrokeTitle: '0.5px 예리한 묵선 (Sharp Stroke)',
      aestheticStrokeDesc: '모든 컴포넌트는 --asharyu-stroke-weight-sharp(0.5px)의 정교한 묵선으로 둘러싸여 화면에서 맑고 명확한 경계를 부여합니다.',
      aestheticMotionTitle: '기운생동 모션 (Flow Motion)',
      aestheticMotionDesc: '호버 및 액티브 시 --asharyu-interaction-flow-sang-saeng 곡선을 통해 붓끝이 닿았다 떨어지는 유려한 물리적 전이를 제공합니다.',
      tabReact: 'React',
      tabWebComponent: 'Web Component',
      tabSpec: 'ComponentSpec',
      buttonTitle: '버튼 컴포넌트 (Button)',
      buttonSubtitle: '0.5px 예리한 묵선 경계와 마우스 호버 시 피어나는 은은한 먹 번짐 효과를 담은 기본 인터랙션 컴포넌트입니다.',
      cardTitle: '카드 표면 컴포넌트 (Card)',
      cardSubtitle: '한지의 담황색 표면 질감과 농담의 입체적 깊이감을 구현한 컨테이너 컴포넌트입니다.',
      modalTitle: '모달 대화상자 (Modal)',
      modalSubtitle: '깊은 묵색 배경 블러와 상생의 부드러운 전환 효과를 지원하는 접근성 준수 레이어 컴포넌트입니다.',
      inputTitle: '입력필드 컴포넌트 (Input)',
      inputSubtitle: '0.5px 묵선 테두리와 포커스 시 은은한 담청색 번짐 효과를 제공하는 폼 입력 컴포넌트입니다.',
      navTitle: '네비게이션 컴포넌트 (Navigation)',
      navSubtitle: '명확한 정보 위계와 반응형 모바일 축소를 완벽히 지원하는 글로벌 헤더 및 사이드바입니다.',
      badgeTitle: '배지 컴포넌트 (Badge)',
      badgeSubtitle: '오행(五行)과 모노스페이스 타이포그래피, 0.5px 묵선으로 신속한 상태와 범주를 표기하는 컴포넌트입니다.',
      tagTitle: '태그 컴포넌트 (Tag)',
      tagSubtitle: '키워드 분류와 선택적 필터링을 지원하는 상호작용형 한지 태그 컴포넌트입니다.',
      avatarTitle: '아바타 컴포넌트 (Avatar)',
      avatarSubtitle: '전통 인장(印章)의 미학을 담아 사용자 프로필과 상태를 우아하게 표현합니다.',
      accordionTitle: '아코디언 컴포넌트 (Accordion)',
      accordionSubtitle: '두루마리를 펼치듯 점진적으로 상세 정보를 드러내는 기운생동 접이식 컴포넌트입니다.',
      checkboxTitle: '체크박스 컴포넌트 (Checkbox)',
      checkboxSubtitle: '먹으로 획을 긋듯 분명한 선택 의사를 표현하는 인장형 체크박스 컴포넌트입니다.',
      radioTitle: '라디오 컴포넌트 (Radio)',
      radioSubtitle: '태극(太極)의 조화로운 원형으로 단일 항목 선택을 단호하게 전달하는 컴포넌트입니다.',
      switchTitle: '스위치 컴포넌트 (Switch)',
      switchSubtitle: '음(陰)과 양(陽)의 전이를 유려한 토글 모션으로 시각화한 상태 전환 컴포넌트입니다.',
      selectTitle: '셀렉트 컴포넌트 (Select)',
      selectSubtitle: '수묵의 깊이 있는 그림자와 정갈한 여백으로 옵션을 선택하는 드롭다운 컴포넌트입니다.',
      sliderTitle: '슬라이더 컴포넌트 (Slider)',
      sliderSubtitle: '붓을 미끄러뜨리듯 연속적인 수치 범위를 직관적으로 조절하는 컴포넌트입니다.',
      textareaTitle: '텍스트에어리어 컴포넌트 (Textarea)',
      textareaSubtitle: '긴 글을 정갈하게 담아내는 한지 질감의 다행 텍스트 입력 영역 컴포넌트입니다.',
      textfieldTitle: '텍스트필드 컴포넌트 (TextField)',
      textfieldSubtitle: '레이블, 헬퍼 텍스트, 글자 수 카운터가 통합된 고기능 텍스트 입력 컴포넌트입니다.',
      toastTitle: '토스트 컴포넌트 (Toast)',
      toastSubtitle: '화면 한 켠에 먹물이 번지듯 부드럽게 나타나 신속한 피드백을 전달하는 토스트 알림입니다.',
      loadingTitle: '로딩 컴포넌트 (Loading)',
      loadingSubtitle: '기운생동의 회전과 태극의 순환을 형상화한 유려한 로딩 인디케이터 컴포넌트입니다.',
      progressTitle: '프로그레스 컴포넌트 (Progress)',
      progressSubtitle: '붓끝이 지나간 궤적처럼 작업의 진행률을 직관적으로 시각화하는 진척도 표시 컴포넌트입니다.',
      tooltipTitle: '툴팁 컴포넌트 (Tooltip)',
      tooltipSubtitle: '요소 위에 붓끝이 닿을 때 부드러운 농담 그림자와 함께 보조 설명을 드러내는 컴포넌트입니다.',
      popoverTitle: '팝오버 컴포넌트 (Popover)',
      popoverSubtitle: '상호작용 가능한 풍부한 콘텐츠를 플로팅 카드로 정갈하게 띄워주는 컴포넌트입니다.',
      alertTitle: '알림 카드 컴포넌트 (Alert)',
      alertSubtitle: '좌측 굵은 묵선과 오행의 색채로 중요한 안내 및 피드백을 전달하는 컴포넌트입니다.',
      fieldTitle: '필드 폼 래퍼 (Field)',
      fieldSubtitle: '라벨, 입력 제어기, 유효성 검증 메시지를 통일된 여백으로 감싸는 폼 필드 래퍼입니다.',
      openModalBtn: '데모 모달 열기',
      closeModalBtn: '닫기',
      modalSampleTitle: '수묵의 조화 확인',
      modalSampleText: '아샤류 디자인 시스템의 은은한 배경 블러와 담묵 엘리베이션이 적용된 모달 창입니다.',
      confirmBtn: '확인',
      cancelBtn: '취소',
      primaryVariant: '기본형 (목/Wood)',
      secondaryVariant: '표면형 (토/Surface)',
      dangerVariant: '위험형 (화/Fire)',
      ghostVariant: '고스트형 (금/Border)',
      sizeSmall: '작게 (Small)',
      sizeMedium: '보통 (Medium)',
      sizeLarge: '크게 (Large)',
      stateDefault: '기본 상태',
      stateDisabled: '비활성화 상태',
      stateLoading: '로딩 상태',
    },
  },
  'zh-TW': {
    nav: {
      home: '首頁',
      overview: '文檔總覽',
      philosophy: '哲學與美學原則',
      tokens: '設計標記規範',
      figmaAi: 'Figma 與 AI 代理串接',
      button: '按鈕 (Button)',
      card: '卡片表面 (Card)',
      modal: '彈窗對話框 (Modal)',
      input: '輸入框 (Input)',
      navigation: '導航欄 (Navigation)',
      badge: '標籤徽章 (Badge)',
      tag: '關鍵字標籤 (Tag)',
      loading: '加載動效 (Loading)',
      alert: '提示反饋 (Alert)',
      avatar: '印章頭像 (Avatar)',
      accordion: '折疊卷軸 (Accordion)',
      checkbox: '複選框 (Checkbox)',
      radio: '單選墨心 (Radio)',
      switch: '陰陽開關 (Switch)',
      select: '下拉選單 (Select)',
      slider: '水墨滑塊 (Slider)',
      textarea: '多行文本 (Textarea)',
      textfield: '表單輸入 (TextField)',
      toast: '輕量提示 (Toast)',
      progress: '進度指針 (Progress)',
      tooltip: '小字註釋 (Tooltip)',
      popover: '彈出面板 (Popover)',
      divider: '水墨分割 (Divider)',
      typography: '書法字體 (Typography)',
      surface: '表面 (大地)',
      box: '盒子 (容器)',
      field: '欄位 (輸入表單)',
      groupOverview: '總覽',
      groupFoundation: '基礎規範',
      groupComponents: '組件庫',
      skipLink: '跳至主要內容',
      themeToggleLight: '切換至暗黑墨色(陰)模式',
      themeToggleDark: '切換至明亮宣紙(陽)模式',
      menuOpen: '打開選單',
      menuClose: '關閉選單',
      systemTitle: '雅使流設計系統',
    },
    hero: {
      mainTitle: '雅使流 (Asharyu) 設計系統: ',
      mainTitleHighlight: '哲學級精準度',
      subTitle: '東方古典哲學與現代數位精準度之和諧共生',
      exploreBtn: '瀏覽文檔 →',
      tokenSpecBtn: '查看標記規範',
      yinyangTitle: '陰陽: 光影與秩序',
      yinyangDesc: '宣紙米白（陽）與沉靜深墨（陰）之對比，構築淺色與深色模式之本質視圖秩序。',
      wuxingTitle: '五行: 五大功能角色',
      wuxingDesc: '將木（行動）、火（警示）、土（表面）、金（邊界）、水（資訊）精準映射至界面角色。',
      strokeTitle: '筆墨: 0.5px 銳線與暈染',
      strokeDesc: '以0.5px極細墨線搭配宣紙滲透暈染，賦予數位螢幕溫潤的人文氣息。',
      kiunTitle: '氣韻生動: 相生與相剋律動',
      kiunDesc: '將相生順應之流動與相剋審度之張力，轉化為微交互的時間節奏與曲線。',
      orbitWood: '木 • 行動觸發',
      orbitFire: '火 • 警示危險',
      orbitEarth: '土 • 宣紙表面',
      orbitMetal: '金 • 精準邊界',
      orbitWater: '水 • 核心資訊',
    },
    sangsaeng: {
      title: '相生(相生)之氣韻循環',
      subtitle: '木生火、火生土、土生金、金生水、水生木之生生不息自然循環與制衡。',
      srDescription: '展示五行相生軌道與相剋墨線控制結構之動畫示意圖。',
      wood: '木',
      fire: '火',
      earth: '土',
      metal: '金',
      water: '水',
    },
    concept: {
      tag: 'Color System',
      title: '五行正色與五間色調色盤',
      subtitle: '點擊色卡即可複製對應之 CSS 變數名稱至剪貼簿。',
      copied: '✓ 已複製',
      clickToCopy: '點擊或按 Enter 鍵複製 CSS 變數名稱',
      roles: {
        wood: '主要觸發 (Primary Action)',
        fire: '警告危險 (Danger / Alert)',
        earth: '底層宣紙 (Surface)',
        metal: '0.5px 墨線 (Border)',
        water: '內文深墨 (Text / Info)',
        nok: '確認成功 (Success)',
        hong: '懸停預警 (Alert-Hover)',
        byeok: '焦點光暈 (Focus Glow)',
        yuhwang: '次級底面 (Sub-Surface)',
        ja: '資訊活躍 (Info-Active)',
      },
    },
    about: {
      tag: 'Design Philosophy',
      title: '水墨淡彩四大核心美學原則',
      subtitle: '摒棄繁複的人工裝飾，構建人、資訊與空間自然呼吸的和諧視覺秩序。',
      p1Badge: '原則 01 • 筆鋒',
      p1Title: '0.5px 銳角墨線 (Sharpness)',
      p1Desc: '以0.5px鋒利墨線(--asharyu-stroke-weight-sharp)呈現筆尖觸紙之剎那，精確劃分界面資訊。',
      p2Badge: '原則 02 • 留白',
      p2Title: '宣紙之餘白 (Void, 24px)',
      p2Desc: '虛空非匱乏，乃涵容萬物之契機。以24px留白為基礎消除視覺壓迫。',
      p3Badge: '原則 03 • 濃淡',
      p3Title: '墨色之濃淡 (Nong-dam Elevation)',
      p3Desc: '淡墨、中墨、濃墨、極墨四級深度，如墨溶於水，營造靜謐立體的空間感。',
      p4Badge: '原則 04 • 氣韻',
      p4Title: '氣韻生動 (Ki-un Flow Motion)',
      p4Desc: '相生順暢之連貫動態與懸停時暈染擴散之美感，帶來生動自然的交互體驗。',
    },
    usage: {
      tag: 'Quick Installation',
      title: '即刻引入專案',
      subtitle: '透過套件管理器安裝，並在全域導入標準 CSS 變數。',
      copy: '複製',
      copied: '✓ 已複製',
      step1Comment: '# 1. 安裝設計標記套件',
      step2Comment: '# 2. 導入全域 CSS 樣式及變數',
    },
    footer: {
      copyright: '© 2026 Asharyu Design System • 陰陽五行與水墨美學',
    },
    aboutPage: {
      tag: 'Philosophy & Foundations',
      heroTitle: '雅使流 : 東方水墨美學哲學',
      heroSubtitle: '自然秩序與當代數位精準度之交融',
      heroDesc: '雅使流將數千年東方陰陽五行智慧與水墨淡彩藝術，融合於現代前端軟體架構，為數位產品注入兼具理性與詩意的秩序。',
      coreTitle: '四大核心美學支柱',
      coreDesc: '超越單純的視覺樣式，定義雅使流獨樹一幟之美學規範。',
      yinYangTitle: '☯️ 陰陽之道 (Yin & Yang)',
      yinYangText: '宣紙米白（陽）與深淵沉墨（陰）之對照，賦予深淺模式最自然深邃的視覺可讀性與寧靜感。',
      strokeTitle: '🖌️ 水墨筆致與 0.5px 細線',
      strokeText: '0.5px 纖細墨線奠定結構之嚴謹，柔和暈染則化解數位螢幕之冰冷。',
      voidTitle: '📜 宣紙餘白之美 (Void)',
      voidText: '以 24px 留白為基軸，摒棄冗餘裝飾，讓資訊與使用者共同舒暢呼吸。',
      nongdamTitle: '🌫️ 濃淡之層次 (Nong-dam)',
      nongdamText: '以淡墨、中墨、濃墨四重層次取代生硬陰影，如水墨滲透紙背般自然溫和。',
      kiunTitle: '🌊 氣韻生動 (Ki-un Motion)',
      kiunText: '順應相生循環之微交互曲線，兼具迅捷響應與行雲流水之舒緩收尾。',
      wuxingTitle: '五行語義色彩體系',
      wuxingDesc: '五大傳統元素精確對應介面核心角色。',
      wuxingWood: '木 (木, 淡青色)',
      wuxingWoodDesc: '象徵蓬勃生機，負責主要觸發行為 (Primary Action)。',
      wuxingFire: '火 (火, 軟朱紅)',
      wuxingFireDesc: '象徵熱烈與戒備，負責危險警告與破壞性操作 (Danger / Alert)。',
      wuxingEarth: '土 (土, 宣紙淡黃)',
      wuxingEarthDesc: '如大地承載萬物，構成卡片與底層介面 (Surface)。',
      wuxingMetal: '金 (金, 銀白雪色)',
      wuxingMetalDesc: '象徵決斷與堅定，擔任劃分資訊之 0.5px 邊界 (Border)。',
      wuxingWater: '水 (水, 深墨玄黑)',
      wuxingWaterDesc: '象徵智慧與深邃，確保文字最高清晰度與導航秩序 (Text / Info)。',
    },
    docsOverview: {
      badge: 'SYSTEM v2.1.0 • WCAG 2.1 AAA',
      title: '雅使流設計系統文檔總覽',
      subtitle: '融入陰陽五行與水墨淡彩美學的現代設計系統。具備 0.5px 銳利墨線、宣紙留白、濃淡光影與氣韻動態。',
      viewTokensBtn: '瀏覽設計標記 →',
      integrationBtn: 'Figma 與 AI 代理串接',
      componentsBtn: '組件庫展示',
      principlesTitle: '🏛️ 四大核心美學原則',
      principlesDesc: '雅使流不僅是 UI 工具集，更將東方自然哲學與水墨技法再現於現代數位產品。',
      wuxingTitle: '☯️ 五行語義色彩體系',
      wuxingDesc: '將五行正色與傳統間色轉化為符合 WCAG AAA 標準的 UI 語義角色。',
      colElement: '五行元素',
      colColor: '傳統正色',
      colRole: '語義角色',
      colVar: 'CSS 變數',
      colWcag: '對比度標準',
      quickStartTitle: '⚡ 快速上手 (Quick Start)',
      quickStartDesc: 'asharyu-design-token 相容於 React、Vue、Svelte、Vanilla JS 等所有前端環境。',
      step1Title: '1. 安裝套件',
      step2Title: '2. 導入 CSS 與標記',
      step3Title: '3. 應用樣式變數',
      copy: '複製',
      copied: '✓ 已複製',
      packagesTitle: '📦 單一儲存庫 (Monorepo) 套件構成',
      pkgTokenTitle: '🎨 asharyu-design-token',
      pkgTokenDesc: '標記核心。編譯生成 CSS 變數、W3C DTCG Figma JSON 及 Figma 原生變數檔案。',
      pkgComponentsTitle: '🧩 components',
      pkgComponentsDesc: '基於 React 18 與 Emotion 的高階組件庫，包含 Button、Card、Modal、Input 等。',
      pkgAiTitle: '🤖 AI Agent 架構',
      pkgAiDesc: '專為 Google Antigravity 及 Cursor 設計的規範與技能，防止樣式偏離。',
    },
    tokensPage: {
      title: '設計標記規範清單',
      subtitle: '涵蓋色彩、間距、圓角、字體、筆墨邊界、濃淡陰影、動態與階層之完整標記規範。',
      searchPlaceholder: '搜尋標記名稱或變數 (例如: action, void, sharp)...',
      tabAll: '全部標記',
      tabColors: '色彩 (Colors)',
      tabSpacing: '留白間距 (Spacing)',
      tabRadius: '圓角弧度 (Radius)',
      tabTypography: '字體排印 (Typography)',
      tabStroke: '筆墨線條 (Stroke)',
      tabElevation: '濃淡陰影 (Elevation)',
      tabMotion: '動態曲線 (Motion)',
      tabZIndex: '圖層層級 (Z-Index)',
      copiedToast: '✓ 標記變數複製成功',
      colorSemanticTitle: '五行語義色彩',
      colorSemanticDesc: '取材於五行與東方傳統礦物顏料之核心功能色彩。',
      colorScaleTitle: '墨色濃淡階梯',
      colorScaleDesc: '由淡墨至深墨之連續色階光譜。',
      spacingTitle: '宣紙留白系統',
      spacingDesc: '以 4px 倍數與 24px void 特徵留白構建具呼吸感之間距。',
      radiusTitle: '飛簷曲線圓角',
      radiusDesc: '借鏡古典飛簷之優雅弧度。',
      typographyTitle: '文字字體系統',
      typographyDesc: '結合現代黑體易讀性與書法楷宋之韻致。',
      strokeTitle: '0.5px 墨線系統',
      strokeDesc: '0.5px 極致精密線條與自然暈染。',
      elevationTitle: '濃淡層次光影',
      elevationDesc: '四階水墨滲透層次取代僵硬的人工投影。',
      motionTitle: '氣韻生動動態',
      motionDesc: '行雲流水般之相生自然減速動態。',
      zIndexTitle: '深度分層秩序',
      zIndexDesc: '規範彈窗、浮層、提示之嚴格疊加順序。',
    },
    integrationPage: {
      badge: 'DEV & DESIGN SYNC',
      title: 'Figma 與 AI 代理串接',
      subtitle: '實現 Figma W3C DTCG 設計標記與 AI 編程代理之間的無縫雙向同步。',
      figmaTokensTitle: '🎨 W3C DTCG 標準標記',
      figmaTokensDesc: '與 Tokens Studio 完全相容的標準 JSON 設計標記。',
      figmaVariablesTitle: '📐 Figma Variables 導出',
      figmaVariablesDesc: '可直接導入 Figma 之多模式原生變數 JSON 格式。',
      aiAgentsTitle: '🤖 AI 代理規範與技能',
      aiAgentsDesc: 'asharyu-design-token (v2.1.1+) 套件已內建 Google Antigravity、Cursor 與 Claude Code 專屬規範與技能，防範樣式漂移。',
      aiCard1Title: '1. 套件安裝與技能提取',
      aiCard1Desc: '透過 npm/pnpm 安裝後，即可將內建之 skills/ 與 rules/ 目錄複製至專案的 .agents/ 目錄。',
      aiCard2Title: '2. Antigravity 可攜式技能包 (.skill)',
      aiCard2Desc: '提供可於 IDE Agent Skill Manager 直接一鍵匯入的 asharyu-design-system.skill 壓縮封裝包。',
      aiCard3Title: '3. Cursor / Claude Code / Copilot 串接',
      aiCard3Desc: '在 .cursorrules 或系統 Prompt 中直接引用內建的 SKILL.md 與 rules/asharyu-design-system.md。',
      aiCard4Title: '4. 組件生成實戰 Prompt',
      aiCard4Desc: '規範 0.5px 墨線、宣紙留白、濃淡光影與五行語義色彩之標準 Prompt 範本。',
      aiChecklistTitle: '✨ AI 代理代碼品質檢核清單',
      aiChecklist1: '是否使用 0.5px 銳利墨線 (--asharyu-stroke-weight-sharp) 清晰劃分邊界？',
      aiChecklist2: '是否以宣紙留白 (--asharyu-spacing-void) 取代任意像素留白？',
      aiChecklist3: '是否運用水墨濃淡 (--asharyu-elevation-dam-muk / jung-muk / nong-muk) 營造層次深度？',
      aiChecklist4: '是否遵守五行語義色彩（木=執行、火=危險、土=表面、金=邊框、水=資訊）？' ,
      aiChecklist5: '是否採用氣韻生動相生動態曲線 (--asharyu-interaction-flow-sang-saeng)？',
      workflowTitle: '🔄 自動化構建管道',
      workflowDesc: '一鍵編譯同步生成 CSS 變數、W3C 標記與 Figma 檔案。',
      cliTitle: '💻 終端命令指南',
      cliDesc: '執行標記構建、WCAG 對比度校驗與自動化測試。',
      copy: '複製',
      copied: '✓ 已複製',
    },
    foundations: {
      badge: 'FOUNDATION SPEC',
      typographyTitle: '書法字體 (Typography)',
      typographySubtitle: '傳遞明確的資訊階層與書法筆劃美學。以深沉墨色(陰)為基礎，賦予確切的存在感。',
      typographyDemoTitle: '🔤 字體階層即時展示',
      typographyDemoDesc: '融合東方襯線美學與現代無襯線清晰度的字體體系。',
      dividerTitle: '水墨分割 (Divider)',
      dividerSubtitle: '劃分宣紙留白的 0.5px 銳利墨線分隔線。支援淡墨、中墨、濃墨三段濃淡層次。',
      dividerDemoTitle: '📏 墨線分隔線即時展示',
      dividerDemoDesc: '體驗濃淡層次差異與文字標籤對齊。',
      surfaceTitle: '大地表面 (Surface)',
      surfaceSubtitle: '蘊含土之氣韻，為各組件提供和諧共處的大地基礎。作為資訊背景賦予安定感與層次。',
      surfaceDemoTitle: '🏞️ 宣紙大地表面即時展示',
      surfaceDemoDesc: '組合水墨濃淡、墨暈擴散與 0.5px 銳利筆壓。',
      boxTitle: '留白盒子 (Box)',
      boxSubtitle: '承載所有資訊的宣紙容器。調控陽之留白，賦予資訊呼吸的空間。',
      boxDemoTitle: '📦 宣紙留白容器即時展示',
      boxDemoDesc: '結合留白(Void)與筆壓(Pressure)靈活建構版面配置。',
    },
    componentShowcase: {
      badge: 'COMPONENTS SHOWCASE',
      interactiveDemo: '即時互動預覽 (Interactive Preview)',
      propsTitle: '組件屬性 (Props & API)',
      codeSnippet: '使用範例代碼 (Code Snippet)',
      copy: '複製',
      copied: '✓ 已複製',
      thProperty: '屬性 (Property)',
      thType: '類型 (Type)',
      thDefault: '預設值 (Default)',
      thDescription: '描述 (Description)',
      sectionVariants: '🎨 語意與五行變體展示',
      sectionVariantsDesc: '完整實作 Spec 統一標準規範的實際組件。',
      sectionSizes: '📏 規格 (Sizes) 與筆壓 (Pressure) / 墨暈 (Bleed)',
      sectionSizesDesc: '支援水墨筆壓厚度、墨暈擴散及圓角造型。',
      sectionCode: '💻 三大執行時期程式碼規格比較',
      sectionCodeDesc: '基於統一規格比較 React、W3C Custom Element 與 Meta Spec 程式碼。',
      sectionProps: '📋 組件規格 (Props & Events)',
      sectionPropsDesc: 'TypeScript 介面定義與派發的 CustomEvent 規格。',
      sectionAesthetics: '🖋️ 水墨淡彩美學原則',
      aestheticStrokeTitle: '0.5px 銳利墨線 (Sharp Stroke)',
      aestheticStrokeDesc: '所有組件均以 --asharyu-stroke-weight-sharp (0.5px) 精細墨線環繞，賦予清澈明確的視覺邊界。',
      aestheticMotionTitle: '氣韻生動動效 (Flow Motion)',
      aestheticMotionDesc: '懸停與點擊時透過 --asharyu-interaction-flow-sang-saeng 曲線呈現流暢自然的物理過渡。',
      tabReact: 'React',
      tabWebComponent: 'Web Component',
      tabSpec: 'ComponentSpec',
      buttonTitle: '按鈕組件 (Button)',
      buttonSubtitle: '具備 0.5px 銳利墨線與懸停墨色暈染光暈之核心交互組件。',
      cardTitle: '卡片表面組件 (Card)',
      cardSubtitle: '融入宣紙底色與淡墨立體層次之資訊容器。',
      modalTitle: '彈窗對話框 (Modal)',
      modalSubtitle: '沉浸式深墨背景模糊與相生平滑轉場之無障礙對話框。',
      inputTitle: '輸入框組件 (Input)',
      inputSubtitle: '0.5px 精確墨線邊界與聚焦淡青暈染之表單組件。',
      navTitle: '導航欄組件 (Navigation)',
      navSubtitle: '層級分明且具備完整行動端折疊支援之全域導航。',
      badgeTitle: '標籤徽章組件 (Badge)',
      badgeSubtitle: '以五行色彩、等寬字體與 0.5px 墨線快速標示狀態與分類的組件。',
      tagTitle: '標籤組件 (Tag)',
      tagSubtitle: '支援關鍵字分類與多選過濾的互動式宣紙標籤組件。',
      avatarTitle: '頭像組件 (Avatar)',
      avatarSubtitle: '融入傳統印章美學，優雅展現使用者個人資料與在線狀態。',
      accordionTitle: '折疊組件 (Accordion)',
      accordionSubtitle: '如展開畫卷般平滑呈現詳細資訊的氣韻生動折疊組件。',
      checkboxTitle: '複選框組件 (Checkbox)',
      checkboxSubtitle: '如印章落款般明確表達選取意向的複選框組件。',
      radioTitle: '單選組件 (Radio)',
      radioSubtitle: '以太極圓融意象呈現單一選項決策的單選按鈕組件。',
      switchTitle: '開關組件 (Switch)',
      switchSubtitle: '以流暢的切換動效視覺化陰陽轉換的狀態切換開關。',
      selectTitle: '下拉選單組件 (Select)',
      selectSubtitle: '結合水墨濃淡陰影與洗練留白的下拉選單組件。',
      sliderTitle: '滑動桿組件 (Slider)',
      sliderSubtitle: '如揮毫滑動般直觀調節連續數值範圍的滑動桿組件。',
      textareaTitle: '多行文本框組件 (Textarea)',
      textareaSubtitle: '承載長篇文章的宣紙質感多行文本輸入組件。',
      textfieldTitle: '複合輸入框組件 (TextField)',
      textfieldSubtitle: '整合標籤、提示文字與字數統計的高機能文本輸入組件。',
      toastTitle: '浮動提示組件 (Toast)',
      toastSubtitle: '如墨滴滲入紙張般自然浮現、迅速傳遞即時反饋的通知組件。',
      loadingTitle: '加載動效組件 (Loading)',
      loadingSubtitle: '象徵氣韻生動迴旋與太極循環的流暢加載指示器。',
      progressTitle: '進度指示組件 (Progress)',
      progressSubtitle: '如毛筆走筆軌跡般直觀呈現任務完成度的進度指示組件。',
      tooltipTitle: '提示氣泡組件 (Tooltip)',
      tooltipSubtitle: '懸停時伴隨輕柔水墨陰影浮現輔助說明的提示氣泡組件。',
      popoverTitle: '彈出面板組件 (Popover)',
      popoverSubtitle: '以俐落墨線懸浮卡片承載豐富互動內容的彈出層組件。',
      alertTitle: '提示卡片組件 (Alert)',
      alertSubtitle: '以左側鮮明墨線與五行色彩傳遞重要引導與反饋的提示組件。',
      fieldTitle: '表單欄位組件 (Field)',
      fieldSubtitle: '以統一間距封裝標籤、輸入控制項與驗證訊息的表單欄位封裝組件。',
      openModalBtn: '打開範例彈窗',
      closeModalBtn: '關閉彈窗',
      modalSampleTitle: '水墨和諧體驗',
      modalSampleText: '展示柔和背景模糊與淡墨陰影之雅使流彈窗風格。',
      confirmBtn: '確認操作',
      cancelBtn: '取消',
      primaryVariant: '主按鈕 (木/Wood)',
      secondaryVariant: '次按鈕 (土/Surface)',
      dangerVariant: '警示按鈕 (火/Fire)',
      ghostVariant: '邊框按鈕 (金/Border)',
      sizeSmall: '小 (Small)',
      sizeMedium: '中 (Medium)',
      sizeLarge: '大 (Large)',
      stateDefault: '預設狀態',
      stateDisabled: '禁用狀態',
      stateLoading: '加載狀態',
    },
  },
  ja: {
    nav: {
      home: 'ホーム',
      overview: 'ドキュメント概要',
      philosophy: '哲学と美学の原則',
      tokens: 'デザイントークン仕様',
      figmaAi: 'Figma & AI エージェント連携',
      button: 'ボタン (Button)',
      card: 'カード (Card)',
      modal: 'モーダル (Modal)',
      input: '入力フォーム (Input)',
      navigation: 'ナビゲーション (Navigation)',
      badge: 'バッジ (Badge)',
      tag: 'タグ (Tag)',
      loading: 'ローディング (Loading)',
      alert: 'アラート (Alert)',
      avatar: 'アバター (Avatar)',
      accordion: 'アコーディオン (Accordion)',
      checkbox: 'チェックボックス (Checkbox)',
      radio: 'ラジオボタン (Radio)',
      switch: 'スイッチ (Switch)',
      select: 'セレクト (Select)',
      slider: 'スライダー (Slider)',
      textarea: 'テキストエリア (Textarea)',
      textfield: 'テキストフィールド (TextField)',
      toast: 'トースト通知 (Toast)',
      progress: 'プログレス (Progress)',
      tooltip: 'ツールチップ (Tooltip)',
      popover: 'ポップオーバー (Popover)',
      divider: 'ディバイダー (Divider)',
      typography: 'タイポグラフィ (Typography)',
      surface: 'サーフェス (大地)',
      box: 'ボックス (コンテナ)',
      field: 'フィールド (入力フォーム)',
      groupOverview: '概要',
      groupFoundation: 'ファウンデーション',
      groupComponents: 'コンポーネント',
      skipLink: '本文へスキップ',
      themeToggleLight: '深い墨色(陰)モードへ切替',
      themeToggleDark: '明るい和紙(陽)モードへ切替',
      menuOpen: 'メニューを開く',
      menuClose: 'メニューを閉じる',
      systemTitle: '雅使流 デザインシステム',
    },
    hero: {
      mainTitle: '雅使流 (Asharyu) デザインシステム: ',
      mainTitleHighlight: '哲学的精密さ',
      subTitle: '東洋の伝統的調和と現代デジタルの精密さの共生',
      exploreBtn: 'ドキュメントを見る →',
      tokenSpecBtn: 'トークン仕様を確認',
      yinyangTitle: '陰陽: 光と影の調和',
      yinyangDesc: '和紙の生成り色（陽）と深淵な墨色（陰）の対比により、ライト／ダークモードの本質的な視覚秩序を確立します。',
      wuxingTitle: '五行: 5つの機能的役割',
      wuxingDesc: '木（行動）・火（危険）・土（基盤）・金（境界）・水（情報）をUIの役割に直接割り当てます。',
      strokeTitle: '筆墨: 0.5pxの鋭角線とにじみ',
      strokeDesc: '0.5pxのシャープな墨線と和紙に広がる柔らかなにじみ（Bleed）効果で、デジタル画面に温もりを宿します。',
      kiunTitle: '気韻生動: 相生と相剋の巡り',
      kiunDesc: '相生の柔らかな循環と相剋の節度ある調律を、マイクロインタラクションの緩急で可視化します。',
      orbitWood: '木 • アクション',
      orbitFire: '火 • 警告・危険',
      orbitEarth: '土 • 和紙表面',
      orbitMetal: '金 • 0.5px境界',
      orbitWater: '水 • 本文情報',
    },
    sangsaeng: {
      title: '相生(そうせい)の気の循環',
      subtitle: '五行（木・火・土・金・水）の自然な相生の巡りと相剋の相互作用を視覚的に表現します。',
      srDescription: '木生火、火生土、土生金、金生水、水生木へと連なる五行相生の循環と、相剋の制御構造を視覚化したダイアグラムです。',
      wood: '木',
      fire: '火',
      earth: '土',
      metal: '金',
      water: '水',
    },
    concept: {
      tag: 'Color System',
      title: '五行(五行) と 五間色(五間色) パレット',
      subtitle: '東洋の宇宙観を織りなす五大元素と状態変化を表す中間色をクリックしてCSS変数をコピーできます。',
      copied: '✓ コピー完了',
      clickToCopy: 'クリックまたはEnterキーでCSS変数名をコピー',
      roles: {
        wood: 'Action (主要アクション)',
        fire: 'Danger (警告/危険)',
        earth: 'Surface (和紙表面)',
        metal: 'Border (0.5px 境界線)',
        water: 'Text / Info (深墨テキスト)',
        nok: 'Success (成功確認)',
        hong: 'Alert-Hover (警告ホバー)',
        byeok: 'Focus (フォーカスにじみ)',
        yuhwang: 'Sub-Surface (補助サーフェス)',
        ja: 'Info-Active (アクティブ表示)',
      },
    },
    about: {
      tag: 'Design Philosophy',
      title: '4大 水墨美学の中核原則',
      subtitle: '人工的な装飾を排し、自然と人間、情報が最も心地よく息づく調和のとれた視覚秩序を築きます。',
      p1Badge: '原則 01 • 筆線',
      p1Title: '0.5px 鋭角墨線 (Sharpness)',
      p1Desc: '筆先が和紙に触れた瞬間の刃のような鋭さをデジタル境界線に昇華。野暮ったい1pxの代わりに0.5pxを採用します。',
      p2Badge: '原則 02 • 余白',
      p2Title: '和紙の余白 (Void, 24px)',
      p2Desc: '余白は単なる空虚ではなく、コンテンツが呼吸する空間です。24pxの余白を基準に視覚的疲労を低減します。',
      p3Badge: '原則 03 • 濃淡',
      p3Title: '濃淡の深み (Nong-dam Elevation)',
      p3Desc: '淡墨、中墨、濃墨。4段階のにじみによって静寂で立体的な空間の深みを生み出します。',
      p4Badge: '原則 04 • 動勢',
      p4Title: '気韻生動 (Ki-un Flow Motion)',
      p4Desc: '相生の柔らかなつながりとホバー時に広がる墨のにじみ効果で、息づくユーザー体験を提供します。',
    },
    usage: {
      tag: 'Quick Installation',
      title: 'プロジェクトを始める',
      subtitle: 'パッケージマネージャーでトークンを瞬時にインストールし、プロジェクトですぐに活用できます。',
      copy: 'コピー',
      copied: '✓ コピー完了',
      step1Comment: '# 1. デザイントークンパッケージのインストール',
      step2Comment: '# 2. CSS変数およびグローバルスタイルのインポート',
    },
    footer: {
      copyright: '© 2026 Asharyu Design System • 陰陽五行と水墨の美学',
    },
    aboutPage: {
      tag: 'Philosophy & Foundations',
      heroTitle: '雅使流 : 水墨美学の哲学',
      heroSubtitle: '東洋の自然秩序と現代デジタルの精密さの融和',
      heroDesc: '雅使流は、数千年培われた東洋の陰陽五行思想と水墨淡彩画の深い情緒を現代のソフトウェア工学と融合させ、調和のとれたデジタル体験を創出します。',
      coreTitle: '4大 中核美学の柱',
      coreDesc: '単なるスタイリングの枠を超え、雅使流独自の視覚的アイデンティティを確立する4原則です。',
      yinYangTitle: '☯️ 陰陽の調和 (Yin & Yang)',
      yinYangText: '和紙の柔らかな温もり（陽）と深淵な墨色（陰）の対比により、ライト／ダーク両モードで自然な可読性を保ちます。',
      strokeTitle: '🖌️ 水墨の筆致と 0.5px の墨線',
      strokeText: '研ぎ澄まされた0.5pxの墨線が明快な情報構造を築き、微かなにじみがデジタルの冷たさを和らげます。',
      voidTitle: '📜 和紙の余白美 (Void)',
      voidText: '24pxの余白を基本軸とし、無駄な装飾を排して情報と人間が穏やかに息づく空間を確保します。',
      nongdamTitle: '🌫️ 濃淡（のうたん）の深み',
      nongdamText: '淡墨、中墨、濃墨の4段階で水墨が和紙に染み渡る自然な立体感を表現し、過度な影のギラつきを防ぎます。',
      kiunTitle: '🌊 気韻生動 (Ki-un Motion)',
      kiunText: '筆先が紙の上を流れるような相生アニメーション曲線で、俊敏でありながら心地よい余韻を残します。',
      wuxingTitle: '五行セマンティック体系',
      wuxingDesc: '森羅万象を司る5元素を、UIの基幹セマンティック役割へと体系化しました。',
      wuxingWood: '木 (木, 淡青色)',
      wuxingWoodDesc: '生命力と伸びゆく勢いを表し、主アクション (Primary Action) を担当します。',
      wuxingFire: '火 (火, 軟朱色)',
      wuxingFireDesc: '熱量と警戒を表し、危険やエラー、重要アラート (Danger / Error) を担当します。',
      wuxingEarth: '土 (土, 和紙の淡黄色)',
      wuxingEarthDesc: '全てを包み込む大地のように、カードやベースサーフェス (Surface) を形成します。',
      wuxingMetal: '金 (金, 銀白色)',
      wuxingMetalDesc: '決断と節度を表し、情報を明快に区切る0.5pxの境界線 (Border) を担当します。',
      wuxingWater: '水 (水, 深墨色)',
      wuxingWaterDesc: '知恵と深淵を表し、最も鮮明なテキスト可読性とナビゲーション (Text / Info) を司ります。',
    },
    docsOverview: {
      badge: 'SYSTEM v2.1.0 • WCAG 2.1 AAA',
      title: '雅使流デザインシステム 概要',
      subtitle: '陰陽五行と水墨・淡彩の美学を取り入れた現代的デザインシステム。0.5px鋭角墨線、和紙の余白、濃淡の深み、気韻生動の動勢。',
      viewTokensBtn: 'デザイントークンを見る →',
      integrationBtn: 'Figma & AI連携',
      componentsBtn: 'コンポーネント展示',
      principlesTitle: '🏛️ 4大 中核美学原則',
      principlesDesc: '単なるUIライブラリにとどまらず、東洋の自然哲学と水墨画法をデジタルの世界に体現します。',
      wuxingTitle: '☯️ 五行セマンティック色彩体系',
      wuxingDesc: '五行の元素と伝統色を、WCAG AAA準拠のUI役割へと精密にマッピングしました。',
      colElement: '五行 (五行)',
      colColor: '固有色名',
      colRole: 'セマンティック役割',
      colVar: 'CSS変数名',
      colWcag: 'アクセシビリティ (WCAG)',
      quickStartTitle: '⚡ クイックスタート (Quick Start)',
      quickStartDesc: 'asharyu-design-token は React、Vue、Svelte、Vanilla JS などあらゆる環境に完全対応します。',
      step1Title: '1. パッケージ導入',
      step2Title: '2. CSS & トークンの読み込み',
      step3Title: '3. スタイル変数の適用',
      copy: 'コピー',
      copied: '✓ コピー完了',
      packagesTitle: '📦 モノレポ構成パッケージ',
      pkgTokenTitle: '🎨 asharyu-design-token',
      pkgTokenDesc: 'トークンの源泉。CSS変数、W3C DTCG Figma JSON、およびFigma変数JSONを生成。',
      pkgComponentsTitle: '🧩 components',
      pkgComponentsDesc: 'React 18ベースの高品質UIコンポーネント集。Button, Card, Modal, Input, Navigation等を完備。',
      pkgAiTitle: '🤖 AI Agent アーキテクチャ',
      pkgAiDesc: 'AntigravityおよびCursorエージェントが雅使流の美学を忠実に守って開発できるルールとスキルを内蔵。',
    },
    tokensPage: {
      title: 'デザイントークン仕様一覧',
      subtitle: '色彩、余白、角丸、タイポグラフィ、筆墨、濃淡影、モーション、Z-Indexの完全なトークン一覧です。',
      searchPlaceholder: 'トークン名や変数名を検索 (例: action, void, sharp)...',
      tabAll: 'すべて',
      tabColors: '色彩 (Colors)',
      tabSpacing: '余白 (Spacing)',
      tabRadius: '角丸 (Radius)',
      tabTypography: '書体 (Typography)',
      tabStroke: '筆墨 (Stroke)',
      tabElevation: '濃淡 (Elevation)',
      tabMotion: '動勢 (Motion)',
      tabZIndex: '深度 (Z-Index)',
      copiedToast: '✓ トークン変数をコピーしました',
      colorSemanticTitle: '五行セマンティック色彩',
      colorSemanticDesc: '五行思想と伝統顔料から抽出された機能的カラーセットです。',
      colorScaleTitle: '墨色・五行の濃淡スケール',
      colorScaleDesc: '淡墨から濃墨へと連続するグラデーション階調です。',
      spacingTitle: '和紙の余白システム',
      spacingDesc: '4px倍数と24px voidを基軸にした心地よい呼吸を生む余白体系です。',
      radiusTitle: '飛檐の角丸システム',
      radiusDesc: '伝統建築の屋根瓦の反りを思わせる優雅な曲線です。',
      typographyTitle: 'タイポグラフィ体系',
      typographyDesc: '現代ゴシックの視認性と筆文字明朝の趣きを融合した書体体系です。',
      strokeTitle: '0.5px 墨線システム',
      strokeDesc: '0.5px超高精度墨線と微かなにじみ効果を定義します。',
      elevationTitle: '濃淡エレベーション',
      elevationDesc: '4段階の水墨の深みで静謐な立体感を演出します。',
      motionTitle: '気韻生動モーション',
      motionDesc: '筆運びと相生の巡りを反映した自然なイージング曲線です。',
      zIndexTitle: '階層深度 Z-Index',
      zIndexDesc: 'モーダルやツールチップなどの明快な重なり順を定義します。',
    },
    integrationPage: {
      badge: 'DEV & DESIGN SYNC',
      title: 'Figma & AI エージェント連携',
      subtitle: 'Figma W3C DTCG デザイントークンと AI コーディングエージェントの双方向自動同期を実現します。',
      figmaTokensTitle: '🎨 W3C DTCG 標準トークン',
      figmaTokensDesc: 'Tokens Studio と完全互換の標準 JSON トークン仕様です。',
      figmaVariablesTitle: '📐 Figma Variables エクスポート',
      figmaVariablesDesc: 'ライト/ダークモード対応の Figma ネイティブ変数を直接インポート可能。',
      aiAgentsTitle: '🤖 AI Agent ルール & スキル',
      aiAgentsDesc: 'asharyu-design-token (v2.1.1+) には Google Antigravity、Cursor、Claude Code 向け公式スキルとルールが同梱されています。',
      aiCard1Title: '1. パッケージ導入 & スキル抽出',
      aiCard1Desc: 'npm/pnpm でインストール後、同梱された skills/ と rules/ をプロジェクトの .agents/ に直接コピー可能。',
      aiCard2Title: '2. Antigravity ポータブルスキル (.skill)',
      aiCard2Desc: 'IDE 内 Agent Skill Manager から直接ワンクリックでインポート可能な asharyu-design-system.skill を提供。',
      aiCard3Title: '3. Cursor / Claude Code / Copilot 連携',
      aiCard3Desc: '.cursorrules やプロンプト内で同梱の SKILL.md および rules/asharyu-design-system.md を直接参照。',
      aiCard4Title: '4. 実践コンポーネント生成プロンプト',
      aiCard4Desc: '0.5px 墨線、韓紙の余白(void)、濃淡シャドウ、五行セマンティックカラーを遵守する標準プロンプト。',
      aiChecklistTitle: '✨ AI Agent コード品質検証チェックリスト',
      aiChecklist1: '0.5px の鋭い墨線 (--asharyu-stroke-weight-sharp) で情報の境界を明確に区分しているか？',
      aiChecklist2: '任意ピクセルの代わりに韓紙の余白 (--asharyu-spacing-void) を遵守しているか？',
      aiChecklist3: '水墨の濃淡 (--asharyu-elevation-dam-muk / jung-muk / nong-muk) で自然な奥行きを表現しているか？',
      aiChecklist4: '五行セマンティック原則（木=Action、火=Danger、土=Surface、金=Border、水=Info）を満たしているか？',
      aiChecklist5: '相生モーションカーブ (--asharyu-interaction-flow-sang-saeng) を適用しているか？',
      workflowTitle: '🔄 自動ビルド & 同期フロー',
      workflowDesc: '単一のビルドコマンドで CSS、W3C JSON、Figma 変数が同時に生成されます。',
      cliTitle: '💻 開発用ターミナルコマンド',
      cliDesc: 'トークンのビルド、WCAG コントラスト検証、モノレポ全体のビルドを実行します。',
      copy: 'コピー',
      copied: '✓ コピー完了',
    },
    foundations: {
      badge: 'FOUNDATION SPEC',
      typographyTitle: 'タイポグラフィ (Typography)',
      typographySubtitle: '情報の階層と鋭い筆致の美学を伝えます。深淵の墨色（陰）を基本とし、明確な存在感を与えます。',
      typographyDemoTitle: '🔤 書体階層ライブデモ',
      typographyDemoDesc: '東洋のセリフ美学と現代的なゴシックの視認性が調和した階層体系です。',
      dividerTitle: 'ディバイダー (Divider)',
      dividerSubtitle: '和紙の余白を区切る 0.5px の鋭い墨線区切り線です。淡墨・中墨・濃墨の 3 段階の濃淡表現に対応します。',
      dividerDemoTitle: '📏 墨線区切り線ライブデモ',
      dividerDemoDesc: '濃淡の違いと中央ラベル配置をご確認ください。',
      surfaceTitle: '大地サーフェス (Surface)',
      surfaceSubtitle: '土の気を取り入れ、要素が調和して留まることのできる大地を提供します。情報の背景として安定感を与えます。',
      surfaceDemoTitle: '🏞️ 和紙大地サーフェスライブデモ',
      surfaceDemoDesc: '墨の濃淡、滲み効果、0.5px の鋭い筆圧を組み合わせてみてください。',
      boxTitle: '余白ボックス (Box)',
      boxSubtitle: 'すべての情報の根幹となる和紙のようなコンテナです。陽の余白を管理し、情報が呼吸する空間を提供します。',
      boxDemoTitle: '📦 和紙余白コンテナライブデモ',
      boxDemoDesc: '余白（Void）と筆圧（Pressure）を組み合わせて柔軟にレイアウトを構成します。',
    },
    componentShowcase: {
      badge: 'COMPONENTS SHOWCASE',
      interactiveDemo: 'インタラクティブ プレビュー (Interactive Preview)',
      propsTitle: 'コンポーネント仕様 (Props & API)',
      codeSnippet: 'コード使用例 (Code Snippet)',
      copy: 'コピー',
      copied: '✓ コピー完了',
      thProperty: 'プロパティ (Property)',
      thType: '型 (Type)',
      thDefault: '初期値 (Default)',
      thDescription: '説明 (Description)',
      sectionVariants: '🎨 セマンティック＆五行バリアントデモ',
      sectionVariantsDesc: '統一 Spec 規格を直接実装したコンポーネントです。',
      sectionSizes: '📏 サイズ、筆圧 (Pressure) と滲み (Bleed)',
      sectionSizesDesc: '筆圧の強弱、墨の滲み、角丸オプションに対応します。',
      sectionCode: '💻 3大ランタイムコードスペック比較',
      sectionCodeDesc: '統一仕様に基づく React、W3C Custom Element、Meta Spec コードを比較・確認できます。',
      sectionProps: '📋 コンポーネント仕様 (Props & Events)',
      sectionPropsDesc: 'TypeScript インターフェース定義と発火される CustomEvent 仕様です。',
      sectionAesthetics: '🖋️ 水墨淡彩の美学原則',
      aestheticStrokeTitle: '0.5px の鋭い墨線 (Sharp Stroke)',
      aestheticStrokeDesc: 'すべてのコンポーネントは --asharyu-stroke-weight-sharp (0.5px) の精巧な墨線で囲まれ、明確な境界を与えます。',
      aestheticMotionTitle: '気韻生動モーション (Flow Motion)',
      aestheticMotionDesc: 'ホバーやアクティブ時に --asharyu-interaction-flow-sang-saeng 曲線を通じて滑らかな物理的遷移を提供します。',
      tabReact: 'React',
      tabWebComponent: 'Web Component',
      tabSpec: 'ComponentSpec',
      buttonTitle: 'ボタン (Button)',
      buttonSubtitle: '0.5pxの墨線境界とホバー時に広がる墨のにじみ効果を備えた中核インタラクション部品です。',
      cardTitle: 'カード (Card)',
      cardSubtitle: '和紙の風合いと濃淡の深みを宿したコンテンツコンテナです。',
      modalTitle: 'モーダル (Modal)',
      modalSubtitle: '深墨ブラーと相生の柔らかな出現アニメーションを持つアクセシビリティ準拠ダイアログです。',
      inputTitle: '入力フォーム (Input)',
      inputSubtitle: '0.5px墨線とフォーカス時の淡青色グローを備えた入力コンポーネントです。',
      navTitle: 'ナビゲーション (Navigation)',
      navSubtitle: '明快な情報階層とモバイルレスポンシブを両立したグローバルナビゲーションです。',
      badgeTitle: 'バッジ (Badge)',
      badgeSubtitle: '五行カラー、等幅フォント、0.5px の墨線で迅速な状態とカテゴリを表示するコンポーネントです。',
      tagTitle: 'タグ (Tag)',
      tagSubtitle: 'キーワード分類と選択フィルタリングに対応したインタラクティブ和紙タグコンポーネントです。',
      avatarTitle: 'アバター (Avatar)',
      avatarSubtitle: '伝統的な印章の美学を取り入れ、ユーザープロファイルとステータスを優雅に表現します。',
      accordionTitle: 'アコーディオン (Accordion)',
      accordionSubtitle: '巻物を広げるように段階的に詳細情報を展開する気韻生動折りたたみコンポーネントです。',
      checkboxTitle: 'チェックボックス (Checkbox)',
      checkboxSubtitle: '墨で線を引くように明確な選択の意志を表現する印章風チェックボックスコンポーネントです。',
      radioTitle: 'ラジオボタン (Radio)',
      radioSubtitle: '太極の円満な円形により単一の選択を明確に伝えるラジオコンポーネントです。',
      switchTitle: 'スイッチ (Switch)',
      switchSubtitle: '陰と陽の転換を流麗なトグルモーションで視覚化した状態切り替えコンポーネントです。',
      selectTitle: 'セレクト (Select)',
      selectSubtitle: '水墨の深みのある影と整った余白で選択肢を提供するドロップダウンコンポーネントです。',
      sliderTitle: 'スライダー (Slider)',
      sliderSubtitle: '筆を滑らせるように連続的な数値を直感的に調整できるスライダーコンポーネントです。',
      textareaTitle: 'テキストエリア (Textarea)',
      textareaSubtitle: '長文を整然と収める和紙の質感を備えた複数行テキスト入力コンポーネントです。',
      textfieldTitle: 'テキストフィールド (TextField)',
      textfieldSubtitle: 'ラベル、ヘルパーテキスト、文字数カウンターが統合された高機能テキスト入力コンポーネントです。',
      toastTitle: 'トースト通知 (Toast)',
      toastSubtitle: '画面の片隅に墨が滲むように柔らかく現れ、迅速なフィードバックを伝えるトースト通知です。',
      loadingTitle: 'ローディング (Loading)',
      loadingSubtitle: '気韻生動の回転と太極の循環を形象化した優雅なローディングインジケーターです。',
      progressTitle: 'プログレス (Progress)',
      progressSubtitle: '筆の軌跡のように作業の進捗を直感的に可視化する進捗バーコンポーネントです。',
      tooltipTitle: 'ツールチップ (Tooltip)',
      tooltipSubtitle: '要素上にホバーした際、ほのかな墨の影とともに補助説明を浮かび上がらせるツールチップです。',
      popoverTitle: 'ポップオーバー (Popover)',
      popoverSubtitle: '対話可能なリッチコンテンツを整った墨線のフローティングカードで表示するポップオーバーです。',
      alertTitle: 'アラート (Alert)',
      alertSubtitle: '左側の太い墨線と五行の色彩で重要なお知らせとフィードバックを伝えるコンポーネントです。',
      fieldTitle: 'フィールド (Field)',
      fieldSubtitle: 'ラベル、入力コントロール、検証メッセージを統一された余白で包むフォームフィールドラッパーです。',
      openModalBtn: 'モーダルを開く',
      closeModalBtn: '閉じる',
      modalSampleTitle: '水墨の調和を確認',
      modalSampleText: '雅使流の淡墨エレベーションと背景ブラーが調和したダイアログです。',
      confirmBtn: '確定する',
      cancelBtn: 'キャンセル',
      primaryVariant: '主要 (木/Wood)',
      secondaryVariant: '和紙表面 (土/Surface)',
      dangerVariant: '危険 (火/Fire)',
      ghostVariant: '境界 (金/Border)',
      sizeSmall: '小 (Small)',
      sizeMedium: '中 (Medium)',
      sizeLarge: '大 (Large)',
      stateDefault: '標準状態',
      stateDisabled: '無効状態',
      stateLoading: '読み込み中',
    },
  },
};
