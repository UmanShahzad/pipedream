// Sent in the User-Agent; package.json's version.
const VERSION = "0.1.0";

// The most addresses POST /batch takes in one call.
const MAX_BATCH = 1000;

// Flags only a key on a paid plan carries.
const KEYED_FLAGS = [
  "is_vpn",
  "is_hosting",
  "is_cdn",
  "is_resproxy",
  "is_dcproxy",
  "is_mobproxy",
  "is_ispproxy",
  "is_pubproxy",
  "is_bot",
];

export default {
  VERSION,
  MAX_BATCH,
  KEYED_FLAGS,
};
