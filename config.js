// The connection to the Simplified Travel platform. Everything here is public by design (no secrets).
// Replace each REPLACE_... value with the one you were given. Never put a private API key in this file.
window.DEMO_CONFIG = {
    apiUrl: 'https://api.development.simplified.travel',
    planner: 'leif',
    supabaseUrl: 'https://bugzuqvuqlwyyqrvrjif.supabase.co',
    supabaseKey: 'sb_publishable_CmN8NirMUpePYR2wXmZO1A_TQtxwhKw',
    realtimeUrl: 'wss://realtime.simplified.travel:6001/app/eaPPxag89nwvCJ6oa4yepwxF?protocol=7&client=st-sdk',
    // Optional: interactive maps need a Google Maps browser key (and a Map ID). Leave empty to show the plain map images.
    googleMapsKey: '',
    googleMapId: '',
};
