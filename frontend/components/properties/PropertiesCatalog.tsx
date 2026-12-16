"use client";

import { useMemo, useState, type ReactNode } from "react";
import { PropertyCard } from "@/components/home/PropertyCard";
import {
  extraZoneOptions,
  propertyTypeOptions,
  propertyZoneOptions,
  type Property,
  type PropertyOperation,
} from "@/data/properties";

const pageSize = 8;

type AppliedFilters = {
  operations: PropertyOperation[];
  types: string[];
  zones: string[];
  priceMax: number | null;
};

const initialFilters: AppliedFilters = {
  operations: [],
  types: [],
  zones: [],
  priceMax: null,
};

function formatThousands(value: number) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function countBy(items: Property[], pick: (property: Property) => string, value: string) {
  return items.filter((property) => pick(property) === value).length;
}

function toggleValue<T extends string>(list: T[], value: T) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path strokeLinecap="round" d="M16 16.5 20 20.5" />
    </svg>
  );
}

export function PropertiesCatalog({ properties, operation }: { properties: Property[]; operation?: PropertyOperation }) {
  const operations = operation ? [operation] : [];
  const [applied, setApplied] = useState<AppliedFilters>({ ...initialFilters, operations });
  const [draftOperations, setDraftOperations] = useState<PropertyOperation[]>(operations);
  const [draftTypes, setDraftTypes] = useState<string[]>([]);
  const [draftZones, setDraftZones] = useState<string[]>([]);
  const [draftPriceMax, setDraftPriceMax] = useState(500000);
  const [showMoreZones, setShowMoreZones] = useState(false);
  const [sort, setSort] = useState("recientes");
  const [page, setPage] = useState(1);

  const [searchOperation, setSearchOperation] = useState<string>(operation ?? "todas");
  const [searchType, setSearchType] = useState("Todos");
  const [searchZone, setSearchZone] = useState("Todas");
  const [searchPrice, setSearchPrice] = useState("sin-limite");

  const filtered = useMemo(() => {
    const next = properties.filter((property) => {
      const matchesOperation = applied.operations.length === 0 || applied.operations.includes(property.operation);
      const matchesType = applied.types.length === 0 || applied.types.includes(property.type);
      const matchesZone = applied.zones.length === 0 || applied.zones.includes(property.zone);
      const matchesPrice =
        applied.priceMax === null || property.currency !== "USD" || property.priceAmount <= applied.priceMax;
      return matchesOperation && matchesType && matchesZone && matchesPrice;
    });

    if (sort === "precio-asc") {
      return [...next].sort((a, b) => a.priceAmount - b.priceAmount);
    }
    if (sort === "precio-desc") {
      return [...next].sort((a, b) => b.priceAmount - a.priceAmount);
    }
    return next;
  }, [applied, properties, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const zones = showMoreZones ? [...propertyZoneOptions, ...extraZoneOptions] : [...propertyZoneOptions];

  const [expanded, setExpanded] = useState(false);
  const hasFilters = applied.operations.length + applied.types.length + applied.zones.length > 0 || applied.priceMax !== null;

  function resetFilters() {
    setApplied(initialFilters);
    setDraftOperations([]);
    setDraftTypes([]);
    setDraftZones([]);
    setDraftPriceMax(500000);
    setSearchOperation("todas");
    setSearchType("Todos");
    setSearchZone("Todas");
    setSearchPrice("sin-limite");
    setPage(1);
    setExpanded(false);
    window.history.replaceState(null, "", window.location.pathname);
  }

  function applySearch() {
    setExpanded(false);
    const next: AppliedFilters = {
      operations: searchOperation === "todas" ? [] : [searchOperation as PropertyOperation],
      types: searchType === "Todos" ? [] : [searchType],
      zones: searchZone === "Todas" ? [] : [searchZone],
      priceMax: searchPrice === "sin-limite" ? null : Number(searchPrice),
    };
    setApplied(next);
    setDraftOperations(next.operations);
    setDraftTypes(next.types);
    setDraftZones(next.zones);
    setDraftPriceMax(next.priceMax ?? 500000);
    setPage(1);
  }

  function applySidebar() {
    setApplied({
      operations: draftOperations,
      types: draftTypes,
      zones: draftZones,
      priceMax: draftPriceMax,
    });
    setPage(1);
  }

  return (
    <section className="relative z-10 -mt-8 bg-[#f5f7f8] pb-14">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-6">
        <div className="flex items-center gap-2 lg:hidden">
          <button type="button" aria-expanded={expanded} aria-controls="busqueda"
            onClick={() => setExpanded(!expanded)}
            className="flex min-h-12 flex-1 items-center justify-between rounded-xl bg-navy px-4 text-sm font-bold text-white shadow-md">
            {expanded ? "Cerrar filtros" : "Filtrar propiedades"}
            <span aria-hidden="true" className="text-xl text-lime">{expanded ? "−" : "+"}</span>
          </button>
          {hasFilters && <button type="button" onClick={resetFilters} className="min-h-12 rounded-xl bg-white px-3 text-sm font-bold text-navy shadow-md">Limpiar</button>}
        </div>
        <form id="busqueda"
          className={`${expanded ? "grid mt-3" : "hidden"} lg:mt-0 lg:grid gap-3 rounded-2xl bg-white p-4 shadow-[0_12px_32px_rgba(16,36,64,0.08)] md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1fr_auto] xl:items-end`}
          onSubmit={(event) => {
            event.preventDefault();
            applySearch();
          }}
        >
          <FilterSelect label="Operación" value={searchOperation} onChange={setSearchOperation}>
            <option value="todas">Venta y alquiler</option>
            <option value="venta">Venta</option>
            <option value="alquiler">Alquiler</option>
          </FilterSelect>
          <FilterSelect label="Tipo de propiedad" value={searchType} onChange={setSearchType}>
            <option value="Todos">Todos</option>
            {propertyTypeOptions.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </FilterSelect>
          <FilterSelect label="Ubicación" value={searchZone} onChange={setSearchZone}>
            <option value="Todas">Todas las zonas</option>
            {[...propertyZoneOptions, ...extraZoneOptions].map((zone) => (
              <option key={zone} value={zone}>
                {zone}
              </option>
            ))}
          </FilterSelect>
          <FilterSelect label="Rango de precio" value={searchPrice} onChange={setSearchPrice}>
            <option value="sin-limite">Sin límite</option>
            <option value="150000">Hasta USD 150.000</option>
            <option value="300000">Hasta USD 300.000</option>
            <option value="500000">Hasta USD 500.000</option>
          </FilterSelect>
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-lime px-4 text-sm font-bold text-navy hover:bg-[#c5d420]"
          >
            <SearchIcon />
            Buscar propiedades
          </button>
        </form>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="hidden lg:block rounded-2xl bg-white p-5 shadow-[0_8px_24px_rgba(16,36,64,0.05)]">
            <FilterGroup title="Tipo de propiedad">
              {propertyTypeOptions.map((type) => (
                <CheckRow
                  key={type}
                  label={type}
                  count={countBy(properties, (property) => property.type, type)}
                  checked={draftTypes.includes(type)}
                  onChange={() => setDraftTypes((current) => toggleValue(current, type))}
                />
              ))}
            </FilterGroup>

            <FilterGroup title="Operación">
              <CheckRow
                label="Venta"
                count={countBy(properties, (property) => property.operation, "venta")}
                checked={draftOperations.includes("venta")}
                onChange={() => setDraftOperations((current) => toggleValue(current, "venta"))}
              />
              <CheckRow
                label="Alquiler"
                count={countBy(properties, (property) => property.operation, "alquiler")}
                checked={draftOperations.includes("alquiler")}
                onChange={() => setDraftOperations((current) => toggleValue(current, "alquiler"))}
              />
            </FilterGroup>

            <FilterGroup title="Zonas">
              {zones.map((zone) => (
                <CheckRow
                  key={zone}
                  label={zone}
                  count={countBy(properties, (property) => property.zone, zone)}
                  checked={draftZones.includes(zone)}
                  onChange={() => setDraftZones((current) => toggleValue(current, zone))}
                />
              ))}
              <button
                type="button"
                onClick={() => setShowMoreZones((current) => !current)}
                className="mt-2 text-sm font-semibold text-accent"
              >
                {showMoreZones ? "Ver menos zonas" : "Ver más zonas"}
              </button>
            </FilterGroup>

            <FilterGroup title="Precio">
              <div className="grid grid-cols-2 gap-2">
                <label className="text-xs text-slate-500">
                  Mínimo
                  <input
                    readOnly
                    value="USD 0"
                    className="mt-1 h-10 w-full rounded-lg border border-[#e1e6ee] px-2 text-sm text-ink"
                  />
                </label>
                <label className="text-xs text-slate-500">
                  Máximo
                  <input
                    readOnly
                    value={`USD ${formatThousands(draftPriceMax)}`}
                    className="mt-1 h-10 w-full rounded-lg border border-[#e1e6ee] px-2 text-sm text-ink"
                  />
                </label>
              </div>
              <input
                type="range"
                min={50000}
                max={500000}
                step={5000}
                value={draftPriceMax}
                onChange={(event) => setDraftPriceMax(Number(event.target.value))}
                aria-label="Precio máximo en dólares"
                className="mt-4 w-full accent-[#1d6fb5]"
              />
            </FilterGroup>

            <button
              type="button"
              onClick={applySidebar}
              className="mt-2 h-11 w-full rounded-lg bg-navy text-sm font-bold text-white hover:bg-[#0c1c34]"
            >
              Aplicar filtros
            </button>
          </aside>

          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p aria-live="polite" className="text-lg font-bold text-ink">
                {filtered.length} {filtered.length === 1 ? "propiedad encontrada" : "propiedades encontradas"}
              </p>
              {hasFilters && <button type="button" onClick={resetFilters} className="hidden text-sm font-semibold text-navy underline lg:block">Limpiar filtros</button>}
              <label className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                Ordenar por
                <select
                  value={sort}
                  onChange={(event) => {
                    setSort(event.target.value);
                    setPage(1);
                  }}
                  className="h-10 rounded-lg border border-[#e1e6ee] bg-white px-3 text-sm font-medium text-ink"
                >
                  <option value="recientes">Más recientes</option>
                  <option value="precio-asc">Menor precio</option>
                  <option value="precio-desc">Mayor precio</option>
                </select>
              </label>
            </div>

            {visible.length === 0 ? (
              <div className="mt-5 rounded-2xl bg-white px-6 py-14 text-center">
                <p className="text-lg font-bold text-ink">No hay propiedades con esos filtros.</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 inline-flex h-11 items-center rounded-lg bg-lime px-4 text-sm font-bold text-navy"
                >
                  Ver todas
                </button>
              </div>
            ) : (
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {visible.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}

            <nav className="mt-8 flex items-center justify-center gap-2" aria-label="Paginación">
              <PageButton label="Página anterior" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>
                ‹
              </PageButton>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-current={item === currentPage ? "page" : undefined}
                  onClick={() => setPage(item)}
                  className={`grid h-9 w-9 place-items-center rounded-lg text-sm font-semibold ${
                    item === currentPage ? "bg-navy text-white" : "text-slate-500 hover:bg-white"
                  }`}
                >
                  {item}
                </button>
              ))}
              <PageButton
                label="Página siguiente"
                disabled={currentPage === pageCount}
                onClick={() => setPage(currentPage + 1)}
              >
                ›
              </PageButton>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="block text-xs font-medium text-slate-500">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 h-11 w-full rounded-lg border border-[#e1e6ee] bg-white px-3 text-sm font-medium text-ink"
      >
        {children}
      </select>
    </label>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="mb-6 border-0 p-0">
      <legend className="mb-3 text-sm font-bold text-ink">{title}</legend>
      <div className="space-y-2.5">{children}</div>
    </fieldset>
  );
}

function CheckRow({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 rounded accent-[#122848]" />
      <span className="flex-1">{label}</span>
      <span className="text-slate-400">{count}</span>
    </label>
  );
}

function PageButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-9 w-9 place-items-center rounded-lg text-lg text-slate-500 enabled:hover:bg-white disabled:opacity-40"
    >
      {children}
    </button>
  );
}
