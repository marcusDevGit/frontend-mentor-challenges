import amyrobsonPng from "../assets/avatars/image-amyrobson.png";
import amyrobsonWebp from "../assets/avatars/image-amyrobson.webp";
import juliusomoPng from "../assets/avatars/image-juliusomo.png";
import juliusomoWebp from "../assets/avatars/image-juliusomo.webp";
import maxblagunPng from "../assets/avatars/image-maxblagun.png";
import maxblagunWebp from "../assets/avatars/image-maxblagun.webp";
import ramsesmironPng from "../assets/avatars/image-ramsesmiron.png";
import ramsesmironWebp from "../assets/avatars/image-ramsesmiron.webp";

const DAY_MS = 86_400_000;

export const AVATARS_BY_USERNAME = {
  amyrobson: { png: amyrobsonPng, webp: amyrobsonWebp },
  juliusomo: { png: juliusomoPng, webp: juliusomoWebp },
  maxblagun: { png: maxblagunPng, webp: maxblagunWebp },
  ramsesmiron: { png: ramsesmironPng, webp: ramsesmironWebp },
};

export const CURRENT_USER = {
  username: "juliusomo",
  image: AVATARS_BY_USERNAME.juliusomo,
};

export function resolveUserAvatar(username) {
  return AVATARS_BY_USERNAME[username] ?? CURRENT_USER.image;
}

export function createInitialComments(now = Date.now()) {
  return [
    {
      id: 1,
      content:
        "Impressive! Though it seems the drag feature could be improved. But overall it looks incredible. You've nailed the design and the responsiveness at various breakpoints works really well.",
      createdAtTimestamp: now - 30 * DAY_MS,
      score: 12,
      userVote: 0,
      user: {
        username: "amyrobson",
        image: AVATARS_BY_USERNAME.amyrobson,
      },
      replies: [],
    },
    {
      id: 2,
      content:
        "Woah, your project looks awesome! How long have you been coding for? I'm still new, but think I want to dive into React as well soon. Perhaps you can give me an insight on where I can learn React? Thanks!",
      createdAtTimestamp: now - 14 * DAY_MS,
      score: 5,
      userVote: 0,
      user: {
        username: "maxblagun",
        image: AVATARS_BY_USERNAME.maxblagun,
      },
      replies: [
        {
          id: 3,
          content:
            "If you're still new, I'd recommend focusing on the fundamentals of HTML, CSS, and JS before considering React. It's very tempting to jump ahead but lay a solid foundation first.",
          createdAtTimestamp: now - 7 * DAY_MS,
          score: 4,
          userVote: 0,
          replyingTo: "maxblagun",
          user: {
            username: "ramsesmiron",
            image: AVATARS_BY_USERNAME.ramsesmiron,
          },
        },
        {
          id: 4,
          content:
            "I couldn't agree more with this. Everything moves so fast and it always seems like everyone knows the newest library/framework. But the fundamentals are what stay constant.",
          createdAtTimestamp: now - 2 * DAY_MS,
          score: 2,
          userVote: 0,
          replyingTo: "ramsesmiron",
          user: {
            username: "juliusomo",
            image: AVATARS_BY_USERNAME.juliusomo,
          },
        },
      ],
    },
  ];
}
