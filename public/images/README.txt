PHOTO INSTRUCTIONS
==================

Add your graduation photographs to this folder.

Supported formats: .jpg, .jpeg, .png, .webp

The photos are configured in: src/data/photos.ts

To add your 40 photographs:
1. Copy your photos into this folder (public/images/).
2. Name them photo-01.jpg through photo-40.jpg,
   OR update the filenames in src/data/photos.ts to match your actual filenames.
3. Update the captions in src/data/photos.ts if desired.
4. Run `npm run build` to include them in the production build.

Missing photos are handled gracefully - they show a purple placeholder.
