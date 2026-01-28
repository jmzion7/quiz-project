# Coffee Personality Quiz - Requirements

## Overview
A "What's Your Coffee Personality?" quiz that recommends a coffee drink based on the user's personality type. Users answer fun lifestyle questions and get matched with their ideal coffee.

---

## Personality → Coffee Pairings (6 Results)

| Personality | Coffee Drink | Tagline | Image |
|-------------|--------------|---------|-------|
| Bold Adventurer | Double Espresso | "You live for intensity" | bold-adventurer.jpg |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" | sweet-enthusiast.jpg |
| Social Butterfly | Cappuccino | "Coffee is better with company" | social-butterfly.jpg |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" | night-owl.jpg |
| Health Nut | Oat Milk Americano | "Wellness in every sip" | health-nut.jpg |
| Artisan Snob | Pour-Over, Single Origin | "You know what you like" | artisan-snob.jpg |

---

## Result Display Style

**Show all percentages** - Users see their full breakdown across all personality types, with all coffee recommendations visible. Example: "You're 40% Bold Adventurer, 25% Night Owl, 20% Artisan Snob..."

---

## Visual Style

**Warm & Cozy (Style 4) + Icons**
- Earth tones, soft gradients, inviting feel
- Coffee shop vibes
- Rounded corners, warm backgrounds
- Serif headings (Libre Baskerville or similar)
- Sans-serif body text (Source Sans Pro or similar)
- **Include emoji icons next to each answer option** (like Style 1)

---

## Images

Yes - one image per personality result:
- `/public/images/bold-adventurer.jpg`
- `/public/images/sweet-enthusiast.jpg`
- `/public/images/social-butterfly.jpg`
- `/public/images/night-owl.jpg`
- `/public/images/health-nut.jpg`
- `/public/images/artisan-snob.jpg`

---

## Quiz Questions (6 Questions, Lifestyle & Preferences)

### Q1: What's your ideal Saturday morning?
| Answer | Maps To |
|--------|---------|
| Up early for a run or adventure | Bold Adventurer |
| Slow morning, comfy blanket, good book | Sweet Enthusiast |
| Brunch plans with friends | Social Butterfly |
| Still recovering from last night | Night Owl |
| Yoga or a healthy smoothie first | Health Nut |
| Farmers market for specialty ingredients | Artisan Snob |

### Q2: You're planning a vacation. What sounds best?
| Answer | Maps To |
|--------|---------|
| Backpacking somewhere off the beaten path | Bold Adventurer |
| Beach resort with umbrella drinks | Sweet Enthusiast |
| Group trip with your closest friends | Social Butterfly |
| City known for nightlife | Night Owl |
| Wellness retreat or hiking trip | Health Nut |
| Food & wine tour in a foreign country | Artisan Snob |

### Q3: It's Friday night. Where are you?
| Answer | Maps To |
|--------|---------|
| Trying that new extreme escape room | Bold Adventurer |
| Movie night with snacks at home | Sweet Enthusiast |
| House party or bar with the crew | Social Butterfly |
| Out until 3am, obviously | Night Owl |
| Early gym session, then early to bed | Health Nut |
| Intimate dinner at an underrated restaurant | Artisan Snob |

### Q4: What's on your breakfast plate?
| Answer | Maps To |
|--------|---------|
| Black coffee, maybe some eggs, let's go | Bold Adventurer |
| Pancakes with extra syrup | Sweet Enthusiast |
| Whatever everyone else is having | Social Butterfly |
| Breakfast? It's 2pm | Night Owl |
| Avocado toast and a green juice | Health Nut |
| Sourdough I made myself with cultured butter | Artisan Snob |

### Q5: How do you approach a new hobby?
| Answer | Maps To |
|--------|---------|
| Jump in headfirst, figure it out later | Bold Adventurer |
| Pick something cozy and relaxing | Sweet Enthusiast |
| Whatever my friends are into | Social Butterfly |
| Anything I can do late at night | Night Owl |
| Something active that keeps me fit | Health Nut |
| Research obsessively, buy the best gear | Artisan Snob |

### Q6: What's your texting style?
| Answer | Maps To |
|--------|---------|
| Short, direct, no fluff | Bold Adventurer |
| Lots of emojis and exclamation points!! | Sweet Enthusiast |
| Always in multiple group chats | Social Butterfly |
| "Sorry just saw this" at midnight | Night Owl |
| Voice memos while walking | Health Nut |
| Perfectly punctuated paragraphs | Artisan Snob |

---

## Quiz Logic

1. User answers 6 questions
2. Each answer adds 1 point to a personality type
3. At the end, calculate percentage for each personality
4. Display results showing all percentages, ranked from highest to lowest
5. Show the coffee recommendation and image for each personality type

---

## Technical Notes

- Framework: Next.js
- Language: JavaScript
- Styling: Warm/cozy theme with earth tones
- Images stored in `/public/images/`
