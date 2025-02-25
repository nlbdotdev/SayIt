import { writable } from 'svelte/store';

export interface MessageState {
    words: string[];
}

function createMessageStore() {
    const { subscribe, set, update } = writable<MessageState>({
        words: []
    });

    return {
        subscribe,
        addWord: (word: string) => update(state => ({
            words: [...state.words, word]
        })),
        removeLastWord: () => update(state => ({
            words: state.words.slice(0, -1)
        })),
        clearMessage: () => set({ words: [] }),
        speak: () => {
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance();
                subscribe(state => {
                    utterance.text = state.words.join(' ');
                })();
                window.speechSynthesis.speak(utterance);
            }
        }
    };
}

export const messageStore = createMessageStore(); 