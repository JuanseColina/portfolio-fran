// Updated with detailed project information
const projects = [
  {
    id: 1,
    title: "Hole and Fill: Food Hoarding!",
    shortDescription: "Hole and Fill mixes collecting with sorting: use your hole, grab food and makeup, and fill the fridge!",
    fullDescription: `A casual mobile game that combines collecting and sorting mechanics in a unique way. Players use their character's hole to collect various items and organize them in their fridge.`,
    image: "/icons/HoleAndFill.png",
    videos: [
      "/videos/holeandfill/video.mp4"
    ],
    images: [
      "/videos/holeandfill/capture1.png",
      "/videos/holeandfill/77b910a3b9fe941ba94941604f5f31fc.png",
      "/videos/holeandfill/ui_var_color1.png"
    ],
    technologies: ["Unity", "C#", "Mobile Development", "Game Analytics"],
    role: "UI Developer & Features",
    responsibilities: [
      "Redesigned and implemented the UI for the main menu, in-game store, and special sections such as the post-level diorama",
      "Integrated UI animations using LeanTween and Animator for smooth and engaging transitions",
      "Developed the skin store system, enabling region-specific content based on the player's country",
      "Implemented and fine-tuned ad-based monetization, including rewarded ads and dynamic pricing",
      "Optimized meshes, materials, and visual effects to improve performance across a wide range of mobile devices",
      "Utilized PlayerPrefs to manage player progression, settings, and persistent data"
    ],
    learnings: [
      "Gained hands-on experience integrating ad SDKs and publisher tools into a live mobile game",
      "Learned to implement Unity's localization system to support multilingual game content",
      "Improved technical skills in mobile performance optimization and visual efficiency",
      "Enhanced teamwork and version control practices while collaborating with 4+ developers using Git",
      "Contributed to UI design decisions to ensure functional and user-friendly in-game interfaces",
      "Developed strong communication and coordination with artists, designers, and the publishing team",
      "Learned to work under strict deadlines in a large-scale, high-visibility project with millions of downloads"
    ],
    stats: {
      downloads: "20M+",
      rating: "4.5",
      platforms: ["iOS", "Android"]
    },
    tags: ["+20M", "Mobile", "Casual", "Hole", "Role", "Shop", "Admob", "Unity", "LeanTween", "Animator", "PlayerPrefs", "Localization", "Teamwork", "Git", "Publishing"],
    links: {
      apple: "https://apps.apple.com/us/app/hole-and-fill-food-hoarding/id6447110104",
      android: "https://play.google.com/store/apps/details?id=play.roshka.holefill",
      web: null
    },
    featured: true
  },
  {
    id: 2,
    title: "War Connect",
    shortDescription: "Defend your kingdom by connecting towers and outsmarting your enemies!",
    fullDescription: `A strategic mobile game where players connect towers to defend their kingdom. Features unique gameplay mechanics combining tower defense with puzzle elements.`,
    image: "/icons/Warconnect.png",
    videos: [
      "/videos/warconnect/Ad%203%20-%20Movie_062.mp4",
      "/videos/warconnect/Movie_084.mp4",
      "/videos/warconnect/Movie_093.mp4",
      "/videos/warconnect/Movie_184.mp4"
    ],
    images: [],
    technologies: ["Unity", "C#", "Mobile Development"],
    role: "Lead Developer",
    responsibilities: [
      "Designed and implemented the entire UI, including main menu, card selection, and in-game HUD, all built from scratch",
      "Developed the core gameplay system using A* Pathfinding Project for unit movement and enemy behavior",
      "Created scalable level architecture allowing dynamic addition of teams and modular level content",
      "Implemented object pooling systems to manage spawning and improve runtime performance",
      "Built AI behaviors for both allies and enemies using AstarAI components",
      "Engineered a designer-friendly level creation system that supports rapid iteration without programmer intervention"
    ],
    learnings: [
      "Improved proficiency with the A* Pathfinding Project for AI movement and grid-based navigation",
      "Successfully completed and published a mobile game in under four weeks",
      "Enhanced optimization techniques for physics-heavy mobile scenarios",
      "Refined handling of texture usage and memory based on team configurations",
      "Learned to design and implement dynamic levels that enable non-programmers to build content autonomously"
    ],
    stats: {
      downloads: "1M+",
      rating: "4.3",
      platforms: ["iOS"]
    },
    tags: ["Mobile", "Hypercasual", "Levels", "Simulation", "Strategy", "Shop", "A* Pathfinding Project", "Object Pooling", "AstarAI", "JSON"],
    links: {
      apple: "https://apps.apple.com/us/app/war-connect/id6742847757",
      android: null,
      web: null
    },
    featured: true
  },
  {
    id: 3,
    title: "Hot-Road Idle",
    shortDescription: "Relive the thrill of riding and racing toy cars on exciting tracks.",
    fullDescription: `An idle racing game that combines the nostalgia of toy cars with modern idle mechanics. Players collect and upgrade their toy car collection while racing on various tracks.

Key Learnings:
- Implemented idle game mechanics
- Created engaging progression system
- Developed car collection and upgrade system
- Optimized for web and mobile platforms`,
    image: "/icons/banner_roat.png",
    videos: [
      "/videos/hotroad/Movie_029.mp4",
      "/videos/hotroad/Movie_034.mp4",
      "/videos/hotroad/Movie_061.mp4"
    ],
    images: [
      "/videos/hotroad/Screenshot_2025-01-08_at_9.17.29_AM.png",
      "/videos/hotroad/Image_Sequence_002_0000.png",
      "/videos/hotroad/Image_Sequence_006_0000.png",
      "/videos/hotroad/Image_Sequence_008_0017.png"
    ],
    technologies: ["Unity", "C#", "WebGL", "Mobile Development"],
    role: "Lead Developer",
    responsibilities: [
      "Implemented idle game mechanics and progression systems",
      "Developed car collection and upgrade mechanics",
      "Created track generation and racing systems",
      "Optimized for web and mobile platforms"
    ],
    learnings: [
      "Mastered idle game design principles",
      "Developed efficient upgrade systems",
      "Gained experience in cross-platform optimization",
      "Learned WebGL deployment and optimization"
    ],
    stats: {
      downloads: "500K+",
      rating: "4.2",
      platforms: ["Web"]
    },
    tags: ["Mobile", "Casual", "Clicker", "Racing", "Idle"],
    links: {
      apple: null,
      android: null,
      web: "https://www.crazygames.com/game/hot-road-infinite"
    },
    featured: false
  },
  {
    id: 12,
    title: "Guess The Album Cover",
    shortDescription: "Test your music knowledge — guess the album title from the cover art across 160+ albums and 5 genres.",
    fullDescription: `A fast, fun music trivia game for music fans. Players identify album titles from recreated cover art across Rock, Pop, Hip-Hop, Indie, and Latin genres. Features Classic mode with difficulty levels and Challenge mode with timed rounds and a coin reward ladder.`,
    image: "/icons/guessthealbum.png",
    videos: [],
    images: [
      "/videos/guessthealbum/460x996bb-5.webp",
      "/videos/guessthealbum/460x996bb-6.webp",
      "/videos/guessthealbum/460x996bb-7.webp",
      "/videos/guessthealbum/460x996bb-8.webp",
      "/videos/guessthealbum/460x996bb-9.webp"
    ],
    technologies: ["Swift", "SwiftUI", "iOS Native", "Xcode", "Mobile Development"],
    role: "Solo | iOS Native",
    responsibilities: [
      "Designed and developed the entire game from concept to App Store release",
      "Built Classic and Challenge game modes with level progression and difficulty tiers",
      "Implemented coin economy, power-ups, shop, and in-app purchases",
      "Created and integrated 160+ album cover artworks across five music genres",
      "Integrated ad monetization with optional one-time ad removal purchase"
    ],
    learnings: [
      "Shipped a complete solo iOS trivia game end to end",
      "Designed engaging progression systems with unlockable levels and replay value",
      "Implemented monetization through ads, IAP, and consumable power-ups",
      "Balanced difficulty curves across multiple genres and game modes"
    ],
    stats: {
      downloads: "New",
      rating: "—",
      platforms: ["iOS"]
    },
    tags: ["Mobile", "Trivia", "Music", "Solo", "iOS", "IAP", "Ads"],
    links: {
      apple: "https://apps.apple.com/us/app/guess-the-album-cover/id6765707853",
      android: null,
      web: null
    },
    featured: true
  },
  {
    id: 4,
    title: "Dash Team",
    shortDescription: "Lead your team to victory in this fast-paced strategy game!",
    fullDescription: `A strategic team management game where players lead their team to victory through fast-paced gameplay. Features team coordination, strategy planning, and competitive mechanics.

Key Learnings:
- Implemented team management systems
- Developed strategic gameplay mechanics
- Created engaging progression system
- Optimized for mobile performance`,
    image: "/icons/dashteamicon.png",
    videos: [
      "/videos/dashteam/Ad 2-2.mp4",
      "/videos/dashteam/Ad 3-2.mp4",
      "/videos/dashteam/Movie_012.mp4",
      "/videos/dashteam/Movie_014.mp4",
      "/videos/dashteam/Movie_015.mp4",
      "/videos/dashteam/Movie_090.mp4",
      "/videos/dashteam/Movie_091.mp4",
      "/videos/dashteam/Movie_094.mp4",
      "/videos/dashteam/Movie_098.mp4",
      "/videos/dashteam/Movie_101.mp4",
      "/videos/dashteam/Movie_107.mp4",
      "/videos/dashteam/Movie_110.mp4",
      "/videos/dashteam/Movie_113.mp4"
    ],
    images: [
      "/videos/dashteam/cap1.jpeg",
      "/videos/dashteam/cap2.png",
      "/videos/dashteam/cap3.png",
      "/videos/dashteam/IMG_3273.PNG"
    ],
    technologies: ["Unity", "C#", "Mobile Development"],
    role: "Lead Developer",
    responsibilities: [
      "Implemented team management systems",
      "Developed strategic gameplay mechanics",
      "Created team coordination features",
      "Designed competitive progression systems"
    ],
    learnings: [
      "Mastered team management mechanics",
      "Developed strategic gameplay systems",
      "Gained experience in competitive game design",
      "Learned team coordination mechanics"
    ],
    stats: {
      downloads: "1.2M+",
      rating: "4.3",
      platforms: ["iOS", "Android"]
    },
    tags: ["Mobile", "Hypercasual", "Strategy", "Team", "Competitive"],
    links: {
      apple: "https://apps.apple.com/py/app/dash-team/id6746820098?l=en-GB",
      android: null,
      web: null
    },
    featured: true
  },
  {
    id: 5,
    title: "Dino Parks",
    shortDescription: "Run Your Own Dino Park and Bring Them Back to Life!",
    fullDescription: `A management simulation game where players run their own dinosaur park. Features dinosaur breeding, park management, and visitor satisfaction mechanics.

Key Learnings:
- Implemented complex park management systems
- Developed dinosaur AI and behavior
- Created engaging progression and economy systems
- Optimized for mobile performance`,
    image: "/icons/dinoparks.png",
    videos: [
      "/videos/dinopark/Ad 2.mp4",
      "/videos/dinopark/Ad 3.mp4",
      "/videos/dinopark/Dino_053 2024-12-05.mp4",
      "/videos/dinopark/Dino_Prueba_Colores.mp4"
    ],
    images: [],
    technologies: ["Unity", "C#", "Mobile Development"],
    role: "Lead Developer",
    responsibilities: [
      "Led development of park management systems",
      "Implemented dinosaur AI and behavior systems",
      "Designed economy and progression mechanics",
      "Managed team of 2 developers"
    ],
    learnings: [
      "Mastered complex AI behavior systems",
      "Developed engaging economy mechanics",
      "Gained experience in team management",
      "Learned advanced mobile optimization"
    ],
    stats: {
      downloads: "2M+",
      rating: "4.4",
      platforms: ["iOS", "Android"]
    },
    tags: ["Mobile", "Hypercasual", "Idle", "Role", "Strategy"],
    links: {
      apple: null,
      android: "https://play.google.com/store/apps/details?id=play.roshka.dinoparks&hl=es",
      web: null
    },
    featured: true
  },
  {
    id: 13,
    title: "Guess The Football Club 2026",
    shortDescription: "Guess the football club from player nationalities and formation — solo or online versus a friend.",
    fullDescription: `A football trivia game where players identify clubs based on player nationalities and team formation. Includes the 5 major European leagues updated to the 2026 season, plus 15+ extra teams worldwide, with 60+ clubs, 1000+ players, and 100 nationalities. Play solo or challenge a friend online.`,
    image: "/icons/guesstheclub.png",
    videos: [],
    images: [
      "/videos/guesstheclub/460x996bb.webp",
      "/videos/guesstheclub/460x996bb-2.webp",
      "/videos/guesstheclub/460x996bb-3.webp",
      "/videos/guesstheclub/460x996bb-4.webp"
    ],
    technologies: ["Unity", "Online Multiplayer", "Photon PUN"],
    role: "Solo Developer",
    responsibilities: [
      "Designed and developed the full game as a solo indie project",
      "Built solo and online versus multiplayer modes",
      "Curated and integrated 60+ clubs with 1000+ players across major European leagues",
      "Implemented lives system, coin economy, and in-app purchases",
      "Integrated ad monetization with optional ad removal"
    ],
    learnings: [
      "Developed and shipped a multiplayer trivia game as a solo developer",
      "Built online versus mode for real-time friend challenges",
      "Managed large-scale sports data across leagues, clubs, and nationalities",
      "Designed monetization with lives, coins, and starter packs"
    ],
    stats: {
      downloads: "New",
      rating: "5.0",
      platforms: ["iOS"]
    },
    tags: ["Mobile", "Trivia", "Football", "Solo", "iOS", "Multiplayer", "IAP", "Ads"],
    links: {
      apple: "https://apps.apple.com/us/app/guess-the-football-club-2026/id6755687109",
      android: null,
      web: null
    },
    featured: true
  },
  {
    id: 6,
    title: "Arcade Empire",
    shortDescription: "Dive into the nostalgic world where you become the mastermind behind the ultimate arcade room!",
    fullDescription: `A management simulation game where players build and manage their own arcade empire. Features classic arcade games, customer management, and business strategy.

Key Learnings:
- Implemented arcade game mechanics
- Developed customer AI and behavior
- Created business management systems
- Optimized for multiple platforms`,
    image: "/icons/Arcade.png",
    videos: [
      "/videos/arcadeempire/Ad 3 Isometric.mp4",
      "/videos/arcadeempire/Arcade Ad 1B.mp4",
      "/videos/arcadeempire/Arcade Ad 2.mp4",
      "/videos/arcadeempire/Arcade_371.mp4",
      "/videos/arcadeempire/Arcade_557.mp4"
    ],
    images: [
      "/videos/arcadeempire/arcade.png",
      "/videos/arcadeempire/arcade2.png",
      "/videos/arcadeempire/arcade3.png",
      "/videos/arcadeempire/arcade4.png",
      "/videos/arcadeempire/captura.png"
    ],
    technologies: ["Unity", "C#", "Mobile Development", "WebGL"],
    role: "Lead Developer",
    responsibilities: [
      "Implemented arcade game mechanics and mini-games",
      "Designed and developed user interface",
      "Created customer AI and behavior systems",
      "Developed business management mechanics"
    ],
    learnings: [
      "Mastered mini-game development",
      "Developed engaging UI/UX systems",
      "Gained experience in business simulation",
      "Learned cross-platform development"
    ],
    stats: {
      downloads: "1.5M+",
      rating: "4.3",
      platforms: ["iOS", "Android", "Web"]
    },
    tags: ["Mobile", "Hypercasual", "Idle", "Role", "Strategy"],
    links: {
      apple: "https://apps.apple.com/py/app/arcade-empire/id6477601246",
      android: "https://play.google.com/store/apps/details?id=play.roshka.arcadeempire&hl=en_US",
      web: "https://www.crazygames.com/game/arcade-empire"
    },
    featured: true
  },
  {
    id: 7,
    title: "FarmFun 2D",
    shortDescription: "What's more relaxing than running your own farm? Playing a game where you can live out your countryside dreams!",
    fullDescription: `A 2D farming simulation game where players manage their own farm. Features crop management, animal care, and farm expansion mechanics.

Key Learnings:
- Implemented 2D farming mechanics
- Developed crop growth and weather systems
- Created engaging progression system
- Optimized for mobile devices`,
    image: "/icons/FarmFun.png",
    videos: [
      "/videos/farmfun/Ad 2 Comp B.mp4",
      "/videos/farmfun/Ad Pest Win.mp4",
      "/videos/farmfun/Movie_348.mp4"
    ],
    images: [],
    technologies: ["Unity", "C#", "2D Development", "Mobile Development"],
    role: "Lead Developer",
    responsibilities: [
      "Implemented 2D farming mechanics",
      "Developed crop growth and weather systems",
      "Created animal AI and behavior",
      "Designed farm expansion mechanics"
    ],
    learnings: [
      "Mastered 2D game development",
      "Developed weather and growth systems",
      "Gained experience in animal AI",
      "Learned farm simulation mechanics"
    ],
    stats: {
      downloads: "1M+",
      rating: "4.2",
      platforms: ["iOS", "Android"]
    },
    tags: ["Mobile", "Hypercasual", "2D", "Clicker", "Farm"],
    links: {
      apple: null,
      android: "https://play.google.com/store/apps/details?id=play.roshka.farmfun",
      web: null
    },
    featured: false
  },
  {
    id: 8,
    title: "Good Business",
    shortDescription: "Start from scratch in this fun and dynamic idle arcade game, where the goal is to build a business empire.",
    fullDescription: `An idle business simulation game where players build and manage their own business empire. Features office management, employee hiring, and business expansion.

Key Learnings:
- Implemented business management systems
- Developed employee AI and behavior
- Created engaging progression system
- Optimized for mobile performance`,
    image: "/icons/Office.png",
    videos: [
      "/videos/goodbusiness/Ad_1_ISO_Final.mp4",
      "/videos/goodbusiness/Ad_2_Burgers_HC.mp4",
      "/videos/goodbusiness/Ad_4_Fabrica_Red.mp4",
      "/videos/goodbusiness/Arcade_581.mp4"
    ],
    images: [
      "/videos/goodbusiness/%20feras.png",
      "/videos/goodbusiness/dfasdfsadfsadfs.png"
    ],
    technologies: ["Unity", "C#", "Mobile Development"],
    role: "Lead Developer",
    responsibilities: [
      "Implemented business management systems",
      "Developed employee AI and behavior",
      "Created office expansion mechanics",
      "Designed progression systems"
    ],
    learnings: [
      "Mastered business simulation mechanics",
      "Developed employee AI systems",
      "Gained experience in economy design",
      "Learned office management systems"
    ],
    stats: {
      downloads: "800K+",
      rating: "4.1",
      platforms: ["iOS", "Android"]
    },
    tags: ["Mobile", "Hypercasual"],
    links: {
      apple: null,
      android: "https://play.google.com/store/apps/details?id=play.roshka.goodbusiness&hl=es_419",
      web: null
    },
    featured: false
  },
  {
    id: 9,
    title: "Moving Inc.",
    shortDescription: "It's time to move in and renovate your home! Place furniture and earn money.",
    fullDescription: `A home decoration and management game where players renovate and decorate homes. Features furniture placement, interior design, and customer satisfaction mechanics.

Key Learnings:
- Implemented furniture placement system
- Developed customer satisfaction mechanics
- Created engaging progression system
- Optimized for mobile devices`,
    image: "/icons/MovingInc.png",
    videos: [
      "/videos/movinginc/8mb.video-tD5-HRi8yvuQ.mp4"
    ],
    images: [
      "/videos/movinginc/Screenshot_2022-11-01_at_20.37.10.png"
    ],
    technologies: ["Unity", "C#", "Mobile Development"],
    role: "Lead Developer",
    responsibilities: [
      "Designed and implemented furniture placement system",
      "Created interior design mechanics",
      "Developed customer satisfaction systems",
      "Implemented progression mechanics"
    ],
    learnings: [
      "Mastered furniture placement systems",
      "Developed interior design mechanics",
      "Gained experience in customer satisfaction systems",
      "Learned home decoration game design"
    ],
    stats: {
      downloads: "500K+",
      rating: "4.0",
      platforms: ["Android"]
    },
    tags: ["Mobile", "Hypercasual", "Idle"],
    links: {
      apple: null,
      android: "https://drive.google.com/file/d/1psjrlDuizVF83FtEe3NBqTTqQq81O788/view?usp=sharing",
      web: null
    },
    featured: false
  },
  {
    id: 10,
    title: "Diet Center",
    shortDescription: "Help clients get fatter or fitter on demand",
    fullDescription: `A simulation game where players manage a diet center, helping clients achieve their fitness goals. Features client management, diet planning, and progress tracking.

Key Learnings:
- Implemented client management systems
- Developed diet and exercise mechanics
- Created engaging progression system
- Optimized for mobile performance`,
    image: "/icons/DietCenter.png",
    videos: [
      "/videos/dietcenter/Diet_Center_1080x1350_-_15seg.mp4",
      "/videos/dietcenter/Diet_Center_1080x1350_-_30seg.mp4"
    ],
    images: [],
    technologies: ["Unity", "C#", "Mobile Development"],
    role: "Lead Developer",
    responsibilities: [
      "Implemented client management systems",
      "Developed diet and exercise mechanics",
      "Created progress tracking systems",
      "Designed customer satisfaction mechanics"
    ],
    learnings: [
      "Mastered client management systems",
      "Developed diet simulation mechanics",
      "Gained experience in progress tracking",
      "Learned customer satisfaction systems"
    ],
    stats: {
      downloads: "300K+",
      rating: "4.0",
      platforms: ["Android"]
    },
    tags: ["Mobile", "Hypercasual", "Idle", "Crowd"],
    links: {
      apple: null,
      android: "https://play.google.com/store/apps/details?id=play.roshka.dietcentersim&hl=es",
      web: null
    },
    featured: false
  },
  {
    id: 11,
    title: "Case Closed",
    shortDescription: "Justice is relative. It's about how to present the facts. You know because you are a great lawyer!",
    fullDescription: `A legal simulation game where players take on the role of a lawyer, solving cases and presenting arguments. Features case management, evidence collection, and courtroom mechanics.

Key Learnings:
- Implemented legal case management systems
- Developed courtroom mechanics
- Created engaging story progression
- Optimized for mobile devices`,
    image: "/icons/CaseClosed.jpg",
    videos: [
      "/videos/claseclosed/caseclosed_026.mp4"
    ],
    images: [
      "/videos/claseclosed/Screenshot_2022-09-28-11-00-59-982_play.roshka.caseclosed.jpg"
    ],
    technologies: ["Unity", "C#", "Mobile Development"],
    role: "Lead Developer",
    responsibilities: [
      "Implemented legal case management systems",
      "Developed courtroom mechanics",
      "Created evidence collection systems",
      "Designed story progression"
    ],
    learnings: [
      "Mastered legal simulation mechanics",
      "Developed courtroom systems",
      "Gained experience in story design",
      "Learned case management systems"
    ],
    stats: {
      downloads: "200K+",
      rating: "4.1",
      platforms: ["Android"]
    },
    tags: ["Mobile", "Hypercasual", "Idle", "One hand"],
    links: {
      apple: null,
      android: "https://play.google.com/store/apps/details?id=play.roshka.caseclosed",
      web: null
    },
    featured: false
  }
];

export default projects;