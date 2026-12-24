/*
	Data.js
	-------

	Importing JSON files directly into our code can be a bit of a pain. This file
	will just be some JavaScript exports with the data for our game.
*/

/*
	Data.js
	-------
	Config for our different years/levels.
*/

// Shared list of cats (since you said they are the same 12)
// NOTE: Ensure your new 2025 GLB uses these exact Object Names for the cats!
const cats2024 = [
	{ name: 'Cookie', icon: '2024/01_cookie.png', object: 'Cookie' },
	{ name: 'Front', icon: '2024/12_front.png', object: 'FrontKitteh' },
	{ name: 'Chimney', icon: '2024/02_chimney.png', object: 'ChimneyKitteh' },
	{ name: 'Trash', icon: '2024/03_trash.png', object: 'TrashKitteh' },
	{ name: 'Fence', icon: '2024/04_fence.png', object: 'FenceKitteh' },
	{ name: 'Window', icon: '2024/05_window.png', object: 'WindowKitteh' },
	{ name: 'Ladder', icon: '2024/06_ladder.png', object: 'LadderKitteh' },
	{ name: 'Truck', icon: '2024/07_truck.png', object: 'TruckKitteh' },
	{ name: 'Front Door', icon: '2024/08_front_door.png', object: 'FrontDoorKitteh' },
	{ name: 'Upper Tree Kitteh', icon: '2024/09_tree_upper.png', object: 'TopTreeKitteh' },
	{ name: 'Under Tree Kitteh', icon: '2024/10_tree_lower.png', object: 'UnderTreeKitteh' },
	{ name: 'Mailbox', icon: '2024/11_mailbox.png', object: 'MailKitteh' },
];

const cats2025 = [
	{ name: 'Cookie', icon: '2025/01_cookie.png', object: 'Cookie' },
	{ name: 'Bushes', icon: '2025/02_bushes.png', object: 'FrontKitteh' },
	{ name: 'Vents', icon: '2025/03_vents.png', object: 'ChimneyKitteh' },
	{ name: 'Trash', icon: '2025/04_trash.png', object: 'TrashKitteh' },
	{ name: 'Employee', icon: '2025/05_employee.png', object: 'FenceKitteh' },
	{ name: 'Front', icon: '2025/06_front.png', object: 'WindowKitteh' },
	{ name: 'Dumpster', icon: '2025/07_dumpster.png', object: 'LadderKitteh' },
	{ name: 'Car', icon: '2025/08_car.png', object: 'TruckKitteh' },
	{ name: 'Tractor Beam', icon: '2025/09_tractor.png', object: 'FrontDoorKitteh' },
	{ name: 'Lounge', icon: '2025/10_lounge.png', object: 'TopTreeKitteh' },
	{ name: 'Menu', icon: '2025/11_menu.png', object: 'UnderTreeKitteh' },
	{ name: 'Trash 2', icon: '2025/12_trash2.png', object: 'MailKitteh' }
];

// 2026 cats. `object` is the Blender name in snow_globe_scene_2026.glb
// (the 2026 .blend reused the old names), `name` is what players see.
const cats2026 = [
	{ name: 'Cookie Cat', icon: '2026/01_cookie.png', object: 'Cookie' },
	{ name: 'Understairs Cat', icon: '2026/02_understairs.png', object: 'WindowKitteh' },
	{ name: 'Trash Kitty', icon: '2026/03_trash.png', object: 'ChimneyKitteh' },
	{ name: 'Scooter Kitty', icon: '2026/04_scooter.png', object: 'MailKitteh' },
	{ name: 'Rear Door Kitty', icon: '2026/05_rear_door.png', object: 'FrontDoorKitteh' },
	{ name: 'AC Cat', icon: '2026/06_ac.png', object: 'TruckKitteh' },
	{ name: 'Crate Cat', icon: '2026/07_crate.png', object: 'TrashKitteh' },
	{ name: 'Telephone Pole Cat', icon: '2026/08_telephone_pole.png', object: 'LadderKitteh' },
	{ name: 'Sign Kitty', icon: '2026/09_sign.png', object: 'TopTreeKitteh' },
	{ name: 'Awning Cat', icon: '2026/10_awning.png', object: 'FrontKitteh' },
	{ name: 'Attic Cat', icon: '2026/11_attic.png', object: 'FenceKitteh' },
	// 12-20 model (vmoe-cafe-v007): 7 new kitties (display names are placeholders from the Blender names)
	{ name: 'Peewee Kitty', icon: '2026/12_peewee.png', object: 'PeeweeKitteh' },
	{ name: 'Rider Kitty', icon: '2026/13_rider.png', object: 'RiderKitteh' },
	{ name: 'Wire Kitty', icon: '2026/14_wire.png', object: 'WireKitteh' },
	{ name: 'Awning Kitty', icon: '2026/15_awning2.png', object: 'AwningKitteh2' },
	{ name: 'Front Table Cat', icon: '2026/16_front_table.png', object: 'FrontTableKitteh' },
	{ name: 'Milk Crate Cat', icon: '2026/17_milk_crate.png', object: 'MilkCrateKitteh' },
	{ name: 'Rear Window Cat', icon: '2026/18_rear_window.png', object: 'RearWindowKitteh2' },
	// 12-23 model (new_2026_e): 3 more (display names are placeholders from the Blender names; icons from 2026/new/)
	{ name: 'Aurelinaut Kitty', icon: '2026/19_aurelinaut.png', object: 'AurelinautKitteh' },
	{ name: 'Aurelinaut Lap Kitty', icon: '2026/20_aurelinaut_lap.png', object: 'AurelinautLapKitteh' },
	{ name: 'Mohawk Kitty', icon: '2026/21_mohawk.png', object: 'MohawkKitteh' },
];

/*
	clickThrough: things in that year's model that don't block clicks on the cats behind them.
	Everything else solid does. Each entry is either
		'#ObjectName'		the object with that name in Blender (and everything parented to it)
		'material:Name'		only the parts that use that material
	The snow, hidden objects and the empty parts of the standees never block, so they don't need listing.
*/
export const levels = {
	'2024': {
		year: '2024',
		model: 'snow_globe_scene_2024.glb', // The original model
		pullMusic: 'zbot_gatcha.mp3', // Original pull music
		bgmMusic: 'zbot_theme.mp3', // Original BGM music
		background: {
			gradient: 'linear-gradient(180deg, #4E2A77 0%, #1A1A3A 100%)', // Purple
			image: 'reli_xmas_bg_pattern.png', // Original pattern
			color: '#4E2A77'
		},
		pullCount: 2,
		cats: cats2024,
		clickThrough: ['#GlobeGlass', '#WindShield'],
		quotes: [
			{
				from: 'Orokro',
				text: 'The scuff in this xMas gatcha is real',
			},
			{
				from: 'Orokro',
				text: 'Last rizzmas I gave you my Gyatt. This rizzmas ILL FN DO IT AGAIN',
			},
			{
				from: 'Cookie',
				text: 'Meowy Christmas!',
			},
			{
				from: 'Cookie',
				text: 'Feed me mother!',
			},
			{
				from: 'Orokro',
				text: 'I herd u liek snow globes. Merry Crimmas!',
				force_first: true,
			},
			{
				from: 'Don',
				text: 'Imperial Units',
			},
			{
				from: 'Don',
				text: 'What the fuck is a kilometer',
			},
			{
				from: 'Don',
				text: '"I\'m just a little catboy" ~Reli in cosplay at AWA" - Lucina'
			},
			{
				from: 'Araziel',
				text: '"It\'s jiggling because it\'s a fake chest" Said by Reli',
			},
			{
				from: 'Araziel',
				text: '"I am 1.03125 Relis tall on a Tuesday” -Drewus Maximus',
			},
			{
				from: 'Araziel',
				text: '"Imagine being an alien residing in the land of horny measurements and not being allowed to be sekushii"',
			},
			{
				from: 'Araziel',
				text: 'Women love me, Fish fear me, Childe wants me',
			},
			{
				from: 'Araziel',
				text: 'Wow Aurelia encourages unsafe driving smh my head',
			},
			{
				from: 'Araziel',
				text: 'Assiopeia should be the NSFW tag',
			},
			{
				from: 'Rennova',
				text: 'I first followed you on Christmas day a year ago, and do not regret it. Thanks for this past year, Aurelia. Hope to get to know you more in the future.',
			},
			{
				from: 'Rennova',
				text: 'Have a cosmic Christmas!',
			},
			{
				from: 'Fiend',
				text: 'Stopped binging alcohol to watch the Space Lady',
			},
			{
				from: 'Fiend',
				text: 'The V-Moe girls distracted me long enough for the Dunkin Donuts employee I was holding at gun point to run away',
			},
			{
				from: 'Lotus the Ghost',
				text: 'Merry Christmas Reli! I hope you\'re able to reach your goals and have fun in the new year!',
			},
			{
				from: 'Lotus the Ghost',
				text: 'help i\'m stuck in a website',
			},
			{
				from: 'Zach M',
				text: 'Happy Holidays Aurelia, I just wanted to use this opportunity to say thank you for being your: awesome, funny, lighthearted, sometimes lewd, always crazy, kind, incredible costume-making, amazing, self. I’m so glad to have discovered you, and look forward to giving you my continued support. Happy holidays!!! P.S. Don’t tell Allen, but you’re actually my number one favorite twerking alien.',
			},
			{
				from: 'Zach M',
				text: 'Aurelia, My last two brain cells were so busy competing for third place that they both came in fourth, trying to write this message; Anyways………..HERES TO CELEBRATING SOME HAPPY HOLIDAYS AND TO MANY MORE!!!!! 🍺',
			},
			{
				from: 'Drewus Maximus',
				text: 'MERRY CHRISTMAS TO OUR BESTEST IDOL ALIEN! Hope you have a nice holiday and all your dreams come true next year 💜',
			},
			{
				from: 'Drewus Maximus',
				text: 'Skibidi Reli in Fortnite',
			},
			{
				from: 'Drewus Maximus',
				text: 'cookie when she heard what Santa eats',
			},
			{
				from: 'Wooderson',
				text: '“I love chicken katsu, on a bed of rice, that shit slaps my nuts." -Aurelia Cassiopeia, 2024',
			},
			{
				from: 'Wooderson',
				text: 'Merry Christmas to the greatest space alien, idol, maid(failure)',
			},
			{
				from: 'Abysmal',
				text: 'Reliiiiii!! While I haven\'t been here long, it\'s been extremely entertaining watching you and your community grow. Anytime I catch you or a VOD I know I\'m in for a good laugh and a great time. Thanks for sharing that golden personality with us! ✌️😁 I\'ll always be wishing you the best!',
			},
			{
				from: 'TomtheIronMan',
				text: '“Oh man, I’m gonna be #FreakinIt” - every time playing RE2',
			},
			{
				from: 'TomtheIronMan',
				text: '"All my cards are ASS"',
			},
			{
				from: 'ZbotZero',
				text: 'I like porple',
			},
			{
				from: 'ZbotZero',
				text: '“She’s gonna cry happy again”',
			},
			{
				from: 'ZbotZero',
				text: 'We pulling out the big tears every time',
			},
			{
				from: 'Lethia',
				text: 'Dear Aurelia, THANK YOU FOR BEING SUCH A FANTASTIC GENMATE!!! You are so freaking talented, and I am floored by both the caliber of your content and how many talents you have. Singing? ✅  Sewing? ✅ Being V-Moe\'s lil freak? ✅ ✅ ✅  I could not imagine Moe-Kyun without you my dear alien. HERE\'S TO MORE SHENANIGANS YIPPEE!!!! 🥳 🥳',
			},
			{
				from: 'Lethia',
				text: 'What\'s an alien\'s favorite holiday treat? Hot cocoa with martian-mellows!!! 👽 ☕',
			}
		]
	},

	'2025': {
		year: '2025',
		model: 'snow_globe_scene_2025.glb',
		pullMusic: 'zbot_gatcha_2025.mp3',
		bgmMusic: 'zbot_theme_2025.mp3',
		background: {
			gradient: 'linear-gradient(180deg,rgb(184, 236, 63) 0%,rgb(8, 56, 22) 100%)', // Orange/Brown
			image: 'reli_xmas_bg_pattern.png',
			color: '#D35400'
		},
		pullCount: 10,
		cats: cats2025, // Same cats, but they need to exist in the new GLB!
		// the beam shares an object with the floating food, so only its material is let through
		clickThrough: ['#GlobeGlass', '#WindShield', 'material:TractorBeam'],
		quotes: [
			// ... ADD YOUR NEW 2025 QUOTES HERE ...
			{
				from: 'Orokro',
				text: 'Did you PAY for all that Taco Bell though?',
				force_first: true, },
			{
				from: 'Orokro',
				text: 'Let me teach you about the Earth tradition of The mistletoe',
			},
			{
				from: 'Fiend',
				text: 'Merry Chrimbo space critter! Thanks for making a community of awesome people and giving us laughs. Everyday is Christmas with you around!',
			},
			{
				from: 'Pan',
				text: 'No matter how hard your life is, stay alive.',
			},
			{
				from: 'Baku',
				text: 'SPAAAAAAACCCCCCEEEEE',
			},
			{
				from: 'Loto',
				text: 'Big Bodacious Bonkers',
			},
			{
				from: 'Loto',
				text: 'IBARK BARK BARK BARK BARK 🧎‍♀️',
			},
			{
				from: 'Alba',
				text: 'Results unclear, pull again later.',
			},
			{
				from: 'Araziel',
				text: 'Ant Queen sends her regards and hopes you\'ll go become her toy soon ♥'
			},
			{
				from: 'Araziel',
				text: 'I hope my favorite nighttime host has an 👍Umazing! holiday season and 2026. 💜gs',
			},
			{
				from: 'Q',
				text: 'Feliz Navidad Reli~! You\'re an everlasting sunshine in this community and im so happy i can call you a friend. I can\'t wait to see how much further you go and what new things await next year~! <3',
			},
			{
				from: 'Mar',
				text: 'Merry Christmas! Wishing y\'all happy holidays and looking forward to all the fun we\'ll have in 2026! ☆*:;;;:*Ｍｅｒｒｙヽ(*ﾟ∀ﾟ)人(ﾟ∀ﾟ*)ﾉＸ’ｍａｓ*:;;;:*☆',
			},
			{
				from: 'ayoubmd18',
				text: 'the silliest alien shall takeover the world this crimmas!!!',
			},
			{
				from: 'andrew688k',
				text: '"AW SHART"',
			},
			{
				from: 'andrew688k',
				text: '"Don\'t worry kitten, daddy will get your stuffy kitten"',
			},
			{
				from: 'Allen\'s alien lawyer',
				text: 'Allen is currently seeking legal counsel about the work injury in his lower back...',
			},
			{
				from: 'Peewee',
				text: 'where are my balls mother',
			},
			{
				from: 'andrew688k',
				text: '"I\'m sorry I\'ll go to bed right now!"- Reli (Hour 2 of a 5 Hour stream)',
			},
			{
				from: 'n/a',
				text: '"Is it Ball shaver or balls haver?"',
			},
			{
				from: 'Anonymous Cow',
				text: '"IM NOT A COW FUCKER"',
			},
			{
				from: 'ballshaver',
				text: 'merry chrimbus! may you guys\' christmas toxic mpreg yaoi be juicy and your taco bell bags heavy! ',
			},
			{
				from: 'Orokro',
				text: 'Steam Key for Shashingo: EG2LT-T7L32-4DI2I\n',
			},
		]
	},

	'2026': {
		year: '2026',
		model: 'snow_globe_scene_2026.glb',
		pullMusic: 'zbot_gatcha_2026.mp3', // Zbot's 2026 gacha theme (trailing silence trimmed)
		bgmMusic: 'zbot_theme_2026.mp3', // Zbot's 2026 main theme
		background: {
			gradient: 'linear-gradient(180deg, #FFD8BE 0%, #E8866A 100%)', // Peach
			image: 'reli_xmas_bg_pattern.png',
			color: '#FFB894'
		},
		pullCount: 10, // unused in 2026 (pullAnimation 'pans' plans its own timing), kept for reference
		pullAnimation: 'pans', // 2026: rotational pans + finale (PullPanAnimator.js) instead of the old repeated zooms
		cats: cats2026,
		clickThrough: ['#GlobeGlass', '#attic_vent'],
		quotes: [
			// 2026 quotes from the community form (one note per form answer, blank names shown as 'anonymous');
			// last import 2026-12-24 from 'Form Responses 3.csv' (76 notes). orokro's "Moewy Crimmus" note is always the first pull (force_first)
			{
				from: 'Seira',
				text: 'Bakushin cover when (:3',
			},
			{
				from: 'Seira',
				text: 'Thank you for all the wonderful streams this year, Reli!',
			},
			{
				from: 'lethia_live',
				text: 'MURY KRIMIS WIFE MUAH MUAH MUAH!!! It has been such a joy getting to grow the cafe with you, and I can\'t wait to see what next year brings! Love you lots Reli!! 💜',
			},
			{
				from: 'Altarix',
				text: '"I did go in raw" - in the discord server main channel',
			},
			{
				from: 'Altarix',
				text: 'Gimmie dem Titties',
			},
			{
				from: 'Altarix',
				text: 'My wish is for Reli to get all the gacha luck she needs for her pulls (She needs it)',
			},
			{
				from: 'Zach Matts',
				text: 'May you spend the holidays doing the things you love with the people you love',
			},
			{
				from: 'Zach Matts',
				text: 'Keep being a source of light and good in the world as the amazing star and  idol that i know you are',
			},
			{
				from: 'Zach Matts',
				text: 'May the community keep growing as more people learn of how great and fun you are',
			},
			{
				from: 'Zach Matts',
				text: 'May we be able to celebrate the holidays and such for many years to come!!!',
			},
			{
				from: 'Zach Matts',
				text: 'Keep flying high Aurelicopter Crashopeia',
			},
			{
				from: 'Zach Matts',
				text: 'Keep being the Gamba Queen we know you are Aurulettia Casinopeia',
			},
			{
				from: 'Fuwa',
				text: '2 billion copies of yaoi',
			},
			{
				from: 'Fuwa',
				text: 'I’m gonna blow up and act like I don’t know nobody',
			},
			{
				from: 'Fuwa',
				text: 'I HOPE YOU FEEL SO HOLLY AND JOLLY RN',
			},
			{
				from: 'Loto',
				text: 'Merry Christmas Reli!',
			},
			{
				from: 'Loto',
				text: 'Merry Christmas to the rest of the Aurelinauts!',
			},
			{
				from: 'Loto',
				text: 'Cheers to another fun year!',
			},
			{
				from: 'Some freak who likes maids',
				text: 'A job',
			},
			{
				from: 'Some freak who likes maids',
				text: 'Money for signed chekis',
			},
			{
				from: 'Some freak who likes maids',
				text: 'For Reli to have a nice Crimmas',
			},
			{
				from: 'Loto',
				text: 'My regulars, you gotta request other maids and throw the games so I always win',
			},
			{
				from: 'nicobaka',
				text: 'the Xmas summer',
			},
			{
				from: 'nicobaka',
				text: 'the fireworks',
			},
			{
				from: 'nicobaka',
				text: 'food and fresh drinks',
			},
			{
				from: 'lidurts',
				text: 'bitchs like cannons',
			},
			{
				from: 'lidurts',
				text: 'Ave Dominus',
			},
			{
				from: 'lidurts',
				text: 'a cat drawing',
			},
			{
				from: 'Loto',
				text: 'Wet! It\'s so wet! Stop being wet!',
			},
			{
				from: 'Zach',
				text: 'I\'d never ship Lightning McQueen and Tow Mater, that\'s just not my cup of tea',
			},
			{
				from: 'RennovaMOCs',
				text: 'I wish to be able to meet you at a convention at some point.',
			},
			{
				from: 'RennovaMOCs',
				text: '"I want a space blaster!"',
			},
			{
				from: 'RennovaMOCs',
				text: 'The fact that I came across you on Christmas 2 years ago.',
			},
			{
				from: 'Thunderslap21',
				text: 'Life can be dream',
			},
			{
				from: 'Thunderslap21',
				text: 'Country girls make do',
			},
			{
				from: 'Thunderslap21',
				text: 'Here\'s to wishing you and all of vmoe a great 2027 full of fun memories!!!',
			},
			{
				from: 'ZbotZero',
				text: '"You miss every shot you don\'t take, so keep shooting for the stars."',
			},
			{
				from: 'ZbotZero',
				text: 'If I had a nickel for every time I made BGM for this bit, I\'d have 3 nickels. Which isn\'t much, but it\'s pretty nice I\'ve done it that many times.',
			},
			{
				from: 'ZbotZero',
				text: 'I RETCONNED THE AURELIA MOTIF, IT\'S CANNON NOW!',
			},
			{
				from: 'anonymous',
				text: 'Dandruff isn\'t meant to be green, is it?... Oh wait, I know why-',
			},
			{
				from: 'anonymous',
				text: 'Baja Blast? more like Baja Blasting Deez Nuts.',
			},
			{
				from: 'anonymous',
				text: 'Did you remember to feed Cookie today?',
			},
			{
				from: 'Loto',
				text: 'Ow! That was my butt! ....Why does it go to my butt? ....DON\'T TOUCH MY BUTT!',
			},
			{
				from: 'Natsu',
				text: 'Wishing you health and happiness always~ 🌺',
			},
			{
				from: 'Natsu',
				text: '2027 is the year of THINGS and I\'m so exciteddddd 🤩',
			},
			{
				from: 'Natsu',
				text: 'One time you screamed "MY RED BALLS" during a Kingdom Hearts stream and that really stuck with me. 🔴',
			},
			{
				from: 'Alba',
				text: 'Happy Crimmas to Reli and The Aurelinauts. If Reli celebrates christmas does that mean that theres a space jesus?',
			},
			{
				from: 'Alba',
				text: '*After dying and getting knocked into lava by a falling zombie ambush, right after she threated another zombie with her sword* "Oh my god I\'m going to fucking explode" - 2026/01/30 -【 Minecraft】 I\'ve got that dog in me and it wants to mine and craft',
			},
			{
				from: 'Alba',
				text: '"Why do i have streamer mode on? Oh, because I\'m streaming" - 2026/12/13 -【Handcam】 Cheki Deco for the V-Moe Giveaway!',
			},
			{
				from: 'Alba',
				text: '"Where did my iron golems go?" - 2026/07/07 - 【V-Moe Minecraft SMP Adventure: Day 4】 We must venture forth!!! To the unknown!!! ⚔️',
			},
			{
				from: 'Alba',
				text: '"Someone\'s scared bitch! Get in the pool!" *Shoves a guy off a diving board and launches him headfirst into the edge of a pool"  - 2026/09/07 - 【Waterpark Simulator】 We\'re totally gonna run a good and honest waterpark trust',
			},
			{
				from: 'einiota',
				text: 'Christmas is the season of giving. But you don’t have to take everything to heart. Just because someone hurls an insult at you, it doesn’t mean you have to accept it or carry it around with you.',
			},
			{
				from: 'einiota',
				text: 'I wish you to stay in good health and lively',
			},
			{
				from: 'einiota',
				text: 'Jolly Christmas and Time with loved ones',
			},
			{
				from: 'andrew688k',
				text: 'Thanks for a great year reli!!!! You\'ve worked so hard this year, so YOU have some good rest and good sleep and good food Oughhhh',
			},
			{
				from: 'andrew688k',
				text: 'Second 3D concert PLEASE I wanna be there for one im on my knees',
			},
			{
				from: 'andrew688k',
				text: 'Hi there have you met this brand new vtuber Kora Aurora (0 connection to another kora btw)',
			},
			{
				from: 'Koihai',
				text: 'reli happiness 5ever',
			},
			{
				from: 'Jehemoth',
				text: 'Whoops! Bad Gacha roll. Fight 1 small dog sized mosquito or 100 regular sized mosquitos!',
			},
			{
				from: 'Jehemoth',
				text: 'I wish I could have 1 million dollars!!',
			},
			{
				from: 'nothing206-i3v',
				text: 'i only been with the community   for almost mouth and its been fun too watch your Kingdom Hearts  play through and your streams have been fun too watch and they make my day when  I\'m feeling down and this community   have made feel like home so thank you and i  hope too be here for more fun',
			},
			{
				from: 'nothing206-i3v',
				text: 'That was too close. You were almost a Jill sandwich." from Resident Evi',
			},
			{
				from: 'nothing206-i3v',
				text: '"I\'m going to be a one-man cheeseburger apocalypse." — Coach, Left 4 Dead 2',
			},
			{
				from: 'orokro',
				text: 'Moewy Crimmus! Another year, another snow globe!!',
				force_first: true,
			},
			{
				from: 'orokro',
				text: 'Steam Key (Scrambled, Real one in Discord) 3MGMQ-QZFBG-KQYPK',
			},
			{
				from: 'orokro',
				text: 'Stay strong, Gacha\'s strongest soldier',
			},
			{
				from: 'Eduji',
				text: 'Aw beans',
			},
			{
				from: 'Eduji',
				text: '*Reli-mobile noises*',
			},
			{
				from: 'Eduji',
				text: 'Aristotle Constantinople',
			},
			{
				from: 'Araziel',
				text: 'For you to keep reaching and shining on the best stages!',
			},
			{
				from: 'Araziel',
				text: 'For Ant Queen to catch and play with you~',
			},
			{
				from: 'Araziel',
				text: 'For you to keep being the cutest greatest alien idol 💜 gs',
			},
			{
				from: 'Melody',
				text: 'It\'s been wonderful meeting you and the aurelinauts! I wish for more V-Moe concerts in 2027!',
			},
			{
				from: 'Axel MF Crank',
				text: 'For crimmis i wish really bad for auwelia to have a sucessful year with all her endeavors and make a santas bag full of MONEY',
			},
			{
				from: 'Axel MF Crank',
				text: 'i love u',
			},
			{
				from: 'Axel MF Crank',
				text: 'im also in ur walls and will get you',
			},
		]
	}
};
