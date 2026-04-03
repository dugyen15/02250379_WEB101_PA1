Instagram Mobile Feed 

## Requirement 1: Use only React.js/Next.js

# What I did:

Used React 18 with Vite (not Create React App, as it's deprecated)
No jQuery, no vanilla JavaScript DOM manipulation
All UI rendered through React components

# Challenges faced:

Initially tried using create-react-app but read the PDF warning and switched to Vite
Learning curve with Vite's setup vs CRA

# How I overcame:

Followed Vite documentation for React setup
Used npm create vite@latest command

evidence in code:
// App.jsx - Pure React component
import { useState } from 'react';

function App() {
  const [posts, setPosts] = useState(postsData);
  return <div>{posts.map(post => <PostCard post={post} />)}</div>;
}

## Requirement 2: Create a proper component structure

# What I did:

Broke down Instagram UI into 8 reusable components
Created clear component hierarchy (parent-child relationships)
Each component has single responsibility

Structure:
App
├── TopNav
├── StoryBar
│   └── Story (x8)
├── PostCard (xN)
│   ├── PostHeader
│   ├── PostImage
│   ├── PostActions
│   └── PostFooter
├── BottomNav
└── CreateModal

# What I learned:

Breaking UI into small components makes code easier to debug
Reusable components save hundreds of lines of code
Props drilling can be annoying but works for small apps

##  Requirement 3: Implement responsive design (Desktop, Tablet, Mobile)

# What I did:

Used CSS media queries for 3 breakpoints
Mobile-first approach (default styles for phones)
Tested on actual device sizes using Chrome DevTools

/* Mobile (default) - iPhone SE, Pixel 5 */
.app { max-width: 100%; }

/* Tablet - iPad Mini, iPad Air */
@media (min-width: 768px) {
  .app { max-width: 700px; }
}

/* Desktop - Laptop, Monitor */
@media (min-width: 1024px) {
  .app { max-width: 800px; }
}

# Responsive features:

Stories: 64px on mobile → 74px on tablet → 84px on desktop
Fonts: 12px on mobile → 14px on tablet → 16px on desktop
Post images: full width on all devices, but container expands

# What I learned:

Mobile-first is easier than desktop-first
Use max-width on container, not fixed widths
Test early, test often with DevTools

## Requirement 4: Provide data source for reusable components

# What I did:

Created separate data file (src/data/instagramData.js)
All reusable components receive data via props
No hardcoded data inside components

# Data file structure:
// src/data/instagramData.js
export const storiesData = [
  { id: 1, username: "your_story", avatar: "url1", viewed: false },
  { id: 2, username: "emily", avatar: "url2", viewed: false },
  // ... 8 stories total
];

export const postsData = [
  {
    id: 1,
    username: "emily",
    avatar: "url",
    image: "post1.jpg",
    caption: "Beautiful sunset!",
    likes: 12453,
    liked: false,
    saved: false,
    comments: []
  },
  // ... multiple posts
];

# What I learned:

Separating data from UI is a best practice
Makes testing easier (can pass mock data)
Prepares app for backend integration

## Requirement 5: Document with clear comments and comprehensive README.md

# What I did:

Code Comments (Inline)
>Every component has:

Purpose comment at top
Inline comments for complex logic
Props explanation for reusable components

# README.md (Comprehensive)
Includes:

* Project overview (what the app does)
* Setup instructions (how to run)
* Component architecture (diagram + table)
* Functionality list (all features)
* Responsive breakpoints (3 sizes)
* Dependencies (react-icons, Vite)
* Testing instructions (how to verify)

## Overall Reflection

# What went well 

1. Component structure - Breaking UI into small pieces made development smooth
2. State management - useState was sufficient, no need for Redux
3. Responsive design - CSS Grid + Flexbox worked perfectly
4. Data separation - Easy to change content without touching components

## What was challenging 

1. Story viewed state - Needed to track which stories were opened
2. Solution: Used useState in parent and passed callback
3. Create post flow - Had to handle image upload and preview
4. Solution: Used FileReader API to convert to base64
5. Comment system - Needed to add new comments to existing list
6. Solution: Spread operator [...comments, newComment]

## What I would improve 

1. Add localStorage to persist likes/saves after page refresh
2. Add infinite scroll instead of loading all posts at once
3. Add image gallery support (multiple photos per post)
4. Add story progress bar (like real Instagram)

> github repository link: https://github.com/dugyen15/02250379_WEB101_PA1.git