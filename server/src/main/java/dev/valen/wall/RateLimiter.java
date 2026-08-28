package dev.valen.wall;

import org.springframework.stereotype.Component;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.LinkedHashMap;
import java.util.Map;

// Small in-memory rate limit: a handful of notes per hour per person. Resets on
// restart, which is fine at this scale. Capped so a stream of unique visitors
// can't grow it forever - the least recently seen keys drop out.
@Component
class RateLimiter {

    private static final long WINDOW_MS = 60 * 60 * 1000;
    private static final int MAX_PER_WINDOW = 8;
    private static final int MAX_KEYS = 50_000;

    private final Map<String, Deque<Long>> hits = new LinkedHashMap<>(16, 0.75f, true) {
        @Override
        protected boolean removeEldestEntry(Map.Entry<String, Deque<Long>> eldest) {
            return size() > MAX_KEYS;
        }
    };

    synchronized boolean limited(String key) {
        long now = System.currentTimeMillis();
        Deque<Long> recent = hits.computeIfAbsent(key, k -> new ArrayDeque<>());
        while (!recent.isEmpty() && now - recent.peekFirst() >= WINDOW_MS) {
            recent.pollFirst();
        }
        if (recent.size() >= MAX_PER_WINDOW) {
            return true;
        }
        recent.addLast(now);
        return false;
    }
}
