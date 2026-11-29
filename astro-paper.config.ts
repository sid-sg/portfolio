import { defineAstroPaperConfig } from "./src/types/config";

const author = "Siddharth Sengupta";
const github = "https://github.com/sid-sg";

export default defineAstroPaperConfig({
  site: {
    url: "http://localhost:4321", // Set this to the public origin before deployment.
    title: author,
    description:
      "Personal website of Siddharth Sengupta — software engineer interested in systems programming, programming languages, compilers and open-source software.",
    author,
    profile: github,
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "Asia/Kolkata",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  // Empty URLs are hidden until configured.
  socials: [
    { name: "github", url: github, linkTitle: "Siddharth on GitHub" },
    { name: "x", url: "https://x.com/sg__sid", linkTitle: "Siddharth on X" },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/siddharth-sengupta-ba3126250/",
      linkTitle: "Siddharth on LinkedIn",
    },
    { name: "letterboxd", url: "https://letterboxd.com/sid_still_matic", linkTitle: "Siddharth on Letterboxd" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
