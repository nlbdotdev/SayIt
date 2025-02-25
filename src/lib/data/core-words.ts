export interface CoreWord {
	word: string;
	emoji: string;
}

export interface CoreWordCategory {
	name: string;
	words: Record<string, string>;
}

export const coreWordCategories: CoreWordCategory[] = [
	{
		name: 'Core',
		words: {
			I: '👤',
			You: '👥',
			It: '🔹',
			Me: '🙋‍♂️',
			My: '🛠',
			We: '🫂',
			They: '👥',
			He: '👦',
			She: '👩'
		}
	},
	{
		name: 'Needs',
		words: {
			Hungry: '🍽',
			Thirsty: '🥤',
			Hot: '🔥',
			Cold: '❄️',
			Sick: '🤒',
			Sleepy: '😴',
			Bathroom: '🚽',
			Pain: '🤕',
			Help: '🆘'
		}
	},
	{
		name: 'Feelings',
		words: {
			Happy: '😊',
			Sad: '😢',
			Angry: '😡',
			Scared: '😨',
			Excited: '🤩',
			Tired: '🥱',
			Lonely: '😔',
			Proud: '🏆',
			Bored: '😑',
			Hurt: '🤕'
		}
	},
	{
		name: 'Actions',
		words: {
			Want: '❤️',
			Need: '📌',
			Go: '➡️',
			Stop: '✋',
			Come: '👋',
			Make: '🔨',
			Do: '✅',
			Get: '📦',
			Help: '🆘',
			Say: '🗣',
			Tell: '📢',
			Look: '👀',
			See: '🔍',
			Find: '🧐',
			Put: '📥',
			Open: '🔓',
			Close: '🔒',
			Eat: '🍎',
			Drink: '🥤',
			Like: '👍',
			Feel: '💭',
			Play: '🎮',
			Work: '💼',
			Read: '📖'
		}
	},
	{
		name: 'Social',
		words: {
			Yes: '✅',
			No: '❌',
			Not: '🚫',
			"Don't": '⛔',
			Please: '🙏',
			'Thank you': '🙌',
			Hi: '👋',
			Hello: '🤗',
			Goodbye: '👋'
		}
	},
	{
		name: 'Questions',
		words: {
			What: '❓',
			Where: '📍',
			Who: '🧑‍🤝‍🧑',
			When: '⏳',
			Why: '🤔',
			How: '🛠'
		}
	},
	{
		name: 'Descriptions',
		words: {
			Good: '👍',
			Bad: '👎',
			More: '➕',
			Big: '🔵',
			Small: '🔹',
			Fast: '⚡',
			Slow: '🐢',
			Same: '🔁',
			Different: '🔀',
			Pretty: '🌸',
			New: '🆕',
			Old: '🏚'
		}
	},
	{
		name: 'Places',
		words: {
			Here: '📍',
			There: '📍',
			Home: '🏠',
			School: '🏫',
			Car: '🚗',
			Outside: '🌳',
			Park: '🎢',
			Bed: '🛏',
			Store: '🏪',
			Hospital: '🏥'
		}
	},
	{
		name: 'Directions',
		words: {
			On: '🔛',
			Off: '🔘',
			In: '📥',
			Out: '📤',
			Up: '⬆️',
			Down: '⬇️',
			To: '➡️',
			For: '🎯',
			With: '🤝',
			Under: '⬇️',
			Left: '⬅️',
			Right: '➡️'
		}
	},
	{
		name: 'Time',
		words: {
			Now: '⏳',
			Later: '🕒',
			Again: '🔄',
			Morning: '🌅',
			Day: '🌞',
			Night: '🌙',
			Today: '📅',
			Tomorrow: '🗓',
			Yesterday: '⏮',
			Soon: '⌛'
		}
	},
	{
		name: 'Objects',
		words: {
			Food: '🍔',
			Drink: '🥤',
			Ball: '🏀',
			Toy: '🧸',
			Book: '📖',
			Music: '🎵',
			Movie: '🎥',
			Light: '💡',
			Computer: '💻',
			Key: '🔑',
			Bike: '🚲',
			Train: '🚆',
			Airplane: '✈️'
		}
	},
	{
		name: 'Daily Life',
		words: {
			Toilet: '🚽',
			Shower: '🚿',
			Bath: '🛁',
			'Wake Up': '⏰',
			Sleep: '🛌',
			Breakfast: '🥞',
			Lunch: '🍽',
			Dinner: '🍝',
			Backpack: '🎒'
		}
	}
];
