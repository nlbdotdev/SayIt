export interface PredictivePhrase {
    id: string;
    text: string;
    frequency: number;
    lastUsed?: Date;
    context?: string[];
    words: string[];
}

export const predictivePhrases: PredictivePhrase[] = [
    {
        id: '1',
        text: 'I want to',
        frequency: 100,
        context: ['requests', 'desires'],
        words: ['I', 'want', 'to']
    },
    {
        id: '2',
        text: 'Can you help me',
        frequency: 95,
        context: ['requests', 'assistance'],
        words: ['Can', 'you', 'help', 'me']
    },
    {
        id: '3',
        text: 'I need to',
        frequency: 90,
        context: ['needs', 'requirements'],
        words: ['I', 'need', 'to']
    },
    {
        id: '4',
        text: 'Please give me',
        frequency: 85,
        context: ['requests', 'polite'],
        words: ['Please', 'give', 'me']
    },
    {
        id: '5',
        text: 'I would like',
        frequency: 80,
        context: ['requests', 'polite', 'formal'],
        words: ['I', 'would', 'like']
    }
]; 