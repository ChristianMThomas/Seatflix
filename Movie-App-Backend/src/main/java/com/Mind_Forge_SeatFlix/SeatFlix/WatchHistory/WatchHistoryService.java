package com.Mind_Forge_SeatFlix.SeatFlix.WatchHistory;

import java.time.Instant;
import java.util.List;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import com.Mind_Forge_SeatFlix.SeatFlix.entity.WatchHistory;

import jakarta.transaction.Transactional;

/**
 * Service layer for watch history operations
 */
@Service
public class WatchHistoryService {

    private final WatchHistoryRepository watchHistoryRepository;

    public WatchHistoryService(WatchHistoryRepository watchHistoryRepository) {
        this.watchHistoryRepository = watchHistoryRepository;
    }

    /**
     * Get a user's history, most recently watched first
     */
    public List<WatchHistory> getHistory(Long userId) {
        return watchHistoryRepository.findByUserIdOrderByWatchedAtDesc(userId);
    }

    /**
     * Record a watch: insert the title, or bump it to the top with the latest episode
     */
    public WatchHistory recordWatch(Long userId, WatchRequest request) {
        try {
            return upsert(userId, request);
        } catch (DataIntegrityViolationException e) {
            // Two requests for the same title raced to insert; the row exists now, so update it
            return upsert(userId, request);
        }
    }

    private WatchHistory upsert(Long userId, WatchRequest request) {
        WatchHistory entry = watchHistoryRepository
                .findByUserIdAndMediaTypeAndTmdbId(userId, request.getMediaType(), request.getTmdbId())
                .orElseGet(() -> new WatchHistory(userId, request.getMediaType(), request.getTmdbId()));

        boolean isTv = "tv".equals(request.getMediaType());
        entry.setTitle(request.getTitle());
        entry.setPosterPath(request.getPosterPath());
        entry.setBackdropPath(request.getBackdropPath());
        entry.setSeason(isTv ? request.getSeason() : null);
        entry.setEpisode(isTv ? request.getEpisode() : null);
        entry.setWatchedAt(Instant.now());
        return watchHistoryRepository.saveAndFlush(entry);
    }

    /**
     * Remove one title from a user's history
     */
    @Transactional
    public void removeEntry(Long userId, String mediaType, Long tmdbId) {
        watchHistoryRepository.findByUserIdAndMediaTypeAndTmdbId(userId, mediaType, tmdbId)
                .ifPresent(watchHistoryRepository::delete);
    }

    /**
     * Remove a user's whole history (used when the account is deleted)
     */
    @Transactional
    public void clearHistory(Long userId) {
        watchHistoryRepository.deleteByUserId(userId);
    }
}
