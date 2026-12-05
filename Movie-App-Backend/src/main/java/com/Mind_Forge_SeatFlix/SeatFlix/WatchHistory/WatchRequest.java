package com.Mind_Forge_SeatFlix.SeatFlix.WatchHistory;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

/**
 * DTO for recording that the current user started watching a title
 */
public class WatchRequest {

    @NotBlank
    @Pattern(regexp = "movie|tv", message = "mediaType must be 'movie' or 'tv'")
    private String mediaType;

    @NotNull
    @Positive
    private Long tmdbId;

    @NotBlank
    @Size(max = 255)
    private String title;

    // TMDB image paths look like "/abc123.jpg"
    @Size(max = 255)
    @Pattern(regexp = "/[\\w.-]+", message = "Invalid image path")
    private String posterPath;

    @Size(max = 255)
    @Pattern(regexp = "/[\\w.-]+", message = "Invalid image path")
    private String backdropPath;

    @Min(0)
    @Max(1000)
    private Integer season;

    @Min(1)
    @Max(10000)
    private Integer episode;

    public String getMediaType() {
        return mediaType;
    }

    public void setMediaType(String mediaType) {
        this.mediaType = mediaType;
    }

    public Long getTmdbId() {
        return tmdbId;
    }

    public void setTmdbId(Long tmdbId) {
        this.tmdbId = tmdbId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getPosterPath() {
        return posterPath;
    }

    public void setPosterPath(String posterPath) {
        this.posterPath = posterPath;
    }

    public String getBackdropPath() {
        return backdropPath;
    }

    public void setBackdropPath(String backdropPath) {
        this.backdropPath = backdropPath;
    }

    public Integer getSeason() {
        return season;
    }

    public void setSeason(Integer season) {
        this.season = season;
    }

    public Integer getEpisode() {
        return episode;
    }

    public void setEpisode(Integer episode) {
        this.episode = episode;
    }
}
