import { handleConsentRequest } from "./lib/consentRequest";

export default async function handler(request: Request): Promise<Response> {
  return handleConsentRequest(request);
}
