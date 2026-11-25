"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { categories, crafts, type Craft } from "../data/crafts";
import "./craft-gallery.css";

export function CraftGallery({ limit }: { limit?: number }) {
  const [activeCategory, setActiveCategory] = useState("All crafts");
  const [search, setSearch] = useState("");

  const visibleCrafts = useMemo(() => {
    const query = search.trim().toLowerCase();
 
    const filtered = crafts.filter((craft) => {
      const matchesCategory =
        activeCategory === "All crafts" || craft.category === activeCategory;
      const matchesSearch =
        !query ||
        `${craft.title} ${craft.category} ${craft.description}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
    return limit ? filtered.slice(0, limit) : filtered;
  }, [activeCategory, limit, search]);

  const showFilters = limit === undefined;

  return (
    <>
      {showFilters ? (
        <div className="gallery-layout">
          <aside className="gallery-tools" aria-label="Craft search and filters">
            <div className="gallery-tools-heading">
              <span><SlidersHorizontal size={14} aria-hidden="true" /> Filter shelf</span>
              {(search || activeCategory !== "All crafts") ? (
                <button
                  className="reset-filters"
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All crafts");
                  }}
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  Reset
                </button>
              ) : null}
            </div>

            <div className="search-box">
              <Search size={16} className="search-icon" aria-hidden="true" />
              <span className="sr-only">Search crafts</span>
              <input
                type="search"
                aria-label="Search crafts"
                placeholder="Search the craft shelf..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              {search ? (
                <button
                  className="clear-search"
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch("")}
                >
                  <X size={13} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className="category-list" aria-label="Filter by craft category">
              {categories.map((category) => {
                const count = category === "All crafts"
                  ? crafts.length
                  : crafts.filter((craft) => craft.category === category).length;

                return (
                  <button
                    className={`category-chip${activeCategory === category ? " is-active" : ""}`}
                    key={category}
                    type="button"
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    <span>{category}</span>
                    <span className="category-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="gallery-results">
            <div className="gallery-result" aria-live="polite">
              <span>
                {visibleCrafts.length} {visibleCrafts.length === 1 ? "creation" : "creations"}
              </span>
              <span>Made by hand, shared with heart</span>
            </div>
            {visibleCrafts.length > 0 ? (
              <div className="craft-grid">
                {visibleCrafts.map((craft, index) => (
                  <CraftCard craft={craft} index={index} key={craft.slug} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span aria-hidden="true">🧶</span>
                <h3>No crafts found just yet</h3>
                <p>Try another search or choose a different category.</p>
                <button
                  className="text-button"
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All crafts");
                  }}
                >
                  Show all crafts <span aria-hidden="true">↗</span>
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="gallery-result" aria-live="polite">
            <span>
              {visibleCrafts.length} {visibleCrafts.length === 1 ? "creation" : "creations"}
            </span>
            <span>A few recent favorites</span>
          </div>
          {visibleCrafts.length > 0 ? (
            <div className="craft-grid">
              {visibleCrafts.map((craft, index) => (
                <CraftCard craft={craft} index={index} key={craft.slug} />
              ))}
            </div>
          ) : null}
        </>
      )}
    </>
  );
}

export function CraftCard({ craft, index }: { craft: Craft; index: number }) {
  return (
    <Link
      className="craft-card"
      href={`/crafts/${craft.slug}`}
      data-reveal
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      <div className={`craft-art art-${craft.color}`}>
        <span className="art-index">{String(index + 1).padStart(2, "0")}</span>
        <Image
          src={craft.image}
          alt={craft.title}
          fill
          sizes="(max-width: 560px) 45vw, (max-width: 800px) 44vw, 33vw"
        />
        <span className="art-sticker">{craft.tag}</span>
      </div>
      <div className="craft-info">
        <span className="craft-category">{craft.category}</span>
        <h3>{craft.title}</h3>
        <p>{craft.description}</p>
        <ArrowUpRight className="card-arrow" size={16} aria-hidden="true" />
      </div>
    </Link>
  );
}
