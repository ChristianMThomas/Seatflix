package com.Mind_Forge_SeatFlix.SeatFlix.WatchHistory;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Mind_Forge_SeatFlix.SeatFlix.entity.WatchHistory;

/**
 * Repository interface for WatchHistory entity
 */
@Repository
public interface WatchHistoryRepository extends JpaRepository<WatchHistory, Long> {

    /**
     * A user's history, most recently watched first
     */
    List<WatchHistory> findByUserIdOrderByWatchedAtDesc(Long userId);

    Optional<WatchHistory> findByUserIdAndMediaTypeAndTmdbId(Long userId, String mediaType, Long tmdbId);

    void deleteByUserId(Long userId);
}
