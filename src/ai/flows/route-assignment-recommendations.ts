// This is a server-side file.
'use server';

/**
 * @fileOverview A route assignment recommendation AI agent.
 *
 * - getRouteAssignmentRecommendations - A function that provides route assignment recommendations based on available buses, routes, and student locations.
 * - RouteAssignmentRecommendationsInput - The input type for the getRouteAssignmentRecommendations function.
 * - RouteAssignmentRecommendationsOutput - The return type for the getRouteAssignmentRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RouteAssignmentRecommendationsInputSchema = z.object({
  availableBuses: z.array(
    z.object({
      busId: z.string().describe('The unique identifier for the bus.'),
      capacity: z.number().describe('The seating capacity of the bus.'),
      currentLocation: z
        .string()
        .describe(
          'The current GPS coordinates of the bus, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
        ),
    })
  ).describe('A list of available buses with their capacity and current location.'),
  routes: z.array(
    z.object({
      routeId: z.string().describe('The unique identifier for the route.'),
      stops: z.array(
        z.object({
          stopId: z.string().describe('The unique identifier for the stop.'),
          location: z
            .string()
            .describe(
              'The GPS coordinates of the bus stop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
            ),
          studentCount: z.number().describe('The number of students at this stop.'),
        })
      ).describe('A list of stops along the route with their locations and student counts.'),
    })
  ).describe('A list of routes with their stops and student counts.'),
});

export type RouteAssignmentRecommendationsInput = z.infer<
  typeof RouteAssignmentRecommendationsInputSchema
>;

const RouteAssignmentRecommendationsOutputSchema = z.array(
  z.object({
    busId: z.string().describe('The bus ID assigned to the route.'),
    routeId: z.string().describe('The route ID assigned to the bus.'),
    justification: z
      .string()
      .describe('The AI justification for this particular assignment.'),
  })
);

export type RouteAssignmentRecommendationsOutput = z.infer<
  typeof RouteAssignmentRecommendationsOutputSchema
>;

export async function getRouteAssignmentRecommendations(
  input: RouteAssignmentRecommendationsInput
): Promise<RouteAssignmentRecommendationsOutput> {
  return routeAssignmentRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'routeAssignmentRecommendationsPrompt',
  input: {schema: RouteAssignmentRecommendationsInputSchema},
  output: {schema: RouteAssignmentRecommendationsOutputSchema},
  prompt: `You are an AI assistant that recommends efficient bus to route assignments based on bus capacity, route student counts, and locations of each. Consider minimizing travel time and maximizing resource utilization.

Available Buses:
{{#each availableBuses}}
  - Bus ID: {{busId}}, Capacity: {{capacity}}, Location: {{media url=currentLocation}}
{{/each}}

Routes:
{{#each routes}}
  - Route ID: {{routeId}}
  Stops:
  {{#each stops}}
    - Stop ID: {{stopId}}, Location: {{media url=location}}, Students: {{studentCount}}
  {{/each}}
{{/each}}

Based on the above information, provide a list of bus to route assignments with a short justification for each assignment. Return a JSON array.`,
});

const routeAssignmentRecommendationsFlow = ai.defineFlow(
  {
    name: 'routeAssignmentRecommendationsFlow',
    inputSchema: RouteAssignmentRecommendationsInputSchema,
    outputSchema: RouteAssignmentRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

