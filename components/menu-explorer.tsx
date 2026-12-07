"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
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

  const totalMatches = filteredCategories.reduce(
    (sum, category) => sum + category.items.length,
    0,
  );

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
                value={query}
                onChange={(event) => setQuery(event.target.value)}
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
                  ["customizable", "Customisable"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  className="filter-chip"
                  aria-pressed={filter === mode}
                  onClick={() => setFilter(mode)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <nav className="menu-cat-strip" aria-label="Jump to menu category">
            {filteredCategories.map((category) => (
              <a key={category.name} href={`#${slugify(category.name)}`}>
                {category.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="container menu-page-body">
        <div className="menu-notice">
          <div>
            <p>{priceNote}</p>
            <span className="tabular" style={{ display: "inline-block", marginTop: "6px", fontSize: "0.8125rem", color: "var(--ink-muted)" }}>
              Showing {totalMatches} {totalMatches === 1 ? "dish" : "dishes"}
            </span>
          </div>
          <OrderPlatformLinks size="compact" />
        </div>

        {filteredCategories.length === 0 ? (
          <div className="empty-state">
            <h3>No dishes matched “{query}”</h3>
            <p>
              Try searching for paneer, thali, noodles, pav, or reset the active filter to browse all 114 dishes.
            </p>
            <button
              type="button"
              className="button button--secondary"
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          filteredCategories.map((category, index) => (
            <section className="menu-category" id={slugify(category.name)} key={category.name}>
              <header className="menu-category__header">
                <span className="menu-category__index tabular">
                  {String(index + 1).padStart(2, "0")}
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
          ))
        )}
      </div>
    </>
  );
}
