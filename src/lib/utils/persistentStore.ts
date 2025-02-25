import { writable, type Writable } from 'svelte/store'

export function persistentStore<T>(key: string, initialValue: T): Writable<T> {
    // Create a writable store with the initial value
    const store = writable<T>(initialValue)

    // Only run this code on the client side
    if (typeof window !== 'undefined') {
        // Get stored value from localStorage, or use initialValue
        const storedValue = localStorage.getItem(key)
        if (storedValue !== null) {
            store.set(JSON.parse(storedValue))
        }

        // Subscribe to changes and update localStorage
        store.subscribe((value) => {
            localStorage.setItem(key, JSON.stringify(value))
        })
    }

    return store
} 