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
];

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
		quotes: [
			// TEMP: copied from 2025 until the 2026 quotes arrive.
			// Replace these with the 2026 quotes; this is a separate copy, so 2025 is unaffected.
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
	}
};
