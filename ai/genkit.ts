'use server';

import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import {googleCloud} from '@genkit-ai/google-cloud';

export const ai = genkit({
  plugins: [
    googleAI(),
    googleCloud({
      // Optional, enable for production APIs.
      // apiVersion: 'v1',
    }),
  ],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
