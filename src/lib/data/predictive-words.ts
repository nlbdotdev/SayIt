export interface PredictiveWord {
    id: string;
    text: string;
    frequency: number;
    lastUsed?: Date;
    categories?: string[];
}

export const predictiveWords: PredictiveWord[] = [
    {
        id: '1',
        text: 'I',
        frequency: 100,
        categories: ['pronouns', 'common']
    },
    {
        id: '2',
        text: 'want',
        frequency: 90,
        categories: ['verbs', 'common']
    },
    {
        id: '3',
        text: 'need',
        frequency: 85,
        categories: ['verbs', 'common']
    },
    {
        id: '4',
        text: 'help',
        frequency: 80,
        categories: ['verbs', 'nouns', 'common']
    },
    {
        id: '5',
        text: 'please',
        frequency: 75,
        categories: ['polite', 'common']
    }
]; 