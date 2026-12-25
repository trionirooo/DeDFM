"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Disc3,
  Heart,
  LoaderCircle,
  Pause,
  Play,
  RefreshCw,
} from "lucide-react";
import { usePlayer, type Track } from "./PlayerContext";

type TrackListProps = {
  endpoint?: string;
  channel?: string;
  limit?: number;
};

export function TrackList({
  endpoint = "/api/tracks",
  channel = "all",
  limit = 15,
}: TrackListProps) {
  const [items, setItems] = useState<Track[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [more, setMore] = useState(false);
  const [error, setError] = useState("");
  const player = usePlayer();
  const sentinel = useRef<HTMLDivElement>(null);

  const load = useCallback(
    async (nextPage: number, reset = false) => {
      if (nextPage === 1) setLoading(true);
      else setMore(true);
      setError("");

      try {
        const url = new URL(endpoint, window.location.origin);
        url.searchParams.set("page", String(nextPage));
        url.searchParams.set("limit", String(limit));
        if (channel !== "all") {
          url.searchParams.set("channel", channel);
        }

        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Не удалось загрузить музыку");
        }

        const data = await response.json();
        setItems((currentItems) =>
          reset || nextPage === 1
            ? data.items
            : [...currentItems, ...data.items],
        );
        setPage(data.page);
        setHasMore(data.hasMore);
      } catch (caughtError) {
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Ошибка загрузки",
        );
      } finally {
        setLoading(false);
        setMore(false);
      }
    },
    [endpoint, channel, limit],
  );

  useEffect(() => {
    setItems([]);
    setPage(1);
    setHasMore(true);
    void load(1, true);
  }, [load]);

  useEffect(() => {
    const element = sentinel.current;
    if (!element || !hasMore || loading || more || error) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void load(page + 1);
        }
      },
      { rootMargin: "180px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [page, hasMore, loading, more, error, load]);

  if (loading) {
    return (
      <div className="track-list">
        {Array.from({ length: 5 }, (_, index) => (
          <div className="sk-row" key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="track-list error">
        <strong>{error}</strong>
        <button className="secondary" onClick={() => void load(page || 1, true)}>
          <RefreshCw
            size={14}
            style={{ verticalAlign: "middle", marginRight: 7 }}
          />
          Повторить
        </button>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="track-list empty">
        <strong>Пока ничего нет</strong>
        Загляни чуть позже — эфир обновляется.
      </div>
    );
  }

  return (
    <>
      <div className="track-list">
        {items.map((track) => (
          <div className="track" key={track.id}>
            <span className="track-time">{track.time || "—"}</span>
            <div className="cover">
              <Disc3 size={20} />
            </div>

            <button
              className="track-info"
              style={{
                background: "none",
                border: 0,
                textAlign: "left",
                color: "inherit",
                padding: 0,
              }}
              onClick={() => player.play(track, items)}
            >
              <strong>
                {track.title}
                {player.current?.id === track.id && player.playing && (
                  <span className="equalizer">
                    <i />
                    <i />
                    <i />
                  </span>
                )}
              </strong>
              <span>{track.artist}</span>
            </button>

            <span className="duration">
              {Math.floor(track.duration / 60)}:
              {String(track.duration % 60).padStart(2, "0")}
            </span>

            <button
              className="icon-btn play-small"
              aria-label={`Слушать ${track.title}`}
              onClick={() => player.play(track, items)}
            >
              {player.current?.id === track.id && player.playing ? (
                <Pause size={15} />
              ) : (
                <Play size={15} fill="currentColor" />
              )}
            </button>

            <button
              className="icon-btn"
              aria-label={`Добавить ${track.title} в избранное`}
              onClick={async () => {
                const success = await player.favorite(track.id);
                if (!success) alert("Войдите, чтобы сохранять треки");
              }}
            >
              <Heart size={17} />
            </button>
          </div>
        ))}
      </div>

      <div ref={sentinel} className="load-more">
        {more ? (
          <LoaderCircle className="spin" size={19} />
        ) : hasMore ? (
          <button className="secondary" onClick={() => void load(page + 1)}>
            Показать ещё
          </button>
        ) : (
          <span style={{ color: "#666", fontSize: 12 }}>
            Вы прослушали весь список
          </span>
        )}
      </div>
    </>
  );
}
