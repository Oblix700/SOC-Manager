
'use server';

import { Readable } from 'stream';

// This server action is now a placeholder. The actual seeding logic
// is in the command-line script at /scripts/seed.ts, which uses the
// Firebase Admin SDK for reliable, permission-independent execution.
export async function runSeed(): Promise<ReadableStream<Uint8Array>> {
    const stream = new Readable({
        read() {}
    });

    const encoder = new TextEncoder();
    
    const message = `
================================================================
 Seeding via UI is disabled to prevent server permission issues.
================================================================

To seed your database, please run the following command in the 
terminal panel at the bottom of the Firebase Studio window:

npm run db:seed

This command uses the Firebase Admin SDK to safely and reliably
populate your database with the initial data.
`;
    
    stream.push(encoder.encode(message + '\n'));
    stream.push(null);

    return Readable.toWeb(stream) as ReadableStream<Uint8Array>;
}
