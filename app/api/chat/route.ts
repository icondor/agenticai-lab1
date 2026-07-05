/**
 * Endpoint de chat — PLACEHOLDER.
 *
 * Acest fișier va fi construit ÎMPREUNĂ cu trainer-ul în Lab 1, Block C.
 * Vom adăuga progresiv:
 *   1. Invoke simplu cu un singur mesaj
 *   2. Conversation history (array de messages)
 *   3. Streaming token-by-token cu Server-Sent Events
 *   4. Cost tracking în consolă
 *
 * NU șterge acest comentariu — îl vom înlocui pas cu pas la curs.
 */

import { NextRequest } from "next/server";

export async function POST(_request: NextRequest) {
  return Response.json(
    {
      error:
        "Endpoint-ul de chat va fi construit în Lab 1, Block C. Vezi /api/setup-check pentru verificarea setup-ului.",
    },
    { status: 501 },
  );
}
