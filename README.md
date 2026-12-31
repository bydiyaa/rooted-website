# Rooted

## Run
    npm install
    npm run dev      # http://localhost:3000

## Add your content (lib/content.ts)
- FORM_URL: your Google Form link
- VIDEOS: clips placed in public/videos (short, compressed MP4)
- PHOTOS: approved photos placed in public/gallery

## Google Form
Fields: name, city, tree type, photo (File upload), consent checkbox.
Uploads land in your Drive. File upload requires people to sign in to Google.

## Put it online
1. Upload this folder to a GitHub repository.
2. On vercel.com choose Add New > Project, import it, and press Deploy.
