import { handleConsentRequest } from "./lib/consentRequest.js";

export default {
  fetch(request: Request): Promise<Response> {
    return handleConsentRequest(request);
  },
};
