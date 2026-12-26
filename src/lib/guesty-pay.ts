// GuestyPay's browser form. The card is entered into Guesty's own fields and comes back as a token,
// so card numbers never reach this site's server. The call shape is the one already working on the previous site.
type Guest = { firstName: string; lastName: string; email: string; phone: string };
type SDK = {
  render: (options: { containerId: string; providerId: string; paymentMethod: "card"; onStatusChange: (valid: boolean) => void }) => Promise<void>;
  submit: (payload: { amount: number; currency: string; listingId: string; quoteId: string; guest: Guest; apiVersion: "v3"; method: "verify" }) => Promise<{ _id?: string }>;
  destroy: () => void;
};
declare global { interface Window { guestyTokenization?: SDK } }

export async function loadGuestyPay(): Promise<SDK> {
  if (window.guestyTokenization) return window.guestyTokenization;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://pay.guesty.com/tokenization/v3/init.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => { script.remove(); reject(new Error("The secure card form did not load. Please refresh the page and try again.")); };
    document.head.appendChild(script);
  });
  if (!window.guestyTokenization) throw new Error("The secure card form did not load. Please refresh the page and try again.");
  return window.guestyTokenization;
}
