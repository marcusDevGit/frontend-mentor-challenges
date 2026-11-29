import { useState, useRef, useEffect } from "react";
import { saveLinks, loadLinks, isSafeHttpUrl } from "../utils/storage";

const SHORTEN_API_URL = "https://spoo.me/";

export function useUrlShortner() {
    const [links, setLinks] = useState(() => loadLinks());
    const [inputValue, setInputValue] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const copyTimeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (copyTimeoutRef.current) {
                clearTimeout(copyTimeoutRef.current);
            }
        };
    }, []);

    function handleInputChange(value) {
        setInputValue(value);
        if (error) setError("");
    }

    async function handleSubmit() {
        const trimmedUrl = inputValue.trim();

        if (!trimmedUrl) {
            setError("Please add a link");
            return;
        }

        if (!isSafeHttpUrl(trimmedUrl)) {
            setError("Please enter a valid http(s) URL");
            return;
        }

        setIsLoading(true);
        setError("");

        try {
            const body = new URLSearchParams({ url: trimmedUrl });

            const response = await fetch(SHORTEN_API_URL, {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: body.toString(),
            });

            if (response.status === 429) {
                setError("Too many requests. Please wait a moment and try again.");
                return;
            }

            const data = await response.json();

            if (!response.ok || data.error) {
                setError(
                    data.message || data.error || "Something went wrong. Try again.",
                );
                return;
            }

            const shortenedUrl = data.short_url || data.result_url;

            if (!isSafeHttpUrl(shortenedUrl)) {
                setError("Received an invalid URL from the shortening service.");
                return;
            }

            const newLink = {
                original: trimmedUrl,
                shortened: shortenedUrl,
                copied: false,
            };

            const updated = [newLink, ...links];
            setLinks(updated);
            saveLinks(updated);
            setInputValue("");
        } catch {
            setError(
                "Could not connect. Check your internet connection and try again.",
            );
        } finally {
            setIsLoading(false);
        }
    }
    async function handleCopy(index) {
        const link = links[index];
        if (!link) return;

        try {
            if (!navigator.clipboard?.writeText) {
                throw new Error("Clipboard API unavailable");
            }
            await navigator.clipboard.writeText(link.shortened);
        } catch {
            setError("Could not copy link to clipboard.");
            return;
        }

        if (copyTimeoutRef.current) {
            clearTimeout(copyTimeoutRef.current);
        }

        const updated = links.map((l, i) =>
            i === index ? { ...l, copied: true } : { ...l, copied: false },
        );
        setLinks(updated);

        copyTimeoutRef.current = setTimeout(() => {
            setLinks((prev) =>
                prev.map((l, i) => (i === index ? { ...l, copied: false } : l)),
            );
        }, 2000);
    }

    return {
        links,
        inputValue,
        error,
        isLoading,
        handleInputChange,
        handleSubmit,
        handleCopy,
    };
}
