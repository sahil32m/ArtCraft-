# ArtCraft

ArtCraft is an AI-first 3D creation workspace. This repository currently contains the V1 starter interface and an interactive local preview prototype.

## Current V1 status

- Professional dark responsive workspace UI
- Prompt input with basic validation
- Reference image file picker (local filename display only)
- Interactive Three.js preview with orbit and zoom
- Prompt classification into starter preview shapes
- Preview information export
- API route scaffold ready for a real text/image-to-3D provider

**Important:** The current generator is a local preview recipe, not an AI model-generation service. It does not create production meshes or export GLB/FBX geometry yet. A provider integration, credentials, job polling, secure storage and real mesh export are required for that.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Next milestones

1. Integrate a licensed text/image-to-3D provider through server-side API routes.
2. Add asynchronous generation jobs, progress polling and secure asset storage.
3. Add real GLB/GLTF download and model metadata.
4. Add authentication and saved projects.
5. Add creator uploads, marketplace listings, licenses and checkout.

## Environment

No API key is required for the local preview prototype. When a provider is selected, add its secret only to server-side environment variables (for example, `.env.local`); never expose provider secrets with a `NEXT_PUBLIC_` variable.

## License

Project license to be decided by the repository owner.
