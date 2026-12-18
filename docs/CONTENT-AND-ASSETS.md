# Content and asset report

Main source: `docs/Devbay Corporate Profile  2026.pdf`. Anything that did not come from it is listed here.

## To supply or confirm before launch

| Item | Now | Where |
|---|---|---|
| "Client Name" testimonial | Placeholder, kept for now at the owner's request | `homeTestimonials` in `src/data/site.ts` |
| Ahmed Khan and Ahmed Al Balushi testimonials | From the supplied homepage design, not the profile. Confirm the quotes, names and photos | same |
| Testimonial videos | Play buttons say "Video coming soon" | `videoUrl` in the same list |
| Facebook, Instagram, X, YouTube | Icons shown without links | `socialLinks` in `src/data/site.ts` |
| Project counts: Pakistan 28, UK 18, Qatar 12 | From the supplied design, not the profile | `globalPresence` in `src/data/site.ts` |
| United States, Australia, South Africa | Added at the owner's request, without counts | same |
| Client logos and project figures | From the profile. Confirm each client agrees to publication | `clientLogos`, `src/data/projects.ts` |
| Jazz Mosafir figures | Dated January 2024 on the page | `src/data/projects.ts` |
| Service descriptions | The profile gives only the names; the text was written for this site | `services` in `src/data/site.ts` |
| Privacy Policy and Terms | Need a legal review | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` |
| Phone number | None supplied, none shown | `src/data/company.ts` |

## Images

| Folder in `public/images` | Source |
|---|---|
| `hero/devbay-hero-*.webp` | Supplied hero artwork |
| `work`, `clients`, `team`, `industries` | Extracted from the Corporate Profile |
| `services` | 3D scenes rendered for this site |
| `stories` | Supplied homepage design |
| `portfolio`, `hero/architecture.webp`, `hero/city.webp`, `hero/interior.webp` | Unsplash photographs from the first version. No longer used on any page, so they can be deleted |

Customer details visible in the Soneri Digital Bank app screenshot are blurred. Keep them blurred if the picture is replaced.

The country outlines on the globe come from Natural Earth data (world-atlas 110m, public domain).
