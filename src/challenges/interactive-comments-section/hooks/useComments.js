import { useEffect, useState } from "react";
import {
  CURRENT_USER,
  createInitialComments,
  resolveUserAvatar,
} from "../utils/commentsData";

const STORAGE_KEY = "ics-comments-v1";
const CLOCK_INTERVAL_MS = 60_000;

function normalizeItem(item) {
  const username = item?.user?.username;
  return {
    ...item,
    score: typeof item?.score === "number" ? item.score : 0,
    userVote: item?.userVote === 1 || item?.userVote === -1 ? item.userVote : 0,
    createdAtTimestamp:
      typeof item?.createdAtTimestamp === "number"
        ? item.createdAtTimestamp
        : Date.now(),
    user: {
      username: username || CURRENT_USER.username,
      image: resolveUserAvatar(username),
    },
  };
}

function loadStoredComments() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialComments();

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return createInitialComments();

    const isValid = parsed.every(
      (c) =>
        c &&
        typeof c.id === "number" &&
        typeof c.content === "string" &&
        typeof c.user?.username === "string" &&
        Array.isArray(c.replies),
    );

    if (!isValid) return createInitialComments();

    return parsed.map((comment) => ({
      ...normalizeItem(comment),
      replies: comment.replies.map((reply) => normalizeItem(reply)),
    }));
  } catch {
    return createInitialComments();
  }
}

function getNextId(comments) {
  let maxId = 0;
  for (const comment of comments) {
    if (comment.id > maxId) maxId = comment.id;
    for (const reply of comment.replies) {
      if (reply.id > maxId) maxId = reply.id;
    }
  }
  return maxId + 1;
}

function applyVote(item, direction) {
  const currentVote = item.userVote ?? 0;
  const nextVote = currentVote === direction ? 0 : direction;
  const delta = nextVote - currentVote;

  if (item.score + delta < 0) {
    return item;
  }

  return {
    ...item,
    score: item.score + delta,
    userVote: nextVote,
  };
}

function stripLeadingMention(text, username) {
  const trimmed = text.trim();
  const mentionPrefix = `@${username}`;
  if (trimmed.toLowerCase().startsWith(mentionPrefix.toLowerCase())) {
    return trimmed.slice(mentionPrefix.length).trim();
  }
  return trimmed;
}

export function useComments() {
  const [comments, setComments] = useState(loadStoredComments);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignora erro de cota ou modo privado sem quebrar a interface
    }
  }, [comments]);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setNow(Date.now());
    }, CLOCK_INTERVAL_MS);

    return () => window.clearInterval(timerId);
  }, []);

  const sortedComments = [...comments].sort(
    (a, b) => b.score - a.score || a.createdAtTimestamp - b.createdAtTimestamp,
  );

  function addComment(rawContent) {
    const content = rawContent.trim();
    if (!content) return false;

    const timestamp = Date.now();
    setNow(timestamp);

    setComments((prev) => [
      ...prev,
      {
        id: getNextId(prev),
        content,
        createdAtTimestamp: timestamp,
        score: 0,
        userVote: 0,
        user: CURRENT_USER,
        replies: [],
      },
    ]);

    return true;
  }

  function addReply(parentCommentId, replyingTo, rawContent) {
    const content = stripLeadingMention(rawContent, replyingTo);
    if (!content) return false;

    const timestamp = Date.now();
    setNow(timestamp);

    setComments((prev) => {
      const nextId = getNextId(prev);
      return prev.map((comment) => {
        if (comment.id !== parentCommentId) return comment;

        return {
          ...comment,
          replies: [
            ...comment.replies,
            {
              id: nextId,
              content,
              createdAtTimestamp: timestamp,
              score: 0,
              userVote: 0,
              replyingTo,
              user: CURRENT_USER,
            },
          ],
        };
      });
    });

    return true;
  }

  function updateComment(targetId, rawContent) {
    const content = rawContent.trim();
    if (!content) return false;

    setComments((prev) =>
      prev.map((comment) => {
        if (
          comment.id === targetId &&
          comment.user.username === CURRENT_USER.username
        ) {
          return { ...comment, content };
        }

        return {
          ...comment,
          replies: comment.replies.map((reply) => {
            if (
              reply.id === targetId &&
              reply.user.username === CURRENT_USER.username
            ) {
              const cleaned = stripLeadingMention(content, reply.replyingTo);
              return cleaned ? { ...reply, content: cleaned } : reply;
            }
            return reply;
          }),
        };
      }),
    );

    return true;
  }

  function deleteComment(targetId) {
    setComments((prev) =>
      prev
        .filter(
          (comment) =>
            !(
              comment.id === targetId &&
              comment.user.username === CURRENT_USER.username
            ),
        )
        .map((comment) => ({
          ...comment,
          replies: comment.replies.filter(
            (reply) =>
              !(
                reply.id === targetId &&
                reply.user.username === CURRENT_USER.username
              ),
          ),
        })),
    );
  }

  function voteComment(targetId, direction) {
    if (direction !== 1 && direction !== -1) return;

    setComments((prev) =>
      prev.map((comment) => {
        if (comment.id === targetId) {
          return applyVote(comment, direction);
        }

        return {
          ...comment,
          replies: comment.replies.map((reply) =>
            reply.id === targetId ? applyVote(reply, direction) : reply,
          ),
        };
      }),
    );
  }

  return {
    currentUser: CURRENT_USER,
    comments: sortedComments,
    now,
    addComment,
    addReply,
    updateComment,
    deleteComment,
    voteComment,
  };
}
