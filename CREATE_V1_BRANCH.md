# Quick Guide: Creating Prototype v1 Branch

This guide helps you quickly create a v1 branch by removing v2 improvements.

---

## Step-by-Step Instructions

### 1. Create the Branch
```bash
git checkout -b prototype-v1
```

### 2. Remove v2 Improvements

#### A. Remove Cart Badge Animation
**File:** `src/components/Header.tsx`

**Find (around line 61-65):**
```tsx
{cartCount > 0 && (
  <span className="absolute -top-2 -right-2 bg-christmas-gold text-christmas-darkGreen w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold animate-bounce">
    {cartCount}
  </span>
)}
```

**Replace with:**
```tsx
{/* v1: No badge animation */}
```

**Result:** Cart icon will be smaller and less noticeable (v1 behavior)

---

#### B. Simplify AI Loading State
**File:** `src/pages/AiMealElf.tsx`

**Find the loading section (around line 150-170):**
```tsx
{loading && (
  <div className="...">
    <div className="text-6xl mb-4 animate-bounce">🎅</div>
    <p className="text-xl text-christmas-cream">Meal Elf is thinking...</p>
    {/* snowflakes */}
  </div>
)}
```

**Replace with:**
```tsx
{loading && (
  <div className="text-center py-8">
    <p className="text-christmas-cream">Loading...</p>
  </div>
)}
```

**Result:** Simple "Loading..." text instead of animated feedback

---

#### C. Remove Quick Status Buttons
**File:** `src/pages/owner/Orders.tsx`

**Find (lines 225-248):**
```tsx
{/* Quick Status Buttons */}
{selectedOrder.status !== 'delivered' && (
  <div className="grid grid-cols-2 gap-2">
    {/* ... quick buttons ... */}
  </div>
)}
```

**Delete this entire section**

**Result:** Only dropdown menu for status updates (v1 behavior)

---

#### D. Move Search Bar to Bottom
**File:** `src/pages/MenuList.tsx`

**Find (around line 60-71):**
```tsx
{/* Search and Filter */}
<div className="mb-8 space-y-4">
  <div className="relative max-w-md mx-auto">
    <input ... placeholder="Search in this category..." />
    <span className="absolute left-4 ...">🔍</span>
  </div>
  
  <div className="flex flex-wrap gap-2 justify-center">
    {/* filters */}
  </div>
</div>
```

**Move the search input AFTER the filters:**
```tsx
{/* Search and Filter */}
<div className="mb-8 space-y-4">
  <div className="flex flex-wrap gap-2 justify-center">
    {/* filters - move to top */}
  </div>
  
  {/* v1: Search at bottom, smaller */}
  <div className="relative max-w-xs mx-auto">
    <input ... placeholder="Search..." className="text-sm" />
  </div>
</div>
```

**Result:** Search is less prominent (v1 behavior)

---

#### E. Reduce Button Sizes (Optional)
**File:** Multiple files

**Find buttons with `px-4 py-2` or larger:**
```tsx
className="px-4 py-2 rounded-full ..."
```

**Change to:**
```tsx
className="px-3 py-1.5 rounded-full text-sm ..."
```

**Result:** Smaller touch targets (v1 behavior)

---

### 3. Commit v1
```bash
git add .
git commit -m "Prototype v1 - Initial version before user testing improvements"
```

### 4. Switch Back to v2
```bash
git checkout main
```

---

## Quick Script (Alternative)

If you want to automate this, create a script:

```bash
#!/bin/bash
# create-v1.sh

git checkout -b prototype-v1

# Remove cart badge (manual edit needed)
# Remove AI loading animation (manual edit needed)
# Remove quick status buttons (manual edit needed)
# Move search bar (manual edit needed)

echo "v1 branch created. Please manually remove v2 improvements as described."
echo "Then commit: git add . && git commit -m 'Prototype v1'"
```

---

## Verification Checklist

After creating v1, verify:

- [ ] Cart icon has NO animated badge
- [ ] AI loading shows simple "Loading..." text
- [ ] Order status page has ONLY dropdown (no quick buttons)
- [ ] Search bar is at bottom, smaller
- [ ] Buttons are smaller (optional)

---

## Deploy Both Versions

### Using Vercel:
1. Deploy `prototype-v1` branch → `snowy-spoon-v1.vercel.app`
2. Deploy `main` branch → `snowy-spoon-v2.vercel.app`

### Using Netlify:
1. Create site from `prototype-v1` branch
2. Create site from `main` branch

---

## Your Submission Links

```
1. Slides: [your link]

2. v1: https://snowy-spoon-v1.vercel.app
   (Initial version - issues documented in slides)

3. v2: https://snowy-spoon-v2.vercel.app
   (Improved version - fixes all v1 issues)
```

---

## Need Help?

If you want me to help you:
1. Create the exact code changes for v1
2. Set up deployment configurations
3. Create comparison screenshots

Just ask!

