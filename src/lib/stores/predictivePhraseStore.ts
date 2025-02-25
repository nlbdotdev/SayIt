import { writable } from 'svelte/store';

export const predictivePhrases = writable<string[]>([]);
export const isLoading = writable(false);

let debounceTimer: NodeJS.Timeout;

export async function fetchPredictivePhrases(text: string) {
    console.log('Fetching predictive phrases for:', text);
    
    // Remove duplicate consecutive words
    const words = text.split(' ');
    const uniqueWords = words.filter((word, index) => word !== words[index - 1]);
    const cleanedText = uniqueWords.join(' ');
    
    // Clear any existing timeout
    clearTimeout(debounceTimer);
    
    // Set a new timeout
    debounceTimer = setTimeout(async () => {
        isLoading.set(true);
        try {
            const res = await fetch("http://localhost:3000/api/hybridPredict", {
                method: "POST",
                body: JSON.stringify({ text: cleanedText }),
                headers: { "Content-Type": "application/json" }
            });

            const data = await res.json();
            console.log('Received predictive phrases:', data);

            if (!data.error) {
                // Normalize the response data
                const normalizedPhrases = data.flatMap(item => {
                    // If it's a comma-separated string, split and clean
                    if (typeof item === 'string' && item.includes(',')) {
                        return item.split(',').map(word => word.trim()).filter(Boolean);
                    }
                    // Return single items as is
                    return item;
                });

                // Remove duplicates and empty strings
                const uniquePhrases = [...new Set(normalizedPhrases)].filter(Boolean);
                predictivePhrases.set(uniquePhrases);
            } else {
                predictivePhrases.set([]);
            }
        } catch (error) {
            console.error('Error fetching predictive phrases:', error);
            predictivePhrases.set([]);
        } finally {
            isLoading.set(false);
        }
    }, 100); // 100ms debounce
} 