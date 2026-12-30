// Public frontend configuration.
// SUPABASE_URL: 'https://dycqkpctzrnwzpyyzozv.supabase.co',
// Only the Supabase project URL and the *anon* (public) key belong here.
// The anon key is safe in a browser because every table is protected by
// Row Level Security. NEVER put the service_role key in any frontend file.
//SUPABASE_ANON_KEY: 'sb_publishable_Ogdjyl92fyfavDFfCLz-CA_57abliLv',
// Leave SUPABASE_URL empty to run in DEMO MODE (data kept only in this browser).

export const CONFIG = {
  SUPABASE_URL: '',        // e.g. 'https://abcdefghijkl.supabase.co'
  SUPABASE_ANON_KEY: '',   // Project Settings -> API -> anon public key
  APP_NAME: 'Direct To Career — Mentorship For Future Growth',

  // Payments. UPI: students pay to this UPI ID (QR code or UPI app), enter the
  // 12-digit UTR / reference number, and an admin approves it under
  // Admin -> Payments & Plans before credits are added.
  UPI_ID: 'namitshukla008@okhdfcbank',
  UPI_PAYEE_NAME: 'JEE Main 2027 Portal',
  // Razorpay (card / net banking, automatic confirmation). Turn on only after the
  // Razorpay keys are set as Supabase secrets — see README section 3.5.
  RAZORPAY_ENABLED: false,
};
