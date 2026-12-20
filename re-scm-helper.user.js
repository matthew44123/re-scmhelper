// ==UserScript==
// @name         re-scm-helper
// @namespace    tf2-helper
// @version      0.6.0
// @description  Key & Metal converter, Unusual links/effects, Killstreak/Fabricator indicators, UI visibility controls, PriceDB links, and Quick Navigator for the new Steam Community Market UI
// @match        https://steamcommunity.com/market*
// @updateURL    https://github.com/matthew44123/re-scmhelper/raw/main/re-scm-helper.user.js
// @downloadURL  https://github.com/matthew44123/re-scmhelper/raw/main/re-scm-helper.user.js
// @grant        unsafeWindow
// @grant        GM_xmlhttpRequest
// @connect      pricedb.io
// @connect      sku.pricedb.io
// ==/UserScript==

(function () {
    'use strict';

    const DISPLAY_CLASS = 're-scm-price-display';
    const LINKS_CLASS = 're-scm-enhancements';
    const BADGES_CLASS = 're-scm-badges';
    const HIDDEN_CLASS = 're-scm-hidden';
    const PRICEDB_ITEM_CLASS = 're-scm-pricedb-item';
    const PAGE_WINDOW = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

    const GRID_CARD_SELECTOR = 'div[style*="--grid-rows: subgrid"], div[style*="--grid-rows:subgrid"]';
    const LIST_ROW_SELECTOR = 'div[style*="--grid-columns: max-content 1fr max-content"], div[style*="--grid-columns:max-content 1fr max-content"]';

    // =========================================================================
    // 1. STATIC TF2 DATA MAPS
    // =========================================================================
    const WEAPON_INDEX_MAP = {
    "Bat": 190,
    "Bottle": 191,
    "Fire Axe": 192,
    "Kukri": 193,
    "Knife": 194,
    "Fists": 195,
    "Shovel": 196,
    "Wrench": 197,
    "Bonesaw": 198,
    "Shotgun": 199,
    "Scattergun": 200,
    "Sniper Rifle": 201,
    "Minigun": 202,
    "SMG": 203,
    "Rocket Launcher": 205,
    "Grenade Launcher": 206,
    "Stickybomb Launcher": 207,
    "Flame Thrower": 208,
    "Pistol": 209,
    "Revolver": 210,
    "Medi Gun": 211,
    "Kritzkrieg": 35,
    "Blutsauger": 36,
    "Übersaw": 37,
    "Axtinguisher": 38,
    "Flare Gun": 39,
    "Backburner": 40,
    "Natascha": 41,
    "Killing Gloves of Boxing": 43,
    "Sandman": 44,
    "Force-a-Nature": 45,
    "Huntsman": 56,
    "Ambassador": 61,
    "Direct Hit": 127,
    "Equalizer": 128,
    "Scottish Resistance": 130,
    "Eyelander": 132,
    "Wrangler": 140,
    "Homewrecker": 153,
    "Pain Train": 154,
    "Southern Hospitality": 155,
    "Tribalman's Shiv": 171,
    "Scotsman's Skullcutter": 172,
    "Vita-Saw": 173,
    "Powerjack": 214,
    "Degreaser": 215,
    "Shortstop": 220,
    "Holy Mackerel": 221,
    "L'Etranger": 224,
    "Your Eternal Reward": 225,
    "Black Box": 228,
    "Sydney Sleeper": 230,
    "Bushwacka": 232,
    "Rocket Jumper": 237,
    "Gloves of Running Urgently": 239,
    "Frying Pan": 264,
    "Stickybomb Jumper": 265,
    "Amputator": 304,
    "Crusader's Crossbow": 305,
    "Ullapool Caber": 307,
    "Loch-n-Load": 308,
    "Brass Beast": 312,
    "Candy Cane": 317,
    "Boston Basher": 325,
    "Back Scratcher": 326,
    "Claidheamh Mòr": 327,
    "Jag": 329,
    "Fists of Steel": 331,
    "Sharpened Volcano Fragment": 348,
    "Sun-on-a-Stick": 349,
    "Detonator": 351,
    "Fan O'War": 355,
    "Conniver's Kunai": 356,
    "Shahanshah": 401,
    "Bazaar Bargain": 402,
    "Persian Persuader": 404,
    "Quick-Fix": 411,
    "Overdose": 412,
    "Solemn Vow": 413,
    "Liberty Launcher": 414,
    "Reserve Shooter": 415,
    "Market Gardener": 416,
    "Saxxy": 423,
    "Tomislav": 424,
    "Family Business": 425,
    "Cow Mangler 5000": 441,
    "Righteous Bison": 442,
    "Disciplinary Action": 447,
    "Soda Popper": 448,
    "Winger": 449,
    "Three-Rune Blade": 452,
    "Postal Pummeler": 457,
    "Enforcer": 460,
    "Big Earner": 461,
    "Maul": 466,
    "Conscientious Objector": 474,
    "Nessie's Nine Iron": 482,
    "Original": 513,
    "Diamondback": 525,
    "Machina": 526,
    "Widowmaker": 527,
    "Unarmed Combat": 572, 
    "Wanga Prick": 574,
    "Apoco-Fists": 587, 
    "Eureka Effect": 589,
    "Third Degree": 593,
    "Phlogistinator": 594,
    "Manmelter": 595,
    "Scottish Handshake": 609,
    "Sharp Dresser": 638,
    "Wrap Assassin": 648,
    "Spy-Cicle": 649,
    "Black Rose": 727,
    "Beggar's Bazooka": 730,
    "Sapper": 735,
    "Scorch Shot": 740,
    "Cleaner's Carbine": 751,
    "Hitman's Heatmaker": 752,
    "Baby Face's Blaster": 772,
    "Escape Plan": 775,
    "AWPer Hand": 851,
    "Freedom Staff": 880,
    "Bat Outta Hell": 939,
    "Loose Cannon": 996, 
    "Rescue Ranger": 997,
    "Vaccinator": 998, 
    "Ham Shank": 1013,
    "Fortified Compound": 1092,
    "Classic": 1098,
    "Back Scatter": 1103,
    "Air Strike": 1104, 
    "Necro Smasher": 1123,
    "Crossing Guard": 1127,
    "Quickiebomb Launcher": 1150,
    "Iron Bomber": 1151,
    "Panic Attack": 1153,
    "Dragon's Fury": 1178,
    "Nostromo Napalmer": 30474,
    "Iron Curtain" : 298,
    "Lugermorph" : 160,
    "Frontier Justice" : 141,
    "Half-Zatoichi" : 357,
    "Gunslinger" : 142,
    "Shooting Star" : 30665,
    "Huo-Long Heater" : 811,
	"Holiday Punch" : 656,
	"Rainblower" : 741,
	"Hot Hand" : 1181,
	"Syringe Gun" :204,
	"Tide Turner" : 1099,
	"Warrior's Spirit" : 310,
	"Atomizer": 450,
	"Chargin' Targe": 131,
	"Flying Guillotine" : 812,
	"Mantreads" : 444,
	"Neon Annihilator" : 813,
	"Pomson 6000" : 588,
	"Pretty Boy's Pocket Pistol": 773,
	"Short Circuit" : 528,
	"Splendid Screen" :406,
	
};

    const TAUNT_INDEX_MAP = {
    "High Five!": 167,
    "Director's Vision": 438,
    "Schadenfreude": 463,
    "Meet the Medic": 477,
    "Shred Alert": 1015,
    "Square Dance": 1106,
    "Flippin' Awesome": 1107,
    "Buy a Life": 1108,
    "Results Are In": 1109,
    "Rock, Paper, Scissors": 1110,
    "Skullcracker": 1111,
    "Party Trick": 1112,
    "Fresh Brewed Victory": 1113,
    "Spent Well Spirits": 1114,
    "Rancho Relaxo": 1115,
    "I See You": 1116,
    "Battin' a Thousand": 1117,
    "Conga": 1118,
    "Deep Fried Desire": 1119,
    "Oblooterated": 1120,
    "Kazotsky Kick": 1157,
    "Mannrobics": 1162,
    "Carlton": 1168,
    "Victory Lap": 1172,
    "Table Tantrum": 1174,
    "Boiling Point": 1175,
    "Yeti Punch": 1182,
    "Yeti Smash": 1183,
    "Panzer Pants": 1196,
    "Scooty Scoot": 1197,
    "Pool Party": 30570,
    "Boston Breakdance": 30572,
    "Killer Solo": 30609,
    "Most Wanted": 30614,
    "Box Trot": 30615,
    "Proletariat Posedown": 30616,
    "Bucking Bronco": 30618,
    "Burstchester": 30621,
    "Bad Pipes": 30671,
    "Zoomin' Broom": 30672,
    "Soldier's Requiem": 30673,
    "Fubar Fanfare": 30761,
    "Disco Fever": 30762,
    "Balloonibouncer": 30763,
    "Second Rate Sorcery": 30816,
    "Didgeridrongo": 30839,
    "Scotsmann's Stagger": 30840,
    "Dueling Banjo": 30842,
    "Russian Arms Race": 30843,
    "Soviet Strongarm": 30844,
    "Jumping Jack": 30845,
    "Headcase": 30876,
    "Trackman's Touchdown": 30917,
    "Surgeon's Squeezebox": 30918,
    "Skating Scorcher": 30919,
    "Bunnyhopper": 30920,
    "Runner's Rhythm": 30921,
    "Luxury Lounge": 30922,
    "Pooped Deck": 31153,
    "Time Out Therapy": 31154,
    "Rocket Jockey": 31155,
    "Boston Boarder": 31156,
    "Scorcher's Solo": 31157,
    "Texas Truckin'": 31160,
    "Spin-to-Win": 31161,
    "Fist Bump": 31162,
    "Drunken Sailor": 31201,
    "Profane Puppeteer": 31202,
    "Mannbulance!": 31203,
    "Bare Knuckle Beatdown": 31207,
    "Homerunner's Hobby": 31233,
    "Doctor's Defibrillators": 31236,
    "Shooter's Stakeout": 31237,
    "Hot Wheeler": 31239,
    "Texas Twirl 'Em": 31286,
    "Scaredy-Cat!": 31288,
    "Crypt Creeper": 31289,
    "Travel Agent": 31290,
    "Drunk Mann's Cannon": 31291,
    "Shanty Shipmate": 31292,
    "Russian Rubdown": 31320,
    "Tailored Terminal": 31321,
    "Roasty Toasty": 31322,
    "Star-Spangled Strategy": 31347,
    "Killer Joke": 31348,
    "Head Doctor": 31349,
    "Teufort Tango": 31351,
    "Road Rager": 31352,
    "Killer Signature": 31354,
    "Roar O'War": 31380,
    "Neck Snap": 31381,
    "Borrowed Bones": 31382,
    "Cheers!": 31412,
    "Mourning Mercs": 31413,
    "Foul Play": 31414,
    "Can It!": 31438,
    "Cremators Condolences": 31439,
    "Straight Shooter Tutor": 31440,
    "Unleashed Rage": 31441,
    "Crushing Defeat": 31465,
    "Peace Out": 31466,
    "Commending Clap": 31467,
    "Punchline": 31468,
    "Curtain Call": 31491,
    "Peace!": 31492,
    "Fore-Head Slice": 31493,
    "Final Score": 31518,
    "Bear Hug": 31519,
    "Texan Trickshot": 31520,
    "Flying Colors": 31521,
    "Heartbreaker": 31545,
    "Healthcare Hog": 31546,
    "Ring King": 31547,
    "Dead Mann's Drink": 31576,
    "Critical Fail": 31577,
    "Chairholder": 31578,
    "Circuit Breaker": 31602,
    "Buffoon's Bivouac": 31603,
    "Faux-calization": 31604,
    "Friendly Fire": 31605,
};

    const EFFECT_MAP = {
                    "Invalid Particle": 0,
                    "Particle 1": 1,
                    "Flying Bits": 2,
                    "Nemesis Burst": 3,
                    "Community Sparkle": 4,
                    "Green Confetti": 6,
                    "Purple Confetti": 7,
                    "Haunted Ghosts": 8,
                    "Green Energy": 9,
                    "Purple Energy": 10,
                    "Circling TF Logo": 11,
                    "Massed Flies": 12,
                    "Burning Flames": 13,
                    "Scorching Flames": 14,
                    "Searing Plasma": 15,
                    "Vivid Plasma": 16,
                    "Sunbeams": 17,
                    "Circling Peace Sign": 18,
                    "Circling Heart": 19,
                    "Map Stamps": 20,
                    "Genteel Smoke": 28,
                    "Stormy Storm": 29,
                    "Blizzardy Storm": 30,
                    "Nuts n' Bolts": 31,
                    "Orbiting Planets": 32,
                    "Orbiting Fire": 33,
                    "Bubbling": 34,
                    "Smoking": 35,
                    "Steaming": 36,
                    "Flaming Lantern": 37,
                    "Cloudy Moon": 38,
                    "Cauldron Bubbles": 39,
                    "Eerie Orbiting Fire": 40,
                    "Knifestorm": 43,
                    "Misty Skull": 44,
                    "Harvest Moon": 45,
                    "It's a Secret to Everybody": 46,
                    "Stormy 13th Hour": 47,
                    "Kill-a-Watt": 56,
                    "Terror-Watt": 57,
                    "Cloud 9": 58,
                    "Aces High": 59,
                    "Dead Presidents": 60,
                    "Miami Nights": 61,
                    "Disco Beat Down": 62,
                    "Phosphorous": 63,
                    "Sulphurous": 64,
                    "Memory Leak": 65,
                    "Overclocked": 66,
                    "Electrostatic": 67,
                    "Power Surge": 68,
                    "Anti-Freeze": 69,
                    "Time Warp": 70,
                    "Green Black Hole": 71,
                    "Roboactive": 72,
                    "Arcana": 73,
                    "Spellbound": 74,
                    "Chiroptera Venenata": 75,
                    "Poisoned Shadows": 76,
                    "Something Burning This Way Comes": 77,
                    "Hellfire": 78,
                    "Darkblaze": 79,
                    "Demonflame": 80,
                    "Bonzo the All-Gnawing": 81,
                    "Amaranthine": 82,
                    "Stare from Beyond": 83,
                    "The Ooze": 84,
                    "Ghastly Ghosts Jr": 85,
                    "Haunted Phantasm Jr": 86,
                    "Frostbite": 87,
                    "Molten Mallard": 88,
                    "Morning Glory": 89,
                    "Death at Dusk": 90,
                    "Abduction": 91,
                    "Atomic": 92,
                    "Subatomic": 93,
                    "Electric Hat Protector": 94,
                    "Magnetic Hat Protector": 95,
                    "Voltaic Hat Protector": 96,
                    "Galactic Codex": 97,
                    "Ancient Codex": 98,
                    "Nebula": 99,
                    "Death by Disco": 100,
                    "It's a Mystery to Everyone": 101,
                    "It's a Puzzle to Me": 102,
                    "Ether Trail": 103,
                    "Nether Trail": 104,
                    "Ancient Eldritch": 105,
                    "Eldritch Flame": 106,
                    "Neutron Star": 107,
                    "Tesla Coil": 108,
                    "Starstorm Insomnia": 109,
                    "Starstorm Slumber": 110,
                    "Brain Drain": 111,
                    "Open Mind": 112,
                    "Head of Steam": 113,
                    "Galactic Gateway": 114,
                    "The Eldritch Opening": 115,
                    "The Dark Doorway": 116,
                    "Ring of Fire": 117,
                    "Vicious Circle": 118,
                    "White Lightning": 119,
                    "Omniscient Orb": 120,
                    "Clairvoyance": 121,
                    "Fifth Dimension": 122,
                    "Vicious Vortex": 123,
                    "Menacing Miasma": 124,
                    "Abyssal Aura": 125,
                    "Wicked Wood": 126,
                    "Ghastly Grove": 127,
                    "Mystical Medley": 128,
                    "Ethereal Essence": 129,
                    "Twisted Radiance": 130,
                    "Violet Vortex": 131,
                    "Verdant Vortex": 132,
                    "Valiant Vortex": 133,
                    "Sparkling Lights": 134,
                    "Frozen Icefall": 135,
                    "Fragmented Gluons": 136,
                    "Fragmented Quarks": 137,
                    "Fragmented Photons": 138,
                    "Defragmenting Reality": 139,
                    "Fragmenting Reality": 141,
                    "Refragmenting Reality": 142,
                    "Snowfallen": 143,
                    "Snowblinded": 144,
                    "Pyroland Daydream": 145,
                    "Verdatica": 147,
                    "Aromatica": 148,
                    "Chromatica": 149,
                    "Prismatica": 150,
                    "Bee Swarm": 151,
                    "Frisky Fireflies": 152,
                    "Smoldering Spirits": 153,
                    "Wandering Wisps": 154,
                    "Kaleidoscope": 155,
                    "Green Giggler": 156,
                    "Laugh-O-Lantern": 157,
                    "Plum Prankster": 158,
                    "Pyroland Nightmare": 159,
                    "Gravelly Ghoul": 160,
                    "Vexed Volcanics": 161,
                    "Gourdian Angel": 162,
                    "Pumpkin Party": 163,
                    "Frozen Fractals": 164,
                    "Lavender Landfall": 165,
                    "Special Snowfall": 166,
                    "Divine Desire": 167,
                    "Distant Dream": 168,
                    "Violent Wintertide": 169,
                    "Blighted Snowstorm": 170,
                    "Pale Nimbus": 171,
                    "Genus Plasmos": 172,
                    "Serenus Lumen": 173,
                    "Ventum Maris": 174,
                    "Mirthful Mistletoe": 175,
                    "Resonation": 177,
                    "Aggradation": 178,
                    "Lucidation": 179,
                    "Stunning": 180,
                    "Ardentum Saturnalis": 181,
                    "Fragrancium Elementalis": 182,
                    "Reverium Irregularis": 183,
                    "Perennial Petals": 185,
                    "Flavorsome Sunset": 186,
                    "Raspberry Bloom": 187,
                    "Iridescence": 188,
                    "Tempered Thorns": 189,
                    "Devilish Diablo": 190,
                    "Severed Serration": 191,
                    "Shrieking Shades": 192,
                    "Restless Wraiths": 193,
                    "Infernal Wraith": 195,
                    "Phantom Crown": 196,
                    "Ancient Specter": 197,
                    "Viridescent Peeper": 198,
                    "Eyes of Molten": 199,
                    "Ominous Stare": 200,
                    "Pumpkin Moon": 201,
                    "Frantic Spooker": 202,
                    "Frightened Poltergeist": 203,
                    "Energetic Haunter": 204,
                    "Smissmas Tree": 205,
                    "Hospitable Festivity": 206,
                    "Condescending Embrace": 207,
                    "Sparkling Spruce": 209,
                    "Glittering Juniper": 210,
                    "Prismatic Pine": 211,
                    "Spiraling Lights": 212,
                    "Twisting Lights": 213,
                    "Stardust Pathway": 214,
                    "Flurry Rush": 215,
                    "Spark of Smissmas": 216,
                    "Polar Forecast": 218,
                    "Shining Stag": 219,
                    "Holiday Horns": 220,
                    "Ardent Antlers": 221,
                    "Festive Lights": 223,
                    "Crustacean Sensation": 224,
                    "Frosted Decadence": 226,
                    "Sprinkled Delights": 228,
                    "Terrestrial Favor": 229,
                    "Tropical Thrill": 230,
                    "Flourishing Passion": 231,
                    "Dazzling Fireworks": 232,
                    "Blazing Fireworks": 233,
                    "Shimmering Fireworks": 234,
                    "Twinkling Fireworks": 235,
                    "Sparkling Fireworks": 236,
                    "Glowing Fireworks": 237,
                    "Glimmering Fireworks": 238,
                    "Flying Lights": 239,
                    "Limelight": 241,
                    "Shining Star": 242,
                    "Cold Cosmos": 243,
                    "Refracting Fractals": 244,
                    "Startrance": 245,
                    "Starlush": 247,
                    "Starfire": 248,
                    "Stardust": 249,
                    "Contagious Eruption": 250,
                    "Daydream Eruption": 251,
                    "Volcanic Eruption": 252,
                    "Divine Sunlight": 253,
                    "Audiophile": 254,
                    "Soundwave": 255,
                    "Synesthesia": 256,
                    "Haunted Kraken": 257,
                    "Eerie Kraken": 258,
                    "Soulful Slice": 259,
                    "Horsemann's Hack": 260,
                    "Haunted Forever!": 261,
                    "Forever and Forever!": 263,
                    "Cursed Forever!": 264,
                    "Moth Plague": 265,
                    "Malevolent Monoculi": 266,
                    "Haunted Wick": 267,
                    "Wicked Wick": 269,
                    "Spectral Wick": 270,
                    "Musical Maelstrom": 271,
                    "Verdant Virtuoso": 272,
                    "Silver Serenade": 273,
                    "Cosmic Constellations": 274,
                    "Dazzling Constellations": 276,
                    "Tainted Frost": 277,
                    "Starlight Haze": 278,
                    "Hard Carry": 279,
                    "Jellyfish Field": 281,
                    "Jellyfish Hunter": 283,
                    "Jellyfish Jam": 284,
                    "Global Clusters": 285,
                    "Celestial Starburst": 286,
                    "Sylicone Succiduous": 287,
                    "Sakura Smoke Bomb": 288,
                    "Treasure Trove": 289,
                    "Bubble Breeze": 290,
                    "Fireflies": 291,
                    "Mountain Halo": 292,
                    "Celestial Summit": 293,
                    "Stellar Ascent": 294,
                    "Sapped": 295,
                    "Hellspawned Horns": 297,
                    "Demonic Impaler": 299,
                    "Revenant's Rack": 300,
                    "Sixth Sense": 301,
                    "Amygdala": 303,
                    "The Bone Zone": 304,
                    "Arachne's Web": 305,
                    "Acidic Climate": 306,
                    "Otherworldly Weather": 307,
                    "Nightmarish Storm": 308,
                    "Icestruck": 309,
                    "Goldstruck": 311,
                    "Radiant Rivalry": 312,
                    "Radiant Legacy": 314,
                    "Frosty Flavours": 315,
                    "Mint Frost": 317,
                    "North Star": 318,
                    "Prettiest Star": 320,
                    "Festive Falling Star": 321,
                    "Lunar Lights": 322,
                    "Fairy Lights": 324,
                    "Natural Lights": 325,
                    "Loyalist's Coronet": 327,
                    "Knight's Prideful Spirit": 329,
                    "Baron's Cherished Chaplet": 330,
                    "Lure of the Deep": 331,
                    "Violent Viridian": 333,
                    "Magenta Monstrum": 334,
                    "Rainbow Reverie": 335,
                    "Cuban Smoke": 336,
                    "Melting Mohawk": 337,
                    "Scorched Scalp": 339,
                    "Ignited Crest": 340,
                    "Rare Shine": 341,
                    "Distant Drift": 342,
                    "Warp Drive": 344,
                    "Overdrive": 345,
                    "Butterfly Season": 346,
                    "Psycho-Delic": 348,
                    "Bewitching Bugs": 349,
                    "Spectral Fire": 350,
                    "Galactic Flame": 351,
                    "Revived Recharge": 352,
                    "Undead Electricity": 353,
                    "Frankencharged": 354,
                    "Phantom Plague": 355,
                    "Haunting Haze": 356,
                    "Vicious Vampires": 357,
                    "Ravenous Ravens": 358,
                    "Delightful Doves": 359,
                    "Searing Stove": 360,
                    "Über Blaze": 362,
                    "Sizzling": 364,
                    "Crystal Crown": 365,
                    "Halcyon Halo": 367,
                    "Ghosts of Smissmas Time": 368,
                    "Aurora Skies": 369,
                    "Shining Bokeh": 370,
                    "Playful Aurora": 371,
                    "Frisky Morning": 372,
                    "Drunkard": 373,
                    "Blades of Betrayal": 374,
                    "Death's Daggers": 376,
                    "Fully Charged": 377,
                    "Overcharged": 379,
                    "Piercing Headache": 380,
                    "Decimating Wind": 381,
                    "Ocean Swirl": 382,
                    "Toxic Swirl": 384,
                    "Candle Flame": 385,
                    "Sizzling Aroma": 387,
                    "Toxic Aroma": 389,
                    "Current Conductor": 390,
                    "Sandy": 392,
					"Chromatic Blaze":393,
					"Frostfire":394,
					"Spectrum Inferno":395,
					"Calm Snowfall":396,
					"Team Recognition":397,
					"Old Hire":399,
					"Analog Fortress":401,
					"Winter Whiteout":402,
					"Midnight Frostfall":403,
					"Twilight Snowfall":404,
					"Cryogenic":405,
	                "Umbral Lights":407,
	                "Polar Prism":408,
	                "Solar Singed":409,
	                "Floral Growth":410,
	                "Stellar Orbit":412,
	                "Blissful Butterflies":413,
	                "Wispful Wings":415,
                    "Hot": 701,
                    "Isotope": 702,
                    "Cool": 703,
                    "Energy Orb": 704,
                    "Showstopper": 3001,
                    "Holy Grail": 3003,
                    "'72": 3004,
                    "Fountain of Delight": 3005,
                    "Screaming Tiger": 3006,
                    "Skill Gotten Gains": 3007,
                    "Midnight Whirlwind": 3008,
                    "Silver Cyclone": 3009,
                    "Mega Strike": 3010,
                    "Haunted Phantasm": 3011,
                    "Ghastly Ghosts": 3012,
                    "Hellish Inferno": 3013,
                    "Spectral Swirl": 3014,
                    "Infernal Flames": 3015,
                    "Infernal Smoke": 3016,
                    "Acidic Bubbles of Envy": 3017,
                    "Flammable Bubbles of Attraction": 3018,
                    "Poisonous Bubbles of Regret": 3019,
                    "Roaring Rockets": 3020,
                    "Spooky Night": 3021,
                    "Ominous Night": 3022,
                    "Bewitched": 3023,
                    "Accursed": 3024,
                    "Enchanted": 3025,
                    "Static Mist": 3026,
                    "Eerie Lightning": 3027,
                    "Terrifying Thunder": 3028,
                    "Jarate Shock": 3029,
                    "Nether Void": 3030,
                    "Good-Hearted Goodies": 3031,
                    "Wintery Wisp": 3032,
                    "Arctic Aurora": 3033,
                    "Winter Spirit": 3034,
                    "Festive Spirit": 3035,
                    "Magical Spirit": 3036,
                    "Spectral Escort": 3037,
                    "Astral Presence": 3038,
                    "Arcane Assistance": 3039,
                    "Emerald Allurement": 3041,
                    "Pyrophoric Personality": 3042,
                    "Spellbound Aspect": 3043,
                    "Static Shock": 3044,
                    "Veno Shock": 3045,
                    "Toxic Terrors": 3046,
                    "Arachnid Assault": 3047,
                    "Creepy Crawlies": 3048,
                    "Delightful Star": 3049,
                    "Frosted Star": 3050,
                    "Apotheosis": 3051,
                    "Ascension": 3052,
                    "Reindoonicorn Rancher": 3053,
                    "Twinkling Lights": 3055,
                    "Shimmering Lights": 3056,
                    "Spectral Shackles": 3059,
                    "Cursed Confinement": 3060,
                    "Cavalier de Carte": 3061,
                    "Hollow Flourish": 3063,
                    "Magic Shuffle": 3064,
                    "Vigorous Pulse": 3065,
                    "Thundering Spirit": 3066,
                    "Galvanic Defiance": 3067,
                    "Wispy Halos": 3068,
                    "Nether Wisps": 3069,
                    "Aurora Borealis": 3070,
                    "Aurora Australis": 3071,
                    "Aurora Polaris": 3072,
                    "Amethyst Winds": 3073,
                    "Golden Gusts": 3074,
                    "Smissmas Swirls": 3075,
                    "Minty Cypress": 3077,
                    "Pristine Pine": 3078,
                    "Sparkly Spruce": 3079,
                    "Festive Fever": 3081,
                    "Golden Glimmer": 3083,
                    "Frosty Silver": 3084,
                    "Glamorous Dazzle": 3085,
                    "Sublime Snowstorm": 3087,
                    "Marigold Ritual": 3088,
                    "Pungent Poison": 3090,
                    "Blazed Brew": 3091,
                    "Mysterious Mixture": 3092,
                    "Linguistic Deviation": 3093,
                    "Aurelian Seal": 3094,
                    "Runic Imprisonment": 3095,
                    "Prismatic Haze": 3097,
                    "Rising Ritual": 3098,
                    "Bloody Grip": 3100,
                    "Toxic Grip": 3102,
                    "Infernal Grip": 3103,
                    "Death Grip": 3104,
                    "Charged Arcane": 3105,
                    "Thunderous Rage": 3106,
                    "Convulsive Fiery": 3107,
                    "Festivized Formation": 3108,
                    "Twirling Spirits": 3110,
                    "Squash n' Twist": 3111,
                    "Midnight Sparklers": 3112,
                    "Boundless Blizzard": 3113,
                    "Solar Scorched": 3114,
                    "Deepsea Rave": 3115,
                    "Blooming Beacon": 3117,
                    "Beaming Beacon": 3118,
                    "Blazing Beacon": 3119,
                    "Floppin' Frenzy": 3120,
                    "Pastel Trance": 3121,
                    "Wildflower Meadows": 3123,
                    "Deep-sea Devourer": 3124,
                    "Eldritch Horror": 3125,
                    "Autumn Leaves": 3126,
                    "Dead Man's Party": 3127,
                    "Potion Explosion": 3128,
                    "Haunted Cremation": 3129,
                    "Cremation": 3130,
                    "Snowfall": 3131,
                    "Galactic Connection": 3132,
                    "Dark Twilight": 3134,
                    "Eldritch Rift": 3135,
                    "Selfless Sensation": 3136,
                    "Distant Desire": 3137,
                    "Glamorous Glance": 3138,
                    "Permafrost Essence": 3139,
                    "Arctic Delight": 3141,
                    "Winning Spirit": 3142,
                    "Petal Prance": 3143,
                    "Dragonflies' Embrace": 3145,
                    "Dragonflies' Nature": 3147,
                    "Dragonflies' Lucent": 3148,
                    "Electrocution": 3149,
                    "Distress Signal": 3151,
                    "Carioca's Call": 3153,
                    "Fiesta Royale": 3154,
                    "Grand Jubilee": 3156,
                    "Elemental": 3157,
                    "Godlike": 3159,
                    "Teamwork Valorance": 3160,
                    "Legacy Logo": 3162,
                    "Desert Wind": 3163,
                    "Monsoon Season": 3164,
                    "Bountiful Riches": 3165,
                    "Luxurious Lover": 3167,
                    "Amatory": 3168,
                    "Electrum": 3170,
                    "Sakura Blessings": 3171,
                    "Violent Violets": 3173,
                    "Power Pressure": 3174,
                    "Magnifying Momentum": 3176,
                    "Charging Catalyst": 3177,
                    "Amplifying Aura": 3178,
                    "Mystic Fusion": 3179,
                    "Obnoxious Confetti": 3180,
                    "Lovable Confetti": 3181,
                    "Confetti Celebration": 3182,
                    "Heavy Rain": 3183,
                    "Pumpkin Patch": 3184,
                    "Snowy Day": 3185,
                    "Snowy Spirit": 3186,
                    "Lavender Sensation": 3188,
                    "Verdant Phenomenon": 3189,
                    "Award Winning": 3190,
                    "Operatic Triumph": 3192,
                    "Tangled Lights": 3193,
                    "Seamine": 3194,
                    "Iconic Outline": 3196,
                    "Subtle Silhouette": 3198,
                    "Ocean Reef": 3199,
                    "Lost Signal": 3200,
                    "Summer Wave": 3201,
                    "Shark Attack": 3202,
                    "Hazardous Gas": 3203,
                    "Phantasmal Fog": 3204,
                    "Split Malice": 3206,
                    "Void Crawlers": 3208,
                    "Fossil Fueled": 3209,
                    "Tar Pit": 3210,
                    "Morbidly Beast": 3211,
					"Snow Dome":3213,
					"Scorching Sensation":3215,
					"Burning Sensation":3216,
					"Galactic Dust":3217,
					"Galactic Cloud":3218,
					"Aurora Aura":3219,
					"Northern Nights":3221,
					"Chilling Mist":3222,
					"Circuit Break":3223,
	                "Wheat Field":3224,
	                "Luminous Drift":3225,
	                "Luminous Shift":3227,
	                "Showtime Spotlights":3228,
	                "Deep Dive":3229
    };

    const WP_WEAPONS = {
    standard: {
        "Primary": ["Scattergun", "Shortstop", "Soda Popper", "Rocket Launcher", "Black Box", "Air Strike", "Flame Thrower", "Degreaser", "Grenade Launcher", "Loch-n-Load", "Loose Cannon", "Iron Bomber", "Minigun", "Brass Beast", "Tomislav", "Rescue Ranger", "Crusader's Crossbow", "Sniper Rifle", "Bazaar Bargain"],
        "Secondary": ["Winger", "Detonator", "Scorch Shot", "Stickybomb Launcher", "Family Business", "Medi Gun", "SMG", "Shotgun", "Panic Attack", "Pistol", "Reserve Shooter", "Revolver" ],
        "Melee": ["Holy Mackerel", "Disciplinary Action", "Powerjack", "Back Scratcher", "Scotsman's Skullcutter", "Claidheamh Mòr", "Persian Persuader", "Wrench", "Jag", "Übersaw", "Amputator", "Shahanshah", "Knife"],
        "Base": ["War Paint"]
    },
    dragonSlayer: { // pk: 390
        "Primary": ["Scattergun", "Rocket Launcher", "Dragon's Fury", "Grenade Launcher", "Minigun", "Sniper Rifle"],
        "Secondary": ["Medi Gun", "Shotgun"],
        "Melee": ["Knife"],
        "Base": ["War Paint"]
    }
};

    const SHEEN_COLORS = {
        "Team Shine": "#FF4D4D",
        "Deadly Daffodil": "#E6E600",
        "Manndarin": "#FF7E00",
        "Mean Green": "#4DFF4D",
        "Agonizing Emerald": "#00CC00",
        "Villainous Violet": "#9933FF",
        "Hot Rod": "#FF66FF"
    };

    const KILLSTREAKER_ICONS = {
        "Fire Horns": "🔥",
        "Cerebral Discharge": "⚡",
        "Tornado": "🌪️",
        "Flames": "🔥",
        "Singularity": "🌌",
        "Incinerator": "☄️",
        "Hypno-Beam": "🌀"
    };

    const HIGH_TIER_KILLSTREAKERS = ["Fire Horns", "Tornado"];

    const PART_GRADES = {
        reinforced: ["Robot Emotion Detector", "Robot Bomb Stabilizer", "Robot Humor Suppression Pump"],
        battleWorn: ["Robot Taunt Processor", "Robot Money Furnace", "Robot KB-808"],
        pristine: ["Robot Brainstorm Bulb", "Robot Currency Digester"]
    };

    const FABRICATOR_REQUIREMENTS = {
        specialized: { weapons: 1, battleWorn: 24, reinforced: 5, pristine: 0 },
        professional: { weapons: 2, battleWorn: 16, reinforced: 6, pristine: 3 }
    };

    const WEARS = ["(Factory New)", "(Minimal Wear)", "(Field-Tested)", "(Well-Worn)", "(Battle Scarred)"];
    const SORTED_WEAPON_KEYS = Object.keys(WEAPON_INDEX_MAP).sort((a, b) => b.length - a.length);

    // =========================================================================
    // 2. SETTINGS (localStorage — reuses existing scm-helper keys)
    // =========================================================================
    const DEFAULTS = {
        keyPrice: 70.00,
        refPrice: 80.00,
        showKeys: true,
        showFees: true,
        showRef: false,
        hideItemDetails: false,
        hideSaleGraph: false
    };

    function getBoolSetting(key, defaultValue) {
        const val = localStorage.getItem(key);
        if (val === null) return defaultValue;
        return val === 'true';
    }

    function getNumSetting(key, defaultValue) {
        const val = parseFloat(localStorage.getItem(key));
        return Number.isFinite(val) && val > 0 ? val : defaultValue;
    }

    function loadSettings() {
        return {
            keyPrice: getNumSetting('keyPrice', DEFAULTS.keyPrice),
            refPrice: getNumSetting('refPrice', DEFAULTS.refPrice),
            showKeys: getBoolSetting('showKeys', DEFAULTS.showKeys),
            showFees: getBoolSetting('showFees', DEFAULTS.showFees),
            showRef: getBoolSetting('showRef', DEFAULTS.showRef),
            hideItemDetails: getBoolSetting('hideItemDetails', DEFAULTS.hideItemDetails),
            hideSaleGraph: getBoolSetting('hideSaleGraph', DEFAULTS.hideSaleGraph)
        };
    }

    function saveSettings(settings) {
        localStorage.setItem('keyPrice', String(settings.keyPrice));
        localStorage.setItem('refPrice', String(settings.refPrice));
        localStorage.setItem('showKeys', String(settings.showKeys));
        localStorage.setItem('showFees', String(settings.showFees));
        localStorage.setItem('showRef', String(settings.showRef));
        localStorage.setItem('hideItemDetails', String(settings.hideItemDetails));
        localStorage.setItem('hideSaleGraph', String(settings.hideSaleGraph));
    }

    // =========================================================================
    // 3. MULTI-LOCALE PRICE PARSER & KEY/METAL CONVERTER
    // =========================================================================
    function parseSafeNumber(input) {
        if (!input) return 0;
        if (typeof input === 'number') return Number.isFinite(input) ? input : 0;

        const firstLine = input.toString().trim().split('\n')[0];
        const match = firstLine.match(/\d[\d.,]*/);
        if (!match) return 0;

        let clean = match[0].replace(/[.,]+$/, '');
        if (!clean) return 0;

        if (clean.includes(',') && clean.includes('.')) {
            if (clean.lastIndexOf(',') > clean.lastIndexOf('.')) {
                clean = clean.replace(/\./g, '').replace(',', '.');
            } else {
                clean = clean.replace(/,/g, '');
            }
        } else if (clean.includes(',')) {
            const parts = clean.split(',');
            const lastPart = parts[parts.length - 1];
            if (parts.length > 2 || lastPart.length === 3) {
                clean = clean.replace(/,/g, '');
            } else {
                clean = clean.replace(',', '.');
            }
        } else if (clean.includes('.')) {
            const parts = clean.split('.');
            const lastPart = parts[parts.length - 1];
            if (parts.length > 2 || lastPart.length === 3) {
                clean = clean.replace(/\./g, '');
            }
        }

        const parsed = parseFloat(clean);
        return Number.isFinite(parsed) ? parsed : 0;
    }

    function buildConvertedHtml(price, settings) {
        const keys = price / settings.keyPrice;
        let html = '';

        if (settings.showKeys) {
            html += `<div class="re-scm-line-keys">≈ ${keys.toFixed(2)} keys</div>`;
        }

        if (settings.showFees) {
            const keysAfterFees = (keys * 0.87).toFixed(2);
            html += `<div class="re-scm-line-fees">≈ ${keysAfterFees} keys</div>`;
        }

        if (settings.showRef) {
            const totalRef = Math.round(keys * settings.refPrice * 10) / 10;
            const mixedKeys = Math.floor(totalRef / settings.refPrice);
            const mixedRef = Math.round((totalRef % settings.refPrice) * 10) / 10;

            const refParts = [];
            if (mixedKeys > 0) {
                refParts.push(`${mixedKeys} key${mixedKeys > 1 ? 's' : ''}`);
            }
            if (mixedRef > 0 || mixedKeys === 0) {
                refParts.push(`${mixedRef} ref`);
            }
            html += `<div class="re-scm-line-ref">≈ ${refParts.join(' ')}</div>`;
        }

        return html;
    }

    function upsertDisplay({ mountParent, insertBeforeEl = null, rawText, extraClasses = '', settings, forceRefresh }) {
        if (!mountParent) return;

        const existing = mountParent.querySelector(`:scope > .${DISPLAY_CLASS}`);
        if (!forceRefresh && existing && existing.dataset.rescmRaw === rawText) {
            return;
        }

        const price = parseSafeNumber(rawText);
        if (!price) {
            if (existing) existing.remove();
            return;
        }

        const html = buildConvertedHtml(price, settings);
        if (existing) {
            existing.innerHTML = html;
            existing.dataset.rescmRaw = rawText;
        } else {
            const div = document.createElement('div');
            div.className = `${DISPLAY_CLASS}${extraClasses ? ' ' + extraClasses : ''}`;
            div.dataset.rescmRaw = rawText;
            div.innerHTML = html;

            if (insertBeforeEl && insertBeforeEl.parentNode === mountParent) {
                mountParent.insertBefore(div, insertBeforeEl);
            } else {
                mountParent.appendChild(div);
            }
        }
    }

    function isListingPriceNextSibling(el) {
        if (!el) return false;
        if (el.tagName === 'BUTTON' && el.getAttribute('data-accent-color') === 'green') {
            return true;
        }
        if (el.tagName === 'SPAN' && (el.getAttribute('style') || '').includes('--color-accent-9')) {
            return true;
        }
        return false;
    }

    function collectPriceTargets() {
        const targets = [];

        // A. Grid table rows: /market/history (price), /market/activelistings (price), /market/buyorders (bid)
        const gridSelector = [
            'div[style*="--grid-column: price"]',
            'div[style*="--grid-column:price"]',
            'div[style*="--grid-column: bid"]',
            'div[style*="--grid-column:bid"]'
        ].join(', ');

        document.querySelectorAll(gridSelector).forEach((cell) => {
            const tooltipSpan = cell.querySelector('.tool-tip-source span');
            if (tooltipSpan) {
                const colContainer =
                    cell.querySelector('div[style*="--direction: column"], div[style*="--direction:column"]') || cell;
                targets.push({
                    mountParent: colContainer,
                    insertBeforeEl: null,
                    rawText: (tooltipSpan.textContent || '').trim(),
                    extraClasses: 're-scm-align-left'
                });
                return;
            }

            const span = cell.querySelector('span');
            if (span) {
                targets.push({
                    mountParent: cell,
                    insertBeforeEl: null,
                    rawText: (span.textContent || '').trim(),
                    extraClasses: 're-scm-align-center'
                });
            }
        });

        // B. Individual listings (Grid Cards, List Rows, & Detailed Modals — Buyable + My Listing)
        document.querySelectorAll('span[style*="--color-text-body-title"]').forEach((priceSpan) => {
            if (!isListingPriceNextSibling(priceSpan.nextElementSibling)) return;

            const rawText = (priceSpan.textContent || '').trim();

            // Case B1: Detailed listing modal
            const modal = priceSpan.closest('[data-elevation="3"]');
            if (modal) {
                const priceGroup = priceSpan.parentElement;
                const priceBar = priceGroup && priceGroup.parentElement;
                const rightPane = priceBar && priceBar.parentElement;
                if (!rightPane) return;

                const alignClass = priceBar.children.length > 1 ? 're-scm-align-right' : 're-scm-align-left';
                targets.push({
                    mountParent: rightPane,
                    insertBeforeEl: priceBar.nextElementSibling,
                    rawText,
                    extraClasses: `${alignClass} re-scm-modal-price`
                });
                return;
            }

            // Case B2: Grid card (/market/listings/* & /market/search direct-buy / My Listing)
            const card = priceSpan.closest(GRID_CARD_SELECTOR);
            if (card && card.lastElementChild) {
                targets.push({
                    mountParent: card.lastElementChild,
                    insertBeforeEl: null,
                    rawText,
                    extraClasses: 're-scm-align-right'
                });
                return;
            }

            // Case B3: List view row (/market/listings/* & /market/search description results)
            const listRow = priceSpan.closest(LIST_ROW_SELECTOR);
            if (listRow) {
                const priceRow = priceSpan.parentElement;
                const priceCol = priceRow && priceRow.parentElement;
                if (priceCol) {
                    targets.push({
                        mountParent: priceCol,
                        insertBeforeEl: null,
                        rawText,
                        extraClasses: 're-scm-align-right re-scm-list-price'
                    });
                }
            }
        });

        // C1. Search results aggregated item cards — Grid view ("From NT$3.00")
        document.querySelectorAll('div[style*="--color-dull-8"] > span[style*="--color-text-body-subtitle"]').forEach((priceSpan) => {
            const pill = priceSpan.parentElement;
            const cardFooter = pill && pill.parentElement;
            if (!cardFooter) return;

            targets.push({
                mountParent: cardFooter,
                insertBeforeEl: null,
                rawText: (priceSpan.textContent || '').trim(),
                extraClasses: 're-scm-align-center'
            });
        });

        // C2. Search results aggregated item rows — List view ("From NT$3.00")
        document.querySelectorAll('a[href*="/market/listings/"] button[data-accent-color="dull"] > span[style*="--color-text-body-title"]').forEach((priceSpan) => {
            const dullBtn = priceSpan.parentElement;
            const rightGroup = dullBtn && dullBtn.parentElement;
            if (!rightGroup) return;

            targets.push({
                mountParent: rightGroup,
                insertBeforeEl: dullBtn,
                rawText: (priceSpan.textContent || '').trim(),
                extraClasses: 're-scm-align-right'
            });
        });

        return targets;
    }

    function updateKeyPrices(forceRefresh = false) {
        const settings = loadSettings();
        const anyEnabled = settings.showKeys || settings.showFees || settings.showRef;

        if (!anyEnabled) {
            document.querySelectorAll(`.${DISPLAY_CLASS}`).forEach((el) => el.remove());
            return;
        }

        const targets = collectPriceTargets();
        targets.forEach((target) => {
            upsertDisplay({
                ...target,
                settings,
                forceRefresh
            });
        });
    }

    // =========================================================================
    // 4. UI VISIBILITY CONTROLS (Item Details & Sale Graph — hide via CSS only)
    // =========================================================================
    function applyVisibilitySettings(triggerResize = false) {
        const settings = loadSettings();

        // 1. Item Details hero + tags block (keeps breadcrumbs above it)
        document.querySelectorAll('div[style*="--color-dull-4"]').forEach((heroBox) => {
            if (!heroBox.querySelector('h2') || !heroBox.querySelector('div[style*="--img-url"]')) return;
            const detailsWrapper = heroBox.parentElement;
            if (!detailsWrapper) return;
            detailsWrapper.classList.toggle(HIDDEN_CLASS, settings.hideItemDetails);
        });

        // 2. Sale Graph block ("Median Sale Prices" + Recharts graph; keeps "Place an order:" below it)
        document.querySelectorAll('.recharts-wrapper').forEach((chart) => {
            const chartCard = chart.parentElement;
            const graphSection = chartCard && chartCard.parentElement;
            if (!graphSection || !graphSection.querySelector('h2')) return;
            const wasHidden = graphSection.classList.contains(HIDDEN_CLASS);
            graphSection.classList.toggle(HIDDEN_CLASS, settings.hideSaleGraph);

            // Trigger Recharts resize when un-hiding so SVG recalculates width cleanly
            if (triggerResize && wasHidden && !settings.hideSaleGraph) {
                setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
            }
        });
    }

    // =========================================================================
    // 5. REACT FIBER & DESCRIPTION PARSERS (Always Enabled)
    // =========================================================================
    function extractCardListing(el) {
        const target = el.wrappedJSObject || el;
        const fk = Object.keys(target).find((k) => k.startsWith('__reactFiber$'));
        if (!fk) return null;

        let fiber = target[fk];
        for (let i = 0; fiber && i < 15; i++, fiber = fiber.return) {
            const props = fiber.memoizedProps;
            if (props && props.listing && typeof props.listing === 'object') {
                return props.listing;
            }
        }
        return null;
    }

    function getDescriptionLinesFromListing(listing) {
        if (!listing || typeof listing !== 'object') return [];

        const candidates = [
            listing.descriptions,
            listing.asset && listing.asset.descriptions,
            listing.description && listing.description.descriptions,
            listing.asset_description && listing.asset_description.descriptions,
            listing.item && listing.item.descriptions,
            listing.item && listing.item.description && listing.item.description.descriptions
        ];

        let rawArr = null;
        for (const arr of candidates) {
            if (Array.isArray(arr) && arr.length) {
                rawArr = arr;
                break;
            }
        }

        if (!rawArr) {
            for (const val of Object.values(listing)) {
                if (val && typeof val === 'object' && Array.isArray(val.descriptions) && val.descriptions.length) {
                    rawArr = val.descriptions;
                    break;
                }
            }
        }

        if (!rawArr) return [];
        return rawArr
            .map((d) => (typeof d === 'string' ? d : (d && d.value) || ''))
            .filter(Boolean);
    }

    function getListingMeta(listing, fallbackName, fallbackColor) {
        const sources = [
            listing && listing.description,
            listing && listing.asset_description,
            listing && listing.asset,
            listing && listing.item && listing.item.description,
            listing && listing.item,
            listing
        ].filter((s) => s && typeof s === 'object');

        let marketName = fallbackName;
        let nameColor = fallbackColor || '';
        let appid = null;

        for (const src of sources) {
            if (!marketName || marketName === fallbackName) {
                const candidate = src.market_hash_name || src.market_name || src.name;
                if (typeof candidate === 'string' && candidate.trim()) {
                    marketName = candidate.trim();
                }
            }
            if (!nameColor && typeof src.name_color === 'string' && src.name_color.trim()) {
                nameColor = src.name_color.trim();
            }
            if (appid === null && src.appid !== undefined) {
                appid = Number(src.appid);
            }
        }

        return { marketName, nameColor, appid };
    }

    function isUnusualColor(colorStr) {
        if (!colorStr) return false;
        const c = colorStr.toLowerCase().replace(/\s+/g, '');
        return c.includes('8650ac') || c.includes('rgb(134,80,172)');
    }

    function parseEffectName(lines) {
        for (const line of lines) {
            if (line.includes('Unusual Effect:')) {
                return line.replace(/^.*Unusual Effect:\s*/, '').trim();
            }
        }
        return null;
    }

    function parseKillstreakAttributes(lines) {
        const attrs = { sheen: null, killstreaker: null };
        for (const line of lines) {
            const sheenMatch = line.match(/Sheen:\s*([^,)<]+)/);
            if (sheenMatch) attrs.sheen = sheenMatch[1].trim();
            const ksMatch = line.match(/Killstreaker:\s*([^,)<]+)/);
            if (ksMatch) attrs.killstreaker = ksMatch[1].trim();
        }
        return attrs;
    }

    function parseRequiredMaterials(lines) {
        const required = { weapons: 0, reinforced: 0, battleWorn: 0, pristine: 0 };
        for (const line of lines) {
            const partMatch = line.match(/([^,\n<]+?)\s*x\s*(\d+)/i);
            if (!partMatch) continue;

            const partName = partMatch[1].trim();
            const qty = parseInt(partMatch[2], 10);
            if (!Number.isFinite(qty)) continue;

            if (partName.includes('Killstreak Item') || partName.includes('Killstreak')) {
                required.weapons += qty;
                continue;
            }

            for (const grade of ['reinforced', 'battleWorn', 'pristine']) {
                if (PART_GRADES[grade].some((name) => partName.includes(name))) {
                    required[grade] += qty;
                    break;
                }
            }
        }
        return required;
    }

    function cleanManncoStr(str) {
        return str
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .trim()
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    }

    function formatSkinName(itemName) {
        if (itemName.includes('|')) return itemName;
        const foundWeapon = SORTED_WEAPON_KEYS.find((w) => itemName.includes(w));
        if (foundWeapon) {
            return itemName.replace(` ${foundWeapon}`, ` | ${foundWeapon}`);
        }
        if (itemName.includes('War Paint')) {
            return itemName.replace(' War Paint', ' | War Paint');
        }
        return itemName;
    }

    function makeLinkBtn(label, href, bgColor, extraClass = '') {
        const a = document.createElement('a');
        a.textContent = label;
        a.href = href;
        a.target = '_blank';
        a.rel = 'noreferrer noopener';
        a.className = `re-scm-btn${extraClass ? ' ' + extraClass : ''}`;
        a.style.background = bgColor;
        a.addEventListener('click', (e) => e.stopPropagation());
        return a;
    }

    function buildCardParts({ fullName, colorHint, descLines }) {
        const isUnusual = isUnusualColor(colorHint) || /^(Strange )?Unusual\s+/.test(fullName);
        const isPro = fullName.includes('Professional Killstreak');
        const isSpec = fullName.includes('Specialized Killstreak');
        const isKs = isPro || isSpec;

        if (!isUnusual && !isKs) {
            return { linksNode: null, badgesNode: null };
        }

        const linksWrap = document.createElement('div');
        linksWrap.className = LINKS_CLASS;
        linksWrap.addEventListener('click', (e) => e.stopPropagation());

        const linkRow1 = document.createElement('div');
        linkRow1.className = 're-scm-enh-row';

        const linkRow2 = document.createElement('div');
        linkRow2.className = 're-scm-enh-row';

        const badgesWrap = document.createElement('div');
        badgesWrap.className = BADGES_CLASS;

        // --- UNUSUAL ENHANCEMENTS ---
        if (isUnusual) {
            let quality = fullName.startsWith('Strange Unusual ') ? 'Strange Unusual' : 'Unusual';
            let itemName = fullName
                .replace(/^(Strange )?Unusual\s+/, '')
                .replace(/(Professional |Specialized )?Killstreak /g, '')
                .replace('Festivized ', '')
                .trim();

            const isSkin = WEARS.some((wear) => itemName.toLowerCase().includes(wear.toLowerCase()));
            if (isSkin) {
                if (quality !== 'Strange Unusual') quality = 'Decorated Weapon';
                itemName = formatSkinName(itemName);
            }

            const isUnusualifier = itemName.includes('Unusualifier');
            let tauntId = null;
            let tauntCleanName = '';
            if (isUnusualifier) {
                tauntCleanName = itemName.replace(/^Taunt: /, '').replace(/ Unusualifier$/, '').trim();
                tauntId = TAUNT_INDEX_MAP[tauntCleanName] || null;
            }

            const effectName = parseEffectName(descLines);
            const effectId = effectName ? EFFECT_MAP[effectName] : null;

            const bptfHref = isUnusualifier
                ? `https://backpack.tf/stats/Unusual/Unusualifier/Tradable/Non-Craftable/${tauntId || ''}`
                : `https://backpack.tf/stats/${encodeURIComponent(quality)}/${encodeURIComponent(itemName)}/Tradable/Craftable${effectId ? '/' + effectId : ''}`;
            linkRow1.appendChild(makeLinkBtn('BPTF', bptfHref, '#587a91'));

            if (isUnusualifier && tauntCleanName) {
                linkRow1.appendChild(
                    makeLinkBtn(
                        'CLS',
                        `https://backpack.tf/classifieds?item=${encodeURIComponent(tauntCleanName)}&item_type=target`,
                        '#395163'
                    )
                );
            } else if (!isSkin) {
                let clsUrl = `https://backpack.tf/classifieds?item=${encodeURIComponent(itemName)}&quality=5`;
                if (effectId) clsUrl += `&particle=${effectId}`;
                if (quality === 'Strange Unusual') clsUrl += '&elevated=11';
                linkRow1.appendChild(makeLinkBtn('CLS', clsUrl, '#395163'));
            }

            if (effectName) {
                const stnQuery = ('Unusual ' + effectName + ' ' + itemName.replace(' | ', ' ')).replace(/\s+/g, '+');
                linkRow1.appendChild(makeLinkBtn('STN', `https://stntrading.eu/item/tf2/${stnQuery}`, '#22b14c'));

                if (!isSkin) {
                    const mEffect = cleanManncoStr(effectName);
                    const mQuality = cleanManncoStr(quality);
                    const mHat = cleanManncoStr(itemName);
                    linkRow1.appendChild(
                        makeLinkBtn('MCS', `https://mannco.store/item/440-${mEffect}-${mQuality}-${mHat}`, '#2596be')
                    );
                }

                const effectBadge = document.createElement('span');
                effectBadge.className = 're-scm-badge re-scm-effect-badge';
                effectBadge.textContent = effectName;
                badgesWrap.appendChild(effectBadge);
            }

            if (isSkin && itemName.includes(' | ') && effectName) {
                const nameParts = itemName.split(' | ');
                const wearMatch = itemName.match(/\(([^)]+)\)$/);
                const wear = wearMatch ? wearMatch[0] : '';

                const wpHref = `https://backpack.tf/stats/${encodeURIComponent(quality)}/${encodeURIComponent(nameParts[0] + ' | War Paint ' + wear)}/Tradable/Craftable${effectId ? '/' + effectId : ''}`;
                linkRow2.appendChild(makeLinkBtn('WP', wpHref, '#8650ac', 're-scm-btn-sub'));

                const wpStnQuery = ('Unusual ' + effectName + ' ' + nameParts[0] + ' War Paint ' + wear).replace(/\s+/g, '+');
                linkRow2.appendChild(makeLinkBtn('STNWP', `https://stntrading.eu/item/tf2/${wpStnQuery}`, '#8650ac', 're-scm-btn-sub'));
            }
        }

        // --- KILLSTREAK & FABRICATOR ENHANCEMENTS ---
        if (isKs) {
            const isFab = fullName.includes('Fabricator');
            const isKit = fullName.includes('Kit') && !isFab;
            const isWeapon = !isKit && !isFab;

            if (!isUnusual) {
                let bptfUrl = '';
                let clsUrl = '';

                if (isWeapon) {
                    let quality = 'Unique';
                    let itemName = fullName;

                    if (fullName.startsWith('Strange ')) {
                        quality = 'Strange';
                        itemName = fullName.replace(/^Strange\s+/, '');
                    } else if (fullName.startsWith('Vintage ')) {
                        quality = 'Vintage';
                        itemName = fullName.replace(/^Vintage\s+/, '');
                    } else if (fullName.startsWith('Genuine ')) {
                        quality = 'Genuine';
                        itemName = fullName.replace(/^Genuine\s+/, '');
                    }

                    const isSkin = WEARS.some((wear) => itemName.toLowerCase().includes(wear.toLowerCase()));
                    if (isSkin) {
                        if (quality === 'Unique') quality = 'Decorated Weapon';
                        itemName = formatSkinName(itemName);
                    }

                    bptfUrl = `https://backpack.tf/stats/${quality}/${encodeURIComponent(itemName)}/Tradable/Craftable`;
                } else {
                    const weaponName = fullName
                        .replace('Professional Killstreak ', '')
                        .replace('Specialized Killstreak ', '')
                        .replace(' Kit Fabricator', '')
                        .replace(' Kit', '')
                        .trim();

                    const weaponIndex = WEAPON_INDEX_MAP[weaponName];
                    if (weaponIndex) {
                        const ksTier = isPro ? '3' : '2';
                        if (isKit) {
                            const ksName = isPro ? 'Professional' : 'Specialized';
                            bptfUrl = `https://backpack.tf/stats/Unique/${ksName}%20Killstreak%20Kit/Tradable/Non-Craftable/${ksTier}-${weaponIndex}`;
                        } else if (isFab) {
                            const fabDef = isPro ? '6526' : '6523';
                            bptfUrl = `https://backpack.tf/stats/Unique/Fabricator/Tradable/Craftable/${fabDef}-6-${weaponIndex}`;
                        }

                        const craftableValue = isKit ? '-1' : '1';
                        clsUrl = `https://backpack.tf/classifieds?item=${encodeURIComponent(weaponName)}&craftable=${craftableValue}&killstreak_tier=${ksTier}&item_type=target`;
                    }
                }

                if (bptfUrl) linkRow2.appendChild(makeLinkBtn('BPTF', bptfUrl, '#587a91'));
                if (clsUrl) linkRow2.appendChild(makeLinkBtn('CLS', clsUrl, '#395163'));
            }

            const ksData = parseKillstreakAttributes(descLines);
            if (ksData.sheen || ksData.killstreaker) {
                const indicator = document.createElement('span');
                indicator.className = 're-scm-badge re-scm-ks-badge';

                let html = '';
                if (ksData.sheen) {
                    const color = SHEEN_COLORS[ksData.sheen] || '#FFF';
                    html += `<span style="color: ${color}; font-size: 12px; line-height: 1;">●</span><span>${ksData.sheen}</span>`;
                }
                if (ksData.killstreaker) {
                    const icon = KILLSTREAKER_ICONS[ksData.killstreaker] || '✨';
                    const isHighTier = HIGH_TIER_KILLSTREAKERS.includes(ksData.killstreaker);
                    const ksClass = isHighTier ? 're-scm-gold-glow' : '';
                    html += `<span class="${ksClass}" style="margin-left: 3px;">${icon} ${ksData.killstreaker}</span>`;
                }
                indicator.innerHTML = html;
                badgesWrap.appendChild(indicator);
            }

            if (isFab && descLines.length > 0) {
                const requirements = parseRequiredMaterials(descLines);
                const defaults = isPro ? FABRICATOR_REQUIREMENTS.professional : FABRICATOR_REQUIREMENTS.specialized;
                const prefilled = {
                    reinforced: defaults.reinforced - requirements.reinforced,
                    battleWorn: defaults.battleWorn - requirements.battleWorn,
                    pristine: defaults.pristine - requirements.pristine,
                    weapons: defaults.weapons - requirements.weapons
                };

                const parts = [];
                if (prefilled.reinforced > 0) parts.push(`-${prefilled.reinforced} R`);
                if (prefilled.battleWorn > 0) parts.push(`-${prefilled.battleWorn} B`);
                if (prefilled.pristine > 0) parts.push(`-${prefilled.pristine} P`);
                if (prefilled.weapons > 0) parts.push(`-${prefilled.weapons} wep`);

                if (parts.length > 0) {
                    const shouldGlow = prefilled.battleWorn > 10 || prefilled.pristine >= 2 || prefilled.weapons > 0;
                    const badge = document.createElement('span');
                    badge.className = `re-scm-badge re-scm-fab-badge${shouldGlow ? ' re-scm-gold-glow-box' : ''}`;
                    badge.textContent = parts.join(' ');
                    badgesWrap.appendChild(badge);
                }
            }
        }

        if (linkRow1.childElementCount > 0) linksWrap.appendChild(linkRow1);
        if (linkRow2.childElementCount > 0) linksWrap.appendChild(linkRow2);

        return {
            linksNode: linksWrap.childElementCount > 0 ? linksWrap : null,
            badgesNode: badgesWrap.childElementCount > 0 ? badgesWrap : null
        };
    }

    function syncMount(mountParent, className, newNode, sig, insertBeforeEl = null) {
        if (!mountParent) return;
        const existing = mountParent.querySelector(`:scope > .${className}`);
        if (!newNode) {
            if (existing) existing.remove();
            return;
        }
        newNode.dataset.rescmSig = sig;
        if (existing) {
            existing.replaceWith(newNode);
        } else if (insertBeforeEl && insertBeforeEl.parentNode === mountParent) {
            mountParent.insertBefore(newNode, insertBeforeEl);
        } else {
            mountParent.appendChild(newNode);
        }
    }

    function updateListingEnhancements(forceRefresh = false) {
        // 1. Grid View Listing Cards (badges below name, link buttons in footer)
        document.querySelectorAll(GRID_CARD_SELECTOR).forEach((card) => {
            if (card.closest('a[href*="/market/listings/"]')) return;

            const listing = extractCardListing(card);
            if (!listing) return;

            const titleSpan = card.querySelector('span[style*="--line-clamp"]');
            const colorBar = card.querySelector('div[style*="--item-color"]');
            const fallbackName = titleSpan ? (titleSpan.textContent || '').trim() : '';
            const fallbackColor = colorBar ? (colorBar.getAttribute('style') || '') : '';

            const meta = getListingMeta(listing, fallbackName, fallbackColor);
            if (meta.appid !== null && meta.appid !== 440) return;
            if (!meta.marketName) return;

            const descLines = getDescriptionLinesFromListing(listing);
            const cardHeader = card.firstElementChild;
            const cardFooter = card.lastElementChild;
            if (!cardHeader || !cardFooter) return;

            const colorHint = meta.nameColor || fallbackColor;
            const sig = `${meta.marketName}|${colorHint}|${descLines.length}|${descLines.join('§').slice(0, 300)}`;

            const existingLinks = cardFooter.querySelector(`:scope > .${LINKS_CLASS}`);
            const existingBadges = cardHeader.querySelector(`:scope > .${BADGES_CLASS}`);
            if (
                !forceRefresh &&
                ((existingLinks && existingLinks.dataset.rescmSig === sig) ||
                    (existingBadges && existingBadges.dataset.rescmSig === sig))
            ) {
                return;
            }

            const { linksNode, badgesNode } = buildCardParts({
                fullName: meta.marketName,
                colorHint,
                descLines
            });

            syncMount(cardHeader, BADGES_CLASS, badgesNode, sig, null);
            syncMount(cardFooter, LINKS_CLASS, linksNode, sig, cardFooter.firstElementChild);
        });

        // 2. List View Listing Rows (badges + link buttons stacked below item name)
        document.querySelectorAll(LIST_ROW_SELECTOR).forEach((row) => {
            if (row.closest('a[href*="/market/listings/"]')) return;

            const listing = extractCardListing(row);
            if (!listing) return;

            const titleSpan = row.querySelector('span[style*="--line-clamp"]');
            const colorBar = row.querySelector('div[style*="--item-color"]');
            const nameCol = titleSpan && titleSpan.parentElement;
            if (!nameCol) return;

            const fallbackName = (titleSpan.textContent || '').trim();
            const fallbackColor = colorBar ? (colorBar.getAttribute('style') || '') : '';

            const meta = getListingMeta(listing, fallbackName, fallbackColor);
            if (meta.appid !== null && meta.appid !== 440) return;
            if (!meta.marketName) return;

            const descLines = getDescriptionLinesFromListing(listing);
            const colorHint = meta.nameColor || fallbackColor;
            const sig = `${meta.marketName}|${colorHint}|${descLines.length}|${descLines.join('§').slice(0, 300)}`;

            const existingLinks = nameCol.querySelector(`:scope > .${LINKS_CLASS}`);
            const existingBadges = nameCol.querySelector(`:scope > .${BADGES_CLASS}`);
            if (
                !forceRefresh &&
                ((existingLinks && existingLinks.dataset.rescmSig === sig) ||
                    (existingBadges && existingBadges.dataset.rescmSig === sig))
            ) {
                return;
            }

            const { linksNode, badgesNode } = buildCardParts({
                fullName: meta.marketName,
                colorHint,
                descLines
            });

            if (linksNode) linksNode.classList.add('re-scm-list-links');

            syncMount(nameCol, BADGES_CLASS, badgesNode, sig, null);
            syncMount(nameCol, LINKS_CLASS, linksNode, sig, null);
        });

        // 3. Detailed Listing Modals (combined buttons + badges above the first separator)
        document.querySelectorAll('[data-elevation="3"]').forEach((modal) => {
            const isTf2 = !!modal.querySelector('a[href*="/app/440/"]');
            if (!isTf2) return;

            const titleSpan = modal.querySelector('h2 span');
            if (!titleSpan) return;

            const fullName = (titleSpan.textContent || '').trim();
            const colorHint = titleSpan.getAttribute('style') || window.getComputedStyle(titleSpan).color || '';
            const rightPane = titleSpan.closest('div[style*="--overflow: auto"], div[style*="--overflow:auto"]');
            if (!rightPane) return;

            const descLines = Array.from(
                modal.querySelectorAll('div[style*="--white-space: pre-line"], div[style*="--white-space:pre-line"]')
            )
                .map((el) => (el.textContent || '').trim())
                .filter(Boolean);

            const sig = `${fullName}|${colorHint}|${descLines.length}|${descLines.join('§').slice(0, 300)}`;
            const existing = rightPane.querySelector(`:scope > .${LINKS_CLASS}`);
            if (!forceRefresh && existing && existing.dataset.rescmSig === sig) {
                return;
            }

            const { linksNode, badgesNode } = buildCardParts({
                fullName,
                colorHint,
                descLines
            });

            let combined = null;
            if (linksNode || badgesNode) {
                combined = document.createElement('div');
                combined.className = LINKS_CLASS;
                if (linksNode) {
                    while (linksNode.firstChild) combined.appendChild(linksNode.firstChild);
                }
                if (badgesNode) {
                    const badgeRow = document.createElement('div');
                    badgeRow.className = 're-scm-enh-row';
                    while (badgesNode.firstChild) badgeRow.appendChild(badgesNode.firstChild);
                    combined.appendChild(badgeRow);
                }
            }

            const firstSep = rightPane.querySelector('div[role="separator"]');
            syncMount(rightPane, LINKS_CLASS, combined, sig, firstSep);
        });
    }

    // =========================================================================
    // 5.5 PRICEDB INTEGRATION (TF2 ITEM PAGES ONLY)
    // =========================================================================
    const skuCache = new Map();

    function getTF2ItemNameFromUrl() {
        const match = window.location.pathname.match(/^\/market\/listings\/440\/([^/?#]+)/);
        if (!match) return null;
        try {
            const decoded = decodeURIComponent(match[1]).trim();
            return decoded || null;
        } catch (e) {
            return null;
        }
    }

    function fetchSkuFromPriceDB(itemName) {
        const existing = skuCache.get(itemName);
        if (existing) {
            return existing.status === 'done' ? Promise.resolve(existing.data) : existing.promise;
        }

        const requestUrl = `https://sku.pricedb.io/api/name/${encodeURIComponent(itemName)}`;
        const promise = new Promise((resolve) => {
            GM_xmlhttpRequest({
                method: 'GET',
                url: requestUrl,
                onload: (response) => {
                    let data = null;
                    try {
                        const result = JSON.parse(response.responseText);
                        if (result && result.success && result.data) {
                            data = result.data;
                        }
                    } catch (e) {
                        data = null;
                    }
                    skuCache.set(itemName, { status: 'done', data });
                    resolve(data);
                },
                onerror: () => {
                    skuCache.set(itemName, { status: 'done', data: null });
                    resolve(null);
                },
                ontimeout: () => {
                    skuCache.set(itemName, { status: 'done', data: null });
                    resolve(null);
                }
            });
        });

        skuCache.set(itemName, { status: 'loading', promise });
        return promise;
    }

    function findFeedbackAnchor() {
        const feedbackLink = document.querySelector('a[href*="steamcommunity.com/groups/community_market/discussions"]');
        if (!feedbackLink) return null;
        const feedbackWrapper = feedbackLink.parentElement;
        const barContainer = feedbackWrapper ? feedbackWrapper.parentElement : null;
        if (!feedbackWrapper || !barContainer) return null;
        return { feedbackLink, feedbackWrapper, barContainer };
    }

    function createNativeActionBtn({ label, href = null, feedbackLink, feedbackWrapper, disabled = false, title = '' }) {
        const wrapper = document.createElement('div');
        wrapper.className = `${feedbackWrapper.className} ${PRICEDB_ITEM_CLASS}`.trim();

        const a = document.createElement('a');
        a.className = feedbackLink.className;
        const accent = feedbackLink.getAttribute('data-accent-color');
        if (accent) a.setAttribute('data-accent-color', accent);
        a.setAttribute('style', feedbackLink.getAttribute('style') || '--min-width: fit-content;');
        a.textContent = label;
        if (title) a.title = title;

        if (href && !disabled) {
            a.href = href;
            a.target = '_blank';
            a.rel = 'noreferrer noopener';
        } else {
            a.style.opacity = '0.55';
            a.style.pointerEvents = 'none';
        }

        wrapper.appendChild(a);
        return wrapper;
    }

    function clearPriceDbButtons() {
        document.querySelectorAll(`.${PRICEDB_ITEM_CLASS}`).forEach((el) => el.remove());
    }

    function clearSmartNavigator() {
        const existing = document.getElementById('re-scm-navigator');
        if (existing) existing.remove();
    }

    function findNavigatorMount() {
        const chart = document.querySelector('.recharts-wrapper');
        const chartCard = chart && chart.parentElement;
        const graphSection = chartCard && chartCard.parentElement;
        if (graphSection && graphSection.parentElement) {
            return { parent: graphSection.parentElement, afterEl: graphSection };
        }

        const itemHeading = Array.from(document.querySelectorAll('div[style*="--color-dull-4"] h2'))
            .find((h) => h.closest('div[style*="--min-height"]'));
        const detailsWrapper = itemHeading && itemHeading.closest('div[style*="--min-height"]');
        if (detailsWrapper && detailsWrapper.parentElement) {
            return { parent: detailsWrapper.parentElement, afterEl: detailsWrapper };
        }

        const anchor = findFeedbackAnchor();
        if (anchor && anchor.barContainer && anchor.barContainer.parentElement) {
            return { parent: anchor.barContainer.parentElement, afterEl: anchor.barContainer };
        }

        return null;
    }

    function injectSmartNavigator(itemName, skuData) {
        if (!skuData || !skuData.name) return;

        const existing = document.getElementById('re-scm-navigator');
        if (existing && existing.dataset.rescmNavItem === itemName) return;
        if (existing) existing.remove();

        const mount = findNavigatorMount();
        if (!mount) return;

        const pk = skuData.paintkit;
        const isFabricator = skuData.name.includes('Fabricator');
        const isKit = skuData.name.includes('Kit') && !isFabricator;

        let weaponList = null;
        if (pk > 86) {
            weaponList = pk === 390 ? WP_WEAPONS.dragonSlayer : WP_WEAPONS.standard;
        }

        let currentWeapon = '';
        let paintName = '';
        if (weaponList) {
            const allWeapons = [].concat(...Object.values(weaponList));
            allWeapons.sort((a, b) => b.length - a.length);

            currentWeapon = allWeapons.find((w) => skuData.name.includes(w)) || '';
            paintName = skuData.name
                .replace(currentWeapon, '')
                .replace(/Strange |Festivized |Professional Killstreak |Specialized Killstreak |Killstreak |Unusual |Vintage |Genuine |Haunted |Collector's /g, '')
                .replace(/\s*\((Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle Scarred)\)\s*$/, '')
                .trim();
        }

        const navBox = document.createElement('div');
        navBox.id = 're-scm-navigator';
        navBox.dataset.rescmNavItem = itemName;

        let html = `
            <div class="re-scm-nav-header">
                <span class="re-scm-nav-title">Quick Navigator</span>
                <span class="re-scm-nav-subtitle">${paintName || 'KS Tool / Base Item'}</span>
            </div>
            <div class="re-scm-nav-controls">
                <label class="re-scm-nav-check"><input type="checkbox" id="re-scm-nav-strange" ${skuData.quality === 11 || skuData.name.includes('Strange') ? 'checked' : ''}> Str</label>
                <label class="re-scm-nav-check"><input type="checkbox" id="re-scm-nav-festive" ${skuData.festive || skuData.name.includes('Festivized') ? 'checked' : ''}> Fest</label>

                <select id="re-scm-nav-quality" class="re-scm-nav-select">
                    <option value="">Unique (Normal)</option>
                    <option value="Unusual " ${skuData.quality === 5 || skuData.name.includes('Unusual') ? 'selected' : ''}>Unusual</option>
                    <option value="Vintage " ${skuData.quality === 3 || skuData.name.includes('Vintage') ? 'selected' : ''}>Vintage</option>
                    <option value="Genuine " ${skuData.quality === 1 || skuData.name.includes('Genuine') ? 'selected' : ''}>Genuine</option>
                    <option value="Haunted " ${skuData.quality === 13 || skuData.name.includes('Haunted') ? 'selected' : ''}>Haunted</option>
                    <option value="Collector's " ${skuData.quality === 14 || skuData.name.includes("Collector's") ? 'selected' : ''}>Collector's</option>
                </select>

                <select id="re-scm-nav-ks" class="re-scm-nav-select">
                    <option value="0" ${skuData.killstreak === 0 ? 'selected' : ''}>No KS</option>
                    <option value="1" ${skuData.killstreak === 1 ? 'selected' : ''}>KS</option>
                    <option value="2" ${skuData.killstreak === 2 ? 'selected' : ''}>Spec</option>
                    <option value="3" ${skuData.killstreak === 3 ? 'selected' : ''}>Prof</option>
                </select>

                <select id="re-scm-nav-wear" class="re-scm-nav-select">
                    <option value="(Factory New)" ${skuData.wear === 1 ? 'selected' : ''}>FN</option>
                    <option value="(Minimal Wear)" ${skuData.wear === 2 ? 'selected' : ''}>MW</option>
                    <option value="(Field-Tested)" ${skuData.wear === 3 ? 'selected' : ''}>FT</option>
                    <option value="(Well-Worn)" ${skuData.wear === 4 ? 'selected' : ''}>WW</option>
                    <option value="(Battle Scarred)" ${skuData.wear === 5 ? 'selected' : ''}>BS</option>
                </select>
        `;

        if (weaponList) {
            html += `<select id="re-scm-nav-weapon" class="re-scm-nav-select re-scm-nav-weapon">`;
            html += Object.entries(weaponList).map(([group, items]) => {
                const options = items.map((item) =>
                    `<option value="${item}" ${currentWeapon === item ? 'selected' : ''}>${item}</option>`
                ).join('');
                return `<optgroup label="${group}">${options}</optgroup>`;
            }).join('');
            html += `</select>`;
        }

        if (isKit || isFabricator) {
            html += `
                <select id="re-scm-nav-tool" class="re-scm-nav-select">
                    <option value="Kit" ${isKit ? 'selected' : ''}>Kit</option>
                    <option value="Kit Fabricator" ${isFabricator ? 'selected' : ''}>Fabricator</option>
                </select>
            `;
        }

        html += `<button type="button" id="re-scm-nav-go">GO</button></div>`;
        navBox.innerHTML = html;

        if (mount.afterEl && mount.afterEl.parentNode === mount.parent) {
            mount.afterEl.after(navBox);
        } else {
            mount.parent.appendChild(navBox);
        }

        document.getElementById('re-scm-nav-go').addEventListener('click', () => {
            const isStr = document.getElementById('re-scm-nav-strange').checked;
            const isFest = document.getElementById('re-scm-nav-festive').checked;
            const inherentQuality = document.getElementById('re-scm-nav-quality').value;
            const ksTier = document.getElementById('re-scm-nav-ks').value;
            const wear = document.getElementById('re-scm-nav-wear').value;

            let ksPrefix = '';
            if (ksTier === '1') ksPrefix = 'Killstreak ';
            else if (ksTier === '2') ksPrefix = 'Specialized Killstreak ';
            else if (ksTier === '3') ksPrefix = 'Professional Killstreak ';

            let finalName = '';
            if (weaponList) {
                const selectedWeapon = document.getElementById('re-scm-nav-weapon').value;
                finalName = `${isStr ? 'Strange ' : ''}${inherentQuality}${isFest ? 'Festivized ' : ''}${ksPrefix}${paintName} ${selectedWeapon} ${wear}`.trim();
            } else {
                const toolEl = document.getElementById('re-scm-nav-tool');
                const toolType = toolEl ? toolEl.value : '';

                let baseItemName = skuData.name
                    .replace(/Strange |Festivized |Professional Killstreak |Specialized Killstreak |Killstreak |Unusual |Vintage |Genuine |Haunted |Collector's /g, '')
                    .replace(/ Kit Fabricator$/, '')
                    .replace(/ Kit$/, '')
                    .trim();

                let finalWear = '';
                if (skuData.wear) {
                    baseItemName = baseItemName
                        .replace(/\s*\((Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle Scarred)\)\s*$/, '')
                        .trim();
                    finalWear = ' ' + wear;
                }

                finalName = `${isStr ? 'Strange ' : ''}${inherentQuality}${isFest ? 'Festivized ' : ''}${ksPrefix}${baseItemName}${finalWear} ${toolType}`.trim();
            }

            window.location.href = `https://steamcommunity.com/market/listings/440/${encodeURIComponent(finalName)}`;
        });
    }

    function buildPriceDbButtons(itemData, feedbackLink, feedbackWrapper) {
        if (!itemData || !itemData.sku) {
            return [
                createNativeActionBtn({
                    label: '(No SKU)',
                    feedbackLink,
                    feedbackWrapper,
                    disabled: true
                })
            ];
        }

        const skuString = itemData.sku;
        const skuParts = skuString.split(';');
        const defindex = skuParts[0];

        // SCM Kit fix: kits on Steam Market are non-craftable
        const kitDefindexes = ['6523', '6526', '6527', '9258'];
        if (kitDefindexes.includes(defindex) && !skuParts.includes('uncraftable')) {
            skuParts.splice(2, 0, 'uncraftable');
        }

        const finalSku = skuParts.join(';');
        const buttons = [];

        // 1. NAKED (strips Festivized and Killstreak tiers)
        const hasModifiers = skuParts.some((part) => ['festive', 'kt-1', 'kt-2', 'kt-3'].includes(part));
        const excludedTools = ['6522', '6523', '6526', '6527', '20002', '20003'];
        if (hasModifiers && !excludedTools.includes(defindex)) {
            const nakedSku = skuParts
                .filter((part) => !['festive', 'kt-1', 'kt-2', 'kt-3'].includes(part))
                .join(';');
            buttons.push(createNativeActionBtn({
                label: 'Naked',
                href: `https://pricedb.io/item/${nakedSku}`,
                feedbackLink,
                feedbackWrapper,
                title: 'PriceDB (without Festivized / Killstreak)'
            }));
        }

        // 2. WP (War Paint / Skin)
        const pkMatch = skuString.match(/pk(\d+)/);
        if (pkMatch) {
            const pkNumber = parseInt(pkMatch[1], 10);
            let wpId = null;

            if ((pkNumber >= 102 && pkNumber <= 163) || (pkNumber >= 301 && pkNumber <= 310) || (pkNumber >= 390 && pkNumber <= 391)) {
                wpId = '16' + pkNumber;
            } else if ((pkNumber >= 200 && pkNumber <= 297) || (pkNumber >= 400 && pkNumber <= 432)) {
                wpId = '17' + pkNumber;
            }

            if (wpId && defindex !== wpId) {
                const wpParts = [...skuParts];
                wpParts[0] = wpId;
                const cleanWpSku = wpParts
                    .filter((part) => !['festive', 'kt-1', 'kt-2', 'kt-3'].includes(part))
                    .join(';');
                buttons.push(createNativeActionBtn({
                    label: 'WP',
                    href: `https://pricedb.io/item/${cleanWpSku}`,
                    feedbackLink,
                    feedbackWrapper,
                    title: 'PriceDB (Unapplied War Paint)'
                }));
            }
        }

        // 3. KITS STATS (Applied Specialized / Professional Killstreak Kits)
        const isKit = ['6522', '6523', '6526'].includes(defindex);
        if (!isKit) {
            const tdPart = skuParts.find((part) => part.startsWith('td-'));
            const targetId = tdPart ? tdPart.replace('td-', '') : defindex;

            if (skuParts.includes('kt-2') || defindex === '20002') {
                buttons.push(createNativeActionBtn({
                    label: 'Kits Stats',
                    href: `https://backpack.tf/stats/Unique/Specialized%20Killstreak%20Kit/Tradable/Non-Craftable/2-${targetId}`,
                    feedbackLink,
                    feedbackWrapper,
                    title: 'Backpack.tf Specialized Killstreak Kit Stats'
                }));
            } else if (skuParts.includes('kt-3') || defindex === '20003') {
                buttons.push(createNativeActionBtn({
                    label: 'Kits Stats',
                    href: `https://backpack.tf/stats/Unique/Professional%20Killstreak%20Kit/Tradable/Non-Craftable/3-${targetId}`,
                    feedbackLink,
                    feedbackWrapper,
                    title: 'Backpack.tf Professional Killstreak Kit Stats'
                }));
            }
        }

        // 4. PDB (Main PriceDB item link)
        buttons.push(createNativeActionBtn({
            label: 'PDB',
            href: `https://pricedb.io/item/${finalSku}`,
            feedbackLink,
            feedbackWrapper,
            title: `PriceDB (${finalSku})`
        }));

        return buttons;
    }

    function updatePriceDbButtons() {
        const itemName = getTF2ItemNameFromUrl();
        if (!itemName) {
            clearPriceDbButtons();
            clearSmartNavigator();
            return;
        }

        const anchor = findFeedbackAnchor();
        if (!anchor) return;

        const cached = skuCache.get(itemName);
        const targetState = cached ? cached.status : 'loading';
        const existing = anchor.barContainer.querySelectorAll(`:scope > .${PRICEDB_ITEM_CLASS}`);

        if (
            existing.length > 0 &&
            existing[0].dataset.rescmPricedbItem === itemName &&
            existing[0].dataset.rescmPricedbState === targetState
        ) {
            if (cached && cached.status === 'done' && cached.data) {
                injectSmartNavigator(itemName, cached.data);
            }
            return;
        }

        clearPriceDbButtons();

        if (cached && cached.status === 'done') {
            if (cached.data) {
                injectSmartNavigator(itemName, cached.data);
            }
            const buttons = buildPriceDbButtons(cached.data, anchor.feedbackLink, anchor.feedbackWrapper);
            for (const btn of buttons) {
                btn.dataset.rescmPricedbItem = itemName;
                btn.dataset.rescmPricedbState = 'done';
                anchor.barContainer.insertBefore(btn, anchor.feedbackWrapper);
            }
            return;
        }

        const loadingBtn = createNativeActionBtn({
            label: '(Loading...)',
            feedbackLink: anchor.feedbackLink,
            feedbackWrapper: anchor.feedbackWrapper,
            disabled: true
        });
        loadingBtn.dataset.rescmPricedbItem = itemName;
        loadingBtn.dataset.rescmPricedbState = 'loading';
        anchor.barContainer.insertBefore(loadingBtn, anchor.feedbackWrapper);

        fetchSkuFromPriceDB(itemName).then(() => {
            if (getTF2ItemNameFromUrl() === itemName) {
                updatePriceDbButtons();
            }
        });
    }

    function updateAll(forceRefresh = false) {
        applyVisibilitySettings(forceRefresh);
        updatePriceDbButtons();
        updateKeyPrices(forceRefresh);
        updateListingEnhancements(forceRefresh);
    }

    // =========================================================================
    // 6. STYLES & FLOATING SETTINGS MENU
    // =========================================================================
    function injectStyles() {
        if (document.getElementById('re-scm-styles')) return;
        const style = document.createElement('style');
        style.id = 're-scm-styles';
        style.textContent = `
            .${HIDDEN_CLASS} {
                display: none !important;
            }
            .${DISPLAY_CLASS} {
                font-size: 11px;
                line-height: 1.2;
                margin-top: 3px;
                white-space: nowrap;
            }
            .re-scm-modal-price  { margin-top: -6px; }
            .re-scm-list-price   { margin-top: -10px; }
            .re-scm-align-left   { text-align: left; }
            .re-scm-align-center { text-align: center; }
            .re-scm-align-right  { text-align: right; }
            .re-scm-line-keys    { color: #9ecbff; }
            .re-scm-line-fees    { color: #ffd700; }
            .re-scm-line-ref     { color: #dedede; }

            .${LINKS_CLASS} {
                display: flex;
                flex-direction: column;
                gap: 4px;
                margin-bottom: 6px;
            }
            .re-scm-list-links {
                margin-top: 2px;
                margin-bottom: 0;
            }
            .${BADGES_CLASS} {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 4px;
                margin-top: 4px;
            }
            .re-scm-enh-row {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 4px;
            }
            .re-scm-btn {
                padding: 1px 5px;
                color: #fff !important;
                font-size: 10px;
                line-height: 1.4;
                border-radius: 2px;
                text-decoration: none !important;
                font-weight: bold;
                cursor: pointer;
            }
            .re-scm-btn:hover {
                filter: brightness(1.15);
            }
            .re-scm-btn-sub {
                padding: 1px 4px;
                font-size: 9px;
                border: 1px solid rgba(255, 255, 255, 0.15);
            }
            .re-scm-badge {
                display: inline-flex;
                align-items: center;
                gap: 3px;
                padding: 1px 5px;
                font-size: 10px;
                line-height: 1.4;
                border-radius: 2px;
                background: rgba(0, 0, 0, 0.45);
                border: 1px solid #444;
                color: #ddd;
            }
            .re-scm-effect-badge {
                background: #222;
                color: #fff;
                font-weight: bold;
            }
            .re-scm-fab-badge {
                color: #bbb;
            }
            .re-scm-gold-glow {
                color: #FFD700;
                font-weight: bold;
                text-shadow: 0 0 4px rgba(255, 215, 0, 0.6);
            }
            .re-scm-gold-glow-box {
                color: #FFD700;
                font-weight: bold;
                text-shadow: 0 0 4px rgba(255, 215, 0, 0.6);
                border-color: rgba(255, 215, 0, 0.45);
            }

            #re-scm-config-btn {
                position: fixed;
                top: 10px;
                right: 10px;
                z-index: 999999;
                cursor: pointer;
                background: #16202d;
                color: #fff;
                padding: 6px 10px;
                border-radius: 6px;
                border: 1px solid #4f94bc;
                font-size: 14px;
                user-select: none;
            }
            #re-scm-config-menu {
                display: none;
                position: fixed;
                top: 48px;
                right: 10px;
                z-index: 999999;
                background: #1b2838;
                color: #fff;
                padding: 14px;
                border-radius: 8px;
                border: 1px solid #67c1f5;
                width: 220px;
                box-shadow: 0 4px 18px rgba(0, 0, 0, 0.7);
                font-size: 12px;
            }
            #re-scm-config-menu .re-scm-title {
                font-weight: bold;
                color: #67c1f5;
                border-bottom: 1px solid #3c4f65;
                padding-bottom: 6px;
                margin-bottom: 10px;
            }
            #re-scm-config-menu .re-scm-field {
                margin-bottom: 10px;
            }
            #re-scm-config-menu .re-scm-field label {
                display: block;
                font-size: 11px;
                margin-bottom: 3px;
                color: #c7d5e0;
            }
            #re-scm-config-menu input[type="text"] {
                background: #0e141b;
                color: #fff;
                border: 1px solid #445566;
                border-radius: 3px;
                width: 100%;
                box-sizing: border-box;
                padding: 4px 6px;
            }
            #re-scm-config-menu .re-scm-toggles {
                display: flex;
                flex-direction: column;
                gap: 6px;
                margin-bottom: 12px;
            }
            #re-scm-config-menu .re-scm-toggles label {
                display: flex;
                align-items: center;
                gap: 6px;
                cursor: pointer;
            }
            #re-scm-config-menu .re-scm-divider {
                border: 0;
                border-top: 1px solid #3c4f65;
                margin: 4px 0;
            }
            #re-scm-save-btn {
                background: #4f94bc;
                color: #fff;
                border: none;
                padding: 6px;
                cursor: pointer;
                width: 100%;
                border-radius: 4px;
                font-weight: bold;
            }
            #re-scm-navigator {
                background: var(--color-dull-4, #1b222c);
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: var(--radius-sm, 4px);
                padding: 10px 14px;
                margin-top: var(--spacing-2, 8px);
                margin-bottom: var(--spacing-2, 8px);
                color: var(--color-text-body-body, #b8c2cc);
                font-size: 12px;
            }
            .re-scm-nav-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
            }
            .re-scm-nav-title {
                font-weight: var(--font-weight-heavy, 600);
                color: var(--color-text-body-subtitle, #e5eaf0);
                letter-spacing: 0.02em;
            }
            .re-scm-nav-subtitle {
                font-size: 11px;
                color: var(--color-text-body-note, #8b95a1);
            }
            .re-scm-nav-controls {
                display: flex;
                flex-wrap: wrap;
                gap: var(--spacing-2, 8px);
                align-items: center;
            }
            .re-scm-nav-check {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                cursor: pointer;
                color: var(--color-text-body-body, #c7d5e0);
                user-select: none;
            }
            .re-scm-nav-select {
                background: var(--color-dull-5, #141a22);
                color: var(--color-text-body-title, #f0f4f8);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: var(--radius-sm, 4px);
                padding: 4px 8px;
                font-size: 12px;
                outline: none;
            }
            .re-scm-nav-select:focus {
                border-color: var(--color-blue-8, #67c1f5);
            }
            .re-scm-nav-select optgroup {
                background: var(--color-dull-4, #1b222c);
                color: var(--color-text-body-note, #8b95a1);
            }
            .re-scm-nav-weapon {
                max-width: 170px;
                border-color: rgba(103, 193, 245, 0.3);
            }
            #re-scm-nav-go {
                margin-left: auto;
                background: var(--color-dull-8, #2b3544);
                color: var(--color-text-body-title, #ffffff);
                border: 1px solid rgba(255, 255, 255, 0.14);
                border-radius: var(--radius-sm, 4px);
                padding: 4px 12px;
                font-size: 12px;
                font-weight: var(--font-weight-heavy, 600);
                cursor: pointer;
            }
            #re-scm-nav-go:hover {
                filter: brightness(1.18);
            }

            #re-scm-save-btn:hover {
                background: #67c1f5;
                color: #0e141b;
            }
        `;
        document.head.appendChild(style);
    }

    function createConfigMenu() {
        if (document.getElementById('re-scm-config-btn')) return;

        const settings = loadSettings();

        const btn = document.createElement('div');
        btn.id = 're-scm-config-btn';
        btn.textContent = '⚙';
        btn.title = 're-scm-helper Settings';

        const menu = document.createElement('div');
        menu.id = 're-scm-config-menu';
        menu.innerHTML = `
            <div class="re-scm-title">re-scm-helper</div>
            <div class="re-scm-field">
                <label for="re-scm-key-price">Key Price (Steam):</label>
                <input type="text" inputmode="decimal" id="re-scm-key-price" value="${settings.keyPrice}">
            </div>
            <div class="re-scm-field">
                <label for="re-scm-ref-price">Ref per Key:</label>
                <input type="text" inputmode="decimal" id="re-scm-ref-price" value="${settings.refPrice}">
            </div>
            <div class="re-scm-toggles">
                <label><input type="checkbox" id="re-scm-show-keys" ${settings.showKeys ? 'checked' : ''}> Show Key Value</label>
                <label title="Key value after 13% Steam fee (x0.87)"><input type="checkbox" id="re-scm-show-fees" ${settings.showFees ? 'checked' : ''}> Show After-Fees (×0.87)</label>
                <label><input type="checkbox" id="re-scm-show-ref" ${settings.showRef ? 'checked' : ''}> Show Ref Value</label>
                <hr class="re-scm-divider">
                <label title="Hides the top item preview and description block"><input type="checkbox" id="re-scm-hide-details" ${settings.hideItemDetails ? 'checked' : ''}> Hide Item Details</label>
                <label title="Hides the Median Sale Prices chart while keeping Buy Orders"><input type="checkbox" id="re-scm-hide-graph" ${settings.hideSaleGraph ? 'checked' : ''}> Hide Sale Graph</label>
            </div>
            <button id="re-scm-save-btn">Save & Apply</button>
        `;

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
        });

        menu.addEventListener('click', (e) => e.stopPropagation());

        document.addEventListener('click', () => {
            menu.style.display = 'none';
        });

        document.body.appendChild(btn);
        document.body.appendChild(menu);

        document.getElementById('re-scm-save-btn').addEventListener('click', () => {
            const nextKey = parseSafeNumber(document.getElementById('re-scm-key-price').value) || DEFAULTS.keyPrice;
            const nextRef = parseSafeNumber(document.getElementById('re-scm-ref-price').value) || DEFAULTS.refPrice;

            saveSettings({
                keyPrice: nextKey,
                refPrice: nextRef,
                showKeys: document.getElementById('re-scm-show-keys').checked,
                showFees: document.getElementById('re-scm-show-fees').checked,
                showRef: document.getElementById('re-scm-show-ref').checked,
                hideItemDetails: document.getElementById('re-scm-hide-details').checked,
                hideSaleGraph: document.getElementById('re-scm-hide-graph').checked
            });

            menu.style.display = 'none';
            updateAll(true);
        });
    }

    // =========================================================================
    // 7. SPA-AWARE OBSERVERS & INIT
    // =========================================================================
    let debounceTimer = null;
    function scheduleUpdate(delay = 150) {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => updateAll(false), delay);
    }

    function hookHistoryNavigation() {
        const targetHistory = PAGE_WINDOW.history || history;
        const wrap = (method) => {
            try {
                const orig = targetHistory[method];
                if (typeof orig !== 'function') return;
                targetHistory[method] = function (...args) {
                    const result = orig.apply(this, args);
                    scheduleUpdate(250);
                    return result;
                };
            } catch (e) {
                // Fallback handled by MutationObserver & interval
            }
        };
        wrap('pushState');
        wrap('replaceState');
        window.addEventListener('popstate', () => scheduleUpdate(250));
        window.addEventListener('hashchange', () => scheduleUpdate(250));
    }

    function init() {
        injectStyles();
        createConfigMenu();
        updateAll(false);
        hookHistoryNavigation();

        const observer = new MutationObserver(() => scheduleUpdate(150));
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });

        setInterval(() => updateAll(false), 1500);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
