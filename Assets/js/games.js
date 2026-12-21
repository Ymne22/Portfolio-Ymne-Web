const GAMES = [
  {
    id: 1, type: 'own', logoPos: 'center', title: 'Kanna and Lia the Witch', year: 2024, month: 10, releaseDate: 'Demo Released', status: 'Demo',
    platforms: ['itch'], filterPlats: ['pc'],
    engine: 'Godot Engine', involvement: 'Game Jam · Self Development', developer: 'Ymne Game', publisher: 'Ymne Game',
    heroImage: '', heroVideo: 'Assets/Video/Game/Kanna_Hero.webm',
    link: 'https://ymne22.itch.io/kanna-and-lia-the-witch'
  },
  {
    id: 2, type: 'own', logoPos: 'center', title: 'HOLO-ATTACK (Demo)', year: 2025, month: 6, releaseDate: 'Demo Released', status: 'Demo',
    platforms: ['itch'], filterPlats: ['pc'],
    engine: 'Unity Engine 6.0 HDRP', involvement: 'Main Developer', developer: 'Ymne Game', publisher: 'Ymne Game',
    heroImage: 'Assets/Images/Game/HoloAttack_Hero.webp',
    link: 'https://ymne22.itch.io/project-hl-atk'
  },
  {
    id: 3, type: 'codev', logoPos: 'center', title: 'Tormented Souls II', year: 2025, month: 10, releaseDate: '23 Oct 2025', status: 'Released',
    platforms: ['ps5', 'xs', 'switch2', 'steam', 'gog', 'epic'], filterPlats: ['ps', 'ps5', 'xbox', 'xs', 'switch', 'pc'],
    engine: 'Unreal Engine 5.5 and 5.6 (Switch 2)', involvement: 'Technical Artist, Graphics Programmer, Additional Narrative Animation',
    developer: 'Dual Effect', publisher: 'PQube',
    heroImage: 'Assets/Images/Game/TormentedSouls2_Hero.webp', logoImage: 'Assets/Images/Game/TormentedSouls2_Logo.webp',
    link: 'https://pqube.co.uk/games/tormented-souls-2/'
  },
  {
    id: 4, type: 'port', logoPos: 'center', title: 'Loan Shark | Console Edition', year: 2026, month: 1, releaseDate: '13 Jan 2026', status: 'Released',
    platforms: ['ps5', 'xs', 'switch'], filterPlats: ['ps', 'ps5', 'xbox', 'xs', 'switch'],
    engine: 'Godot Engine 4.4', involvement: 'Technical Artist & Graphics Programmer', developer: 'Studio Ortica', publisher: 'Dark Product',
    heroImage: 'Assets/Images/Game/LoanShark_Hero.webp', logoImage: 'Assets/Images/Game/LoanShark_Logo.webp',
    link: 'https://www.darkproduct.com/post/loan-shark'
  },
  {
    id: 5, type: 'codev', logoPos: 'center', title: 'Maid of Sker VR', year: 2026, month: 3, releaseDate: '17 Mar 2026', status: 'Released',
    platforms: ['ps5', 'meta', 'steam'], filterPlats: ['ps', 'ps5', 'vr', 'pc'],
    engine: 'Unity Engine 6.0 HDRP & URP', involvement: 'Technical Artist', developer: 'Wales Interactive', publisher: 'Wales Interactive',
    heroImage: 'Assets/Images/Game/MaidOfSkerVR_Hero.webp', logoImage: 'Assets/Images/Game/MaidOfSkerVR_Logo.webp',
    link: 'https://www.walesinteractive.com/maidofskervr'
  },
  {
    id: 6, type: 'port', logoPos: 'center', title: 'Birds Watching | Console Edition', year: 2026, month: 8, releaseDate: '20 Aug 2026', status: 'Released',
    platforms: ['ps5', 'xs', 'switch'], filterPlats: ['ps', 'ps5', 'xbox', 'xs', 'switch'],
    engine: 'Godot Engine 4.4', involvement: 'Graphics Programmer & 2D Artist', developer: 'Studio Ortica', publisher: 'Dark Product',
    heroImage: 'Assets/Images/Game/BirdsWatching_Hero.webp', logoImage: 'Assets/Images/Game/BirdsWatching_Logo.webp',
    link: 'https://www.darkproduct.com/post/birds-watching'
  },
  {
    id: 7, type: 'port', logoPos: 'center', title: 'Port of Jumanah', year: 2026, month: 9, releaseDate: '7 Sep 2026', status: 'Released',
    platforms: ['ps5', 'steam', 'epic'], filterPlats: ['ps', 'ps5', 'pc'],
    engine: 'Unreal Engine 5.5', involvement: 'Port Art Optimization', developer: 'Agate International & Red Dunes Games', publisher: 'Red Dunes Games',
    heroImage: 'Assets/Images/Game/PortofJumanah_Hero.webp', logoImage: 'Assets/Images/Game/PortOfJumanah_Logo.webp',
    link: 'https://portofjumanah.agate.id/'
  },
  {
    id: 8, type: 'port', logoPos: 'center', title: 'Sniper Dan | Console Edition', year: 2026, month: 9, releaseDate: '17 Sep 2026', status: 'Released',
    platforms: ['ps5', 'xs', 'switch1', 'switch2'], filterPlats: ['ps', 'ps5', 'xbox', 'xs', 'switch'],
    engine: 'Unity Engine 6', involvement: 'Graphics Programmer', developer: 'Denki', publisher: 'PQube',
    heroImage: 'Assets/Images/Game/SniperDan_Hero.webp', logoImage: 'Assets/Images/Game/SniperDan_Logo.webp',
    link: 'https://pqube.co.uk/games/sniper-dan/'
  },
  {
    id: 9, type: 'codev', logoPos: 'center', title: 'Planted!', year: 2026, month: 10, releaseDate: '29 Oct 2026', status: 'Released',
    platforms: ['steam', 'ps5', 'xs', 'switch'], filterPlats: ['ps', 'ps5', 'xbox', 'xs', 'switch', 'pc'],
    engine: 'Unity Engine 6', involvement: 'Graphics Programmer', developer: 'Cloth Cat Games', publisher: 'Curveball Games',
    heroImage: 'Assets/Images/Game/Planted_Hero.webp', logoImage: 'Assets/Images/Game/Planted_Logo.webp',
    link: 'https://curveball-leisure.com/game/what-do-you-get-when-you-combine-gardening-and-extreme-sports-a-head-to-head-horticultural-combat-game-for-1-4-players-where-gardens-are-arenas-and-players-battle-for-resources-to/'
  },
  {
    id: 10, type: 'codev', logoPos: 'center', title: 'GigaBash Mobile', year: 2026, month: 11, releaseDate: '11 Nov 2026', status: 'Released',
    platforms: ['android', 'ios'], filterPlats: ['mobile'],
    engine: 'Unreal Engine 5.5', involvement: 'Technical Artist', developer: 'Passion Republic Games', publisher: 'Passion Republic Games',
    heroImage: 'Assets/Images/Game/GigaBash_Hero.webp', logoImage: 'Assets/Images/Game/GigaBash_Logo.webp',
    link: 'https://passionrepublicgames.com/gigabash-mobile/'
  },
  {
    id: 11, type: 'port', logoPos: 'center', title: 'Adorable Adventures | Switch 2 Edition', year: 2026, month: 11, releaseDate: '12 Nov 2026', status: 'Released',
    platforms: ['switch2'], filterPlats: ['switch'],
    engine: 'Unreal Engine 5.7', involvement: 'Graphics Programmer', developer: 'Wild Sheep Studio', publisher: 'PQube',
    heroImage: 'Assets/Images/Game/AdorableAdventures_Hero.webp', logoImage: 'Assets/Images/Game/AdorableAdventures_Logo.webp',
    link: 'https://pqube.co.uk/games/adorable-adventures/'
  },
  {
    id: 12, type: 'port', logoPos: 'center', title: 'KuloNiku | Switch Edition', year: 2026, month: 11, releaseDate: '25 Nov 2026', status: 'Released',
    platforms: ['switch', 'switch2'], filterPlats: ['switch'],
    engine: 'Unity Engine 6', involvement: 'Graphics Programmer', developer: 'Gambir Studio', publisher: 'Raw Fury Games',
    heroImage: 'Assets/Images/Game/KuloNiku_Hero.webp', logoImage: 'Assets/Images/Game/KuloNiku_Logo.webp',
    link: 'https://www.nintendo.com/us/store/products/kuloniku-bowl-up-switch-2/'
  },
  {
    id: 13, type: 'port', logoPos: 'center', title: 'Everholm | Console Edition', year: 2027, month: 1, releaseDate: '07 Jan 2027', status: 'Upcoming',
    platforms: ['switch', 'ps5', 'xs'], filterPlats: ['ps', 'ps5', 'xbox', 'xs', 'switch'],
    engine: 'Unity Engine 6', involvement: 'Porting Programmer', developer: 'Chonky Load', publisher: 'Indie.io',
    heroImage: 'Assets/Images/Game/Everholm_Hero.webp', logoImage: 'Assets/Images/Game/Everholm_Logo.webp',
    link: 'https://www.indie.io/games/everholm/'
  },
  {
    id: 14, type: 'codev', logoPos: 'center', title: 'They Are Here: Alien Abduction Horror', section: 'UPCOMING', year: 'UPCOMING', month: 4, releaseDate: 'TBA', status: 'Announced', upcoming: true,
    platforms: ['ps5', 'xs', 'switch', 'steam'], filterPlats: ['ps', 'ps5', 'xbox', 'xs', 'switch', 'pc'],
    engine: 'Unreal Engine 4.27', involvement: 'Technical Artist', developer: 'DEKLAZON', publisher: 'PQube',
    heroImage: 'Assets/Images/Game/TheyAreHere_Hero.webp', logoImage: 'Assets/Images/Game/TheyAreHere_Logo.webp',
    link: 'https://pqube.co.uk/games/theyarehere/'
  },
  {
    id: 15, type: 'codev', logoPos: 'center', title: 'Kitaria Fables 2', section: 'UPCOMING', year: 'UPCOMING', month: 4, releaseDate: 'TBA', status: 'Announced', upcoming: true,
    platforms: ['ps5', 'xs', 'switch', 'switch2', 'steam'], filterPlats: ['ps', 'ps5', 'xbox', 'xs', 'switch', 'pc'],
    engine: 'Unity Engine 6', involvement: 'Additional Game Programmer & Technical Artist', developer: 'Secret Level Studios, Twin Hearts', publisher: 'PQube',
    heroImage: 'Assets/Images/Game/KitariaFables2_Hero.webp', logoImage: 'Assets/Images/Game/KitariaFables2_Logo.webp',
    link: 'https://pqube.co.uk/games/kitaria-fables-2/'
  }
];
