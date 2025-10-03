import { tool as createTool } from 'ai';
import { z } from 'zod';

export const searchTool = createTool({
    description: 'Searh for properties through ElasticSearch',
    inputSchema: z.object({
        location: z.string().describe('The location of the property'),
    }),
    execute: async function ({ location }) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        return { price: '£2,500', name: 'Harry Test', location };
    },
});

export const tools = {
    searchResults: searchTool,
};