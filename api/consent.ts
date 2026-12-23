import { handleConsentRequest } from "./lib/consentRequest.js";

export default async function handler(request: Request): Promise<Response> {
  return handleConsentRequest(request);
}
