package com.Mind_Forge_SeatFlix.SeatFlix.WatchHistory;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Mind_Forge_SeatFlix.SeatFlix.config.CustomUserDetails;

import jakarta.validation.Valid;

/**
 * The authenticated user's watch history. Always scoped to the token's user,
 * so one user can never read or change another's history.
 */
@RequestMapping(path = "api/v1/history")
@RestController
public class WatchHistoryController {

    private final WatchHistoryService watchHistoryService;

    public WatchHistoryController(WatchHistoryService watchHistoryService) {
        this.watchHistoryService = watchHistoryService;
    }

    @GetMapping
    public ResponseEntity<?> getHistory(@AuthenticationPrincipal CustomUserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        return ResponseEntity.ok(watchHistoryService.getHistory(userDetails.getId()));
    }

    @PostMapping
    public ResponseEntity<?> recordWatch(
            @Valid @RequestBody WatchRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        return ResponseEntity.ok(watchHistoryService.recordWatch(userDetails.getId(), request));
    }

    @DeleteMapping("/{mediaType}/{tmdbId}")
    public ResponseEntity<?> removeEntry(
            @PathVariable("mediaType") String mediaType,
            @PathVariable("tmdbId") Long tmdbId,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        watchHistoryService.removeEntry(userDetails.getId(), mediaType, tmdbId);
        return ResponseEntity.noContent().build();
    }
}
