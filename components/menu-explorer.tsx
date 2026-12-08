"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";
import { MenuItemCard } from "@/components/menu-item-card";
import { OrderPlatformLinks } from "@/components/order-platform-links";
import type { MenuCategory } from "@/data/restaurant";

type MenuExplorerProps = {
  categories: readonly MenuCategory[];
  priceNote: string;
};

type FilterMode = "all" | "bestseller" | "customizable";

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function MenuExplorer({ categories, priceNote }: MenuExplorerProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterMode>("all");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  const totalDishes = useMemo(
    () => categories.reduce((sum, category) => sum + category.items.length, 0),
    [categories],
  );

  const isFiltering = query.trim() !== "" || filter !== "all";
  const isDirectoryMode = !isFiltering && !showAll && selectedCategory === null;

  const filteredCategories = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return categories
      .map((category) => {
        const items = category.items.filter((item) => {
          const matchesQuery =
            normalized === "" ||
            item.name.toLowerCase().includes(normalized) ||
            category.name.toLowerCase().includes(normalized);
          const matchesFilter =
            filter === "all" ||
            (filter === "bestseller" && Boolean(item.bestseller)) ||
            (filter === "customizable" && Boolean(item.customizable));
          return matchesQuery && matchesFilter;
        });

        return { ...category, items };
      })
      .filter((category) => category.items.length > 0);
  }, [categories, filter, query]);

  const displayedCategories = useMemo(() => {
    if (isFiltering || showAll) {
      return filteredCategories;
    }
    if (selectedCategory) {
      return categories.filter((category) => category.name === selectedCategory);
    }
    return [];
  }, [categories, filteredCategories, isFiltering, selectedCategory, showAll]);

  const totalMatches = isDirectoryMode
    ? totalDishes
    : displayedCategories.reduce((sum, category) => sum + category.items.length, 0);

  const selectedIndex = selectedCategory
    ? categories.findIndex((category) => category.name === selectedCategory)
    : -1;
  const nextCategory =
    selectedIndex >= 0 ? categories[(selectedIndex + 1) % categories.length] : null;

  function openCategory(categoryName: string) {
    setQuery("");
    setFilter("all");
    setShowAll(false);
    setSelectedCategory(categoryName);
    bodyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetToDirectory() {
    setQuery("");
    setFilter("all");
    setShowAll(false);
    setSelectedCategory(null);
  }

  return (
    <>
      <div className="menu-toolbar">
        <div className="container menu-toolbar__stack">
          <div className="menu-toolbar__controls">
            <search className="menu-search">
              <Search className="menu-search__icon" size={16} strokeWidth={1.6} aria-hidden="true" />
              <label className="sr-only" htmlFor="menu-search-input">
                Search menu dishes
              </label>
              <input
                id="menu-search-input"
                type="search"
                enterKeyHint="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  if (event.target.value.trim() !== "") {
                    setSelectedCategory(null);
                  }
                }}
                placeholder="Search paneer, bhaji pav, noodles, shakes"
              />
              {query ? (
                <button
                  type="button"
                  className="menu-search__clear"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                >
                  <X size={15} strokeWidth={1.6} aria-hidden="true" />
                </button>
              ) : null}
            </search>

            <div className="menu-filter-pills" role="group" aria-label="Filter dishes">
              {(
                [
                  ["all", "All dishes"],
                  ["bestseller", "Bestsellers"],
                  ["customizable", "Customisable · Jain/spice options"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  className="filter-chip"
                  aria-pressed={filter === mode}
                  onClick={() => {
                    setFilter(mode);
                    if (mode !== "all") {
                      setSelectedCategory(null);
                    }
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="menu-cat-strip-wrap">
            <div className="menu-cat-strip" role="group" aria-label="Browse by category">
              <button
                type="button"
                className="menu-cat-pill"
                aria-pressed={isDirectoryMode}
                onClick={resetToDirectory}
              >
                Categories ({categories.length})
              </button>
              <button
                type="button"
                className="menu-cat-pill"
                aria-pressed={!isFiltering && showAll}
                onClick={() => {
                  setQuery("");
                  setFilter("all");
                  setSelectedCategory(null);
                  setShowAll(true);
                }}
              >
                All dishes ({totalDishes})
              </button>
              {(isFiltering ? filteredCategories : categories).map((category) => (
                <button
                  key={category.name}
                  type="button"
                  className="menu-cat-pill"
                  aria-pressed={!isFiltering && !showAll && selectedCategory === category.name}
                  onClick={() => openCategory(category.name)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container menu-page-body" ref={bodyRef}>
        <div className="menu-notice">
          <div>
            <p>{priceNote}</p>
            <span
              className="tabular"
              style={{
                display: "inline-block",
                marginTop: "6px",
                fontSize: "0.8125rem",
                color: "var(--ink-muted)",
              }}
            >
              {isDirectoryMode
                ? `${categories.length} categories · ${totalDishes} vegetarian dishes`
                : `Showing ${totalMatches} ${totalMatches === 1 ? "dish" : "dishes"}`}
            </span>
          </div>
          <div className="menu-notice__actions">
            {!isDirectoryMode && !isFiltering ? (
              <button
                type="button"
                className="button button--secondary"
                onClick={resetToDirectory}
              >
                <ArrowLeft aria-hidden="true" size={15} strokeWidth={1.6} />
                All categories
              </button>
            ) : null}
            <OrderPlatformLinks size="compact" />
          </div>
        </div>

        {isDirectoryMode ? (
          <section aria-label="Menu categories">
            <div className="menu-directory__header">
              <div>
                <p className="eyebrow">Browse by section</p>
                <h2>Pick a category or view the full list</h2>
              </div>
              <button
                type="button"
                className="button button--secondary"
                onClick={() => setShowAll(true)}
              >
                View all {totalDishes} dishes
                <ArrowRight className="button__arrow" aria-hidden="true" size={15} strokeWidth={1.6} />
              </button>
            </div>

            <div className="menu-directory__grid">
              {categories.map((category, index) => {
                const prices = category.items.map((item) => item.price);
                const minPrice = Math.min(...prices);
                const maxPrice = Math.max(...prices);
                const priceLabel =
                  minPrice === maxPrice ? `₹${minPrice}` : `₹${minPrice}–₹${maxPrice}`;

                return (
                  <button
                    key={category.name}
                    type="button"
                    className="menu-directory__card enter-up"
                    onClick={() => openCategory(category.name)}
                  >
                    <div className="menu-directory__card-top">
                      <span className="menu-category__index tabular">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="menu-directory__count tabular">
                        {category.items.length}{" "}
                        {category.items.length === 1 ? "dish" : "dishes"}
                      </span>
                    </div>
                    <h3 className="menu-directory__title">{category.name}</h3>
                    <p className="menu-directory__desc">{category.description}</p>
                    <div className="menu-directory__card-foot">
                      <span className="tabular">{priceLabel}</span>
                      <span className="menu-directory__cta">
                        Open <ArrowRight aria-hidden="true" size={14} strokeWidth={1.6} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ) : displayedCategories.length === 0 ? (
          <div className="empty-state">
            <h3>No dishes matched “{query}”</h3>
            <p>
              Try searching for paneer, thali, noodles, pav, or reset the active filter to browse all {totalDishes} dishes.
            </p>
            <button type="button" className="button button--secondary" onClick={resetToDirectory}>
              Reset filters
            </button>
          </div>
        ) : (
          <>
            {displayedCategories.map((category) => {
              const categoryIndex = categories.findIndex((c) => c.name === category.name);
              return (
                <section
                  className="menu-category"
                  id={slugify(category.name)}
                  key={category.name}
                >
                  <header className="menu-category__header">
                    <span className="menu-category__index tabular">
                      {String(categoryIndex + 1).padStart(2, "0")}
                    </span>
                    <h2>{category.name}</h2>
                    <p>{category.description}</p>
                  </header>
                  <div className="menu-category__items">
                    {category.items.map((item) => (
                      <MenuItemCard
                        key={item.name}
                        item={item}
                        description={category.description}
                        compact
                      />
                    ))}
                  </div>
                </section>
              );
            })}

            {!isFiltering && !showAll && nextCategory ? (
              <div className="menu-category__pager">
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={resetToDirectory}
                >
                  <ArrowLeft aria-hidden="true" size={15} strokeWidth={1.6} />
                  All categories
                </button>
                <button
                  type="button"
                  className="button button--primary"
                  onClick={() => openCategory(nextCategory.name)}
                >
                  Next: {nextCategory.name}
                  <ArrowRight className="button__arrow" aria-hidden="true" size={15} strokeWidth={1.6} />
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </>
  );
}
