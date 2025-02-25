export interface CoreWord {
	word: string;
	emoji: string;
}

export interface CoreWordCategory {
	name: string;
	emoji: string;
	words: Record<string, string>;
}

export const coreWordCategories: CoreWordCategory[] = [
	{
		name: 'Core',
		emoji: '⭐',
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
		emoji: '🎯',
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
		emoji: '💭',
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
		emoji: '▶️',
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
		emoji: '🤝',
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
		emoji: '❓',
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
		emoji: '📝',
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
		emoji: '📍',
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
		emoji: '🧭',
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
		emoji: '⏰',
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
		emoji: '🎁',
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
		emoji: '📅',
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
