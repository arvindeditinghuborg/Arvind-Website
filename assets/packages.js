/*
  PACKAGES & PRICES — yahan se sab pages (Home, Packages, har Service page) update hote hain.
  Price / features badalne ho to bas neeche ke text edit karo. featured:true = 'MOST POPULAR' badge.
  Note: yahi prices Google ke liye service pages ke JSON-LD me bhi hain — bade badlav ke baad build dobara chalana ya wahan bhi update karna.
*/
window.PACKAGES = {
  "categories": [
    {
      "key": "youtube",
      "name": "YouTube Editing",
      "icon": "🎬",
      "page": "youtube-video-editing.html",
      "intro": "Per-video pricing for long-form YouTube edits. Pick the level of polish your channel needs.",
      "tiers": [
        {
          "name": "Basic",
          "price": "₹1,499",
          "per": "/ video",
          "sub": "Clean, simple edit for talking-head and vlog videos.",
          "featured": false,
          "features": [
            "Up to 5 min final video",
            "Cuts, pacing & silence removal",
            "Basic captions & on-screen text",
            "Colour correction",
            "Royalty-free music",
            "1 revision round"
          ]
        },
        {
          "name": "Standard",
          "price": "₹3,499",
          "per": "/ video",
          "sub": "The sweet spot for growing channels.",
          "featured": true,
          "features": [
            "Up to 12 min final video",
            "Everything in Basic",
            "Motion titles & lower thirds",
            "Sound design & audio cleanup",
            "Custom thumbnail included",
            "2 revision rounds"
          ]
        },
        {
          "name": "Premium",
          "price": "₹6,999",
          "per": "/ video",
          "sub": "Full cinematic polish with complete packaging.",
          "featured": false,
          "features": [
            "Up to 25 min final video",
            "Everything in Standard",
            "Custom motion graphics & transitions",
            "Advanced colour grading",
            "SEO title, description & tags",
            "3 revisions, priority delivery"
          ]
        }
      ]
    },
    {
      "key": "reels",
      "name": "Reels & Shorts",
      "icon": "📱",
      "page": "reels-shorts-editing.html",
      "intro": "Monthly reel packages for creators and brands who post regularly.",
      "tiers": [
        {
          "name": "Starter",
          "price": "₹4,999",
          "per": "/ month",
          "sub": "For creators just starting a posting routine.",
          "featured": false,
          "features": [
            "8 reels or shorts per month",
            "Hook-first vertical edits",
            "Animated subtitles",
            "Music & sound effects",
            "Cover image for each reel",
            "1 revision per reel"
          ]
        },
        {
          "name": "Growth",
          "price": "₹8,999",
          "per": "/ month",
          "sub": "Consistent posting for growing accounts.",
          "featured": true,
          "features": [
            "15 reels or shorts per month",
            "Everything in Starter",
            "Trend-aware transitions & zooms",
            "Long video → clips repurposing",
            "Caption & hashtag suggestions",
            "Priority turnaround"
          ]
        },
        {
          "name": "Pro",
          "price": "₹14,999",
          "per": "/ month",
          "sub": "High-volume content for brands and agencies.",
          "featured": false,
          "features": [
            "30 reels or shorts per month",
            "Everything in Growth",
            "Custom brand style & templates",
            "Posting-calendar guidance",
            "Story & cover designs",
            "2 revisions per reel, fastest turnaround"
          ]
        }
      ]
    },
    {
      "key": "motion",
      "name": "Motion Graphics",
      "icon": "✨",
      "page": "motion-graphics.html",
      "intro": "Project-based pricing for titles, brand animation and explainer videos.",
      "tiers": [
        {
          "name": "Titles Pack",
          "price": "₹2,499",
          "per": "/ project",
          "sub": "Animated title or logo reveal for your videos.",
          "featured": false,
          "features": [
            "Title or logo reveal (up to 10 sec)",
            "1 design concept",
            "16:9 and 9:16 versions",
            "Transparent (alpha) file option",
            "1 revision round"
          ]
        },
        {
          "name": "Brand Pack",
          "price": "₹5,999",
          "per": "/ project",
          "sub": "A complete animated identity for your channel or brand.",
          "featured": true,
          "features": [
            "Logo animation + intro",
            "5 lower thirds",
            "3 custom transitions",
            "Brand colours & fonts applied",
            "All aspect ratios delivered",
            "2 revision rounds"
          ]
        },
        {
          "name": "Explainer",
          "price": "₹12,999",
          "per": "/ project",
          "sub": "Story-driven animated explainer or promo.",
          "featured": false,
          "features": [
            "Up to 60 sec animated video",
            "Script-to-storyboard support",
            "Custom 2D/3D-style animation",
            "Voice-over sync & sound design",
            "Subtitles included",
            "3 revision rounds"
          ]
        }
      ]
    },
    {
      "key": "thumbnails",
      "name": "Thumbnails & Design",
      "icon": "🖼️",
      "page": "thumbnails-graphic-design.html",
      "intro": "Design packs for thumbnails, covers and social creatives.",
      "tiers": [
        {
          "name": "Starter",
          "price": "₹999",
          "per": "/ 5 designs",
          "sub": "Perfect for a few videos or a trial run.",
          "featured": false,
          "features": [
            "5 thumbnails or covers",
            "Channel-style matching",
            "High-resolution delivery",
            "1 revision per design"
          ]
        },
        {
          "name": "Growth",
          "price": "₹2,499",
          "per": "/ 15 designs",
          "sub": "Ideal for channels uploading weekly.",
          "featured": true,
          "features": [
            "15 thumbnails or covers",
            "Everything in Starter",
            "A/B variations on request",
            "Social post templates",
            "2 revisions per design"
          ]
        },
        {
          "name": "Pro",
          "price": "₹4,499",
          "per": "/ 30 designs",
          "sub": "Complete visual identity for creators and brands.",
          "featured": false,
          "features": [
            "30 thumbnails or creatives",
            "Everything in Growth",
            "Channel art & banner",
            "Consistent brand kit",
            "Priority turnaround"
          ]
        }
      ]
    },
    {
      "key": "ai",
      "name": "AI Video",
      "icon": "🤖",
      "page": "ai-video-generation.html",
      "intro": "AI-assisted clips, story sequences and full campaigns, finished in the edit.",
      "tiers": [
        {
          "name": "AI Shots",
          "price": "₹2,999",
          "per": "/ project",
          "sub": "AI B-roll and concept clips for your video.",
          "featured": false,
          "features": [
            "10 AI video clips",
            "Image-to-video animation",
            "Consistent visual style",
            "1080p upscaled delivery",
            "1 revision round"
          ]
        },
        {
          "name": "AI Story",
          "price": "₹7,999",
          "per": "/ project",
          "sub": "A complete AI-generated sequence with sound.",
          "featured": true,
          "features": [
            "30–45 sec AI sequence",
            "Storyboard & prompt design",
            "Consistent characters & style",
            "Edit, music & sound design",
            "2 revision rounds"
          ]
        },
        {
          "name": "AI Campaign",
          "price": "₹14,999",
          "per": "/ project",
          "sub": "Short AI film or ad for brands and promos.",
          "featured": false,
          "features": [
            "60–90 sec AI film or ad",
            "Concept & storyboard",
            "Custom motion graphics",
            "Voice-over sync & subtitles",
            "3 revision rounds"
          ]
        }
      ]
    },
    {
      "key": "travel",
      "name": "Travel Content",
      "icon": "🧳",
      "page": "travel-destination-content.html",
      "intro": "Monthly content packages for travel agencies, tour operators and hotels.",
      "tiers": [
        {
          "name": "Destination Lite",
          "price": "₹7,999",
          "per": "/ month",
          "sub": "Get started with consistent destination content.",
          "featured": false,
          "features": [
            "6 destination reels",
            "Captions, hashtags & CTAs",
            "3 promotional creatives",
            "1 revision per video"
          ]
        },
        {
          "name": "Destination Pro",
          "price": "₹14,999",
          "per": "/ month",
          "sub": "Reels, long videos and SEO for growing agencies.",
          "featured": true,
          "features": [
            "12 reels + 2 long videos",
            "SEO titles & descriptions",
            "8 thumbnails & creatives",
            "Monthly content plan",
            "2 revisions per video"
          ]
        },
        {
          "name": "Agency",
          "price": "₹24,999",
          "per": "/ month",
          "sub": "Full content engine for agencies and tour brands.",
          "featured": false,
          "features": [
            "20 reels + 4 long videos",
            "Complete SEO text package",
            "20 creatives & thumbnails",
            "Content calendar & strategy",
            "Priority turnaround"
          ]
        }
      ]
    }
  ]
};
