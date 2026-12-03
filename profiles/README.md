# Reusable Creative Profiles

Store named visual identities (`<profile-id>.json`) here so consistent art direction, color palettes, typography, motion personality, camera language, and sound identity can be reused across multiple videos.

## Built-in Profiles
Defined in [`runtime/creative/creativeProfiles.ts`](../runtime/creative/creativeProfiles.ts):
- `technical-explainer`
- `swiss-editorial`
- `anime-action`
- `cartoon-character`
- `cinematic-3d-product`
- `space-science`

## CLI Commands
```bash
node scripts/creative-profile.js list
node scripts/creative-profile.js create my-brand --base technical-explainer --name "My Brand"
node scripts/creative-profile.js show my-brand
```
