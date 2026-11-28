// Angka Nusantara — views.js
// One template per page. Every figure is followed by its BPS source tag; no
// number appears on this site without one.

import {
  AGE_STRUCTURE, CENSUS_SERIES, ECONOMY_FACTS, GDP, GDP_GROWTH, HEADLINES,
  HDI_COMPONENTS, HDI_TREND, INFLATION_DEC, LABOUR, PEOPLE_FACTS,
  POVERTY_TREND, REGISTER, SOURCES, TOP_PROVINCES, WELFARE_FACTS,
} from './data.js';
import { barChart, hbarChart, lineChart, waffle } from './charts.js';

const tag = (source) => `<span class="src">${source}</span>`;

function statCards(facts) {
  return `<div class="cards">${facts
    .map(
      (f) => `<article class="card">
        <p class="card-label">${f.label}</p>
        <p class="card-value">${f.value}</p>
        ${f.note ? `<p class="card-note">${f.note}</p>` : ''}
        ${tag(f.source)}
      </article>`,
    )
    .join('')}</div>`;
}

function figureBlock(title, chart, source, caption) {
  return `<section class="figure">
    <h3>${title}</h3>
    ${chart}
    ${caption ? `<p class="caption">${caption}</p>` : ''}
    ${tag(source)}
  </section>`;
}

export function overviewPage() {
  const headlines = HEADLINES.map(
    (h) => `<a class="headline" href="${h.route}">
      <span class="card-label">${h.label}</span>
      <span class="headline-value">${h.value}</span>
      <span class="card-note">${h.note}</span>
      ${tag(h.source)}
    </a>`,
  ).join('');
  return `
  <section class="hero">
    <h2>Indonesia, counted properly.</h2>
    <p class="lede">Angka Nusantara ("Numbers of the Archipelago") is a guided tour of
    Indonesia's official statistics — population, the economy, jobs, welfare and human
    development — drawn entirely from BPS, Statistics Indonesia. Every figure names its
    source and its year, so nothing here asks to be taken on trust.</p>
  </section>
  <div class="headlines">${headlines}</div>
  <section class="figure feature">
    <h3>Indonesia as 100 people</h3>
    <p class="caption">If Indonesia were a village of exactly 100 people, this is how its
    ages would look. Each dot is 1% of the population at the 2020 census: 23 children,
    71 people of working age, and 6 older residents — a young country with a large
    workforce and a slowly growing share of retirees.</p>
    ${waffle({ segments: AGE_STRUCTURE })}
    ${tag(SOURCES.census2020)}
  </section>
  ${figureBlock(
    'A population that nearly tripled in six decades',
    lineChart({
      data: CENSUS_SERIES.map((d) => ({ label: String(d.year), value: d.millions })),
      format: (v) => v.toFixed(1),
      unit: 'M',
    }),
    SOURCES.census2020,
    'Population at each census, 1961–2020, in millions. The mid-2025 estimate stands at 284.4 million.',
  )}
  <section class="next-links">
    <h3>Explore the numbers</h3>
    <p><a href="#/people">People →</a> who Indonesians are and where they live ·
    <a href="#/economy">Economy →</a> growth, prices and trade ·
    <a href="#/jobs">Jobs &amp; Welfare →</a> work, wages and poverty ·
    <a href="#/development">Human Development →</a> health, schooling and living standards ·
    <a href="#/sources">Sources &amp; Methods →</a> every figure, traced.</p>
  </section>`;
}

export function peoplePage() {
  return `
  <section class="page-head">
    <h2>People</h2>
    <p class="lede">Indonesia is the world's fourth most populous country. The 2020 census
    counted 270.20 million people; the official mid-2025 estimate is 284,438,800.</p>
    ${tag(SOURCES.census2020)} ${tag(SOURCES.projection2025)}
  </section>
  ${figureBlock(
    'Population at each census, 1961–2020 (millions)',
    lineChart({
      data: CENSUS_SERIES.map((d) => ({ label: String(d.year), value: d.millions })),
      format: (v) => v.toFixed(1),
      unit: 'M',
    }),
    SOURCES.census2020,
    'From 97.08 million in 1961 to 270.20 million in 2020 — growth has slowed to about 1% a year.',
  )}
  <section class="figure feature">
    <h3>Indonesia as 100 people — age structure</h3>
    <p class="caption">The same village of 100, coloured by age group. A 70.72% working-age
    share is the demographic dividend economists talk about: many earners for every dependant.</p>
    ${waffle({ segments: AGE_STRUCTURE })}
    ${tag(SOURCES.census2020)}
  </section>
  ${figureBlock(
    'Where people live: the five most populous provinces (millions, 2020)',
    hbarChart({
      data: TOP_PROVINCES.map((d) => ({ label: d.name, value: d.millions })),
      format: (v) => v.toFixed(2),
      unit: 'M',
    }),
    SOURCES.census2020,
    'Three of the five are on Java, which holds 56.1% of the national population on about 7% of its land.',
  )}
  ${statCards(PEOPLE_FACTS)}`;
}

export function economyPage() {
  return `
  <section class="page-head">
    <h2>Economy</h2>
    <p class="lede">Indonesia's economy produced ${GDP.level2025} of output in 2025 and grew
    5.11% — a return to form after the pandemic dip of 2020.</p>
    ${tag(SOURCES.nationalAccounts)}
  </section>
  <div class="cards">
    <article class="card"><p class="card-label">GDP, 2024</p><p class="card-value sm">${GDP.level2024}</p><p class="card-note">per capita ${GDP.perCapita2024}</p>${tag(GDP.source)}</article>
    <article class="card"><p class="card-label">GDP, 2025</p><p class="card-value sm">${GDP.level2025}</p><p class="card-note">per capita ${GDP.perCapita2025}</p>${tag(GDP.source)}</article>
  </div>
  ${figureBlock(
    'Real GDP growth, 2019–2025 (%)',
    barChart({
      data: GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.pct })),
      format: (v) => v.toFixed(2),
      unit: '%',
    }),
    SOURCES.nationalAccounts,
    '2020 is the only contraction in the series: −2.07% in the first pandemic year, then a steady return to the 5% path.',
  )}
  ${figureBlock(
    'Inflation each December, year on year (%)',
    barChart({
      data: INFLATION_DEC.map((d) => ({ label: String(d.year), value: d.pct })),
      format: (v) => v.toFixed(2),
      unit: '%',
      color: 'var(--amber)',
    }),
    SOURCES.prices,
    'The 2022 spike to 5.51% followed the subsidised fuel price adjustment; by December 2024 inflation was 1.57%.',
  )}
  ${statCards(ECONOMY_FACTS)}`;
}

export function jobsPage() {
  return `
  <section class="page-head">
    <h2>Jobs &amp; Welfare</h2>
    <p class="lede">In November 2025, 147.91 million Indonesians were working out of a labour
    force of 155.27 million, and the poverty rate had fallen to 8.25% — its lowest level in
    the series on this page.</p>
    ${tag(SOURCES.sakernas)} ${tag(SOURCES.susenas)}
  </section>
  <div class="cards">
    <article class="card"><p class="card-label">Open unemployment (TPT)</p><p class="card-value">${LABOUR.tptNov2025}</p><p class="card-note">November 2025 · ${LABOUR.tptFeb2025} in February 2025</p>${tag(LABOUR.source)}</article>
    <article class="card"><p class="card-label">People in work</p><p class="card-value">${LABOUR.employedNov2025}</p><p class="card-note">labour force ${LABOUR.labourForceNov2025} · participation ${LABOUR.participationNov2025}</p>${tag(LABOUR.source)}</article>
    <article class="card"><p class="card-label">Average wage</p><p class="card-value sm">${LABOUR.wageFeb2025}</p><p class="card-note">average monthly wage of employees, February 2025</p>${tag(LABOUR.source)}</article>
  </div>
  ${figureBlock(
    'Poverty rate, 2021–2025 (% of population)',
    lineChart({
      data: POVERTY_TREND.map((d) => ({ label: d.period, value: d.pct })),
      format: (v) => v.toFixed(2),
      unit: '%',
    }),
    SOURCES.susenas,
    'From 10.14% in March 2021 to 8.25% in September 2025 — roughly 23.36 million people remain below the line.',
  )}
  ${statCards(WELFARE_FACTS)}`;
}

export function developmentPage() {
  return `
  <section class="page-head">
    <h2>Human Development</h2>
    <p class="lede">Indonesia's Human Development Index (IPM) reached 75.90 in 2025, firmly in
    the "high" category, and has risen every year in the series shown here.</p>
    ${tag(SOURCES.ipm)}
  </section>
  ${figureBlock(
    'Human Development Index, 2020–2025',
    barChart({
      data: HDI_TREND.map((d) => ({ label: String(d.year), value: d.value })),
      format: (v) => v.toFixed(2),
      color: 'var(--violet)',
      height: 230,
    }),
    SOURCES.ipm,
    'IPM combines a long and healthy life, knowledge, and a decent standard of living. Indonesia crossed 75 in 2024.',
  )}
  ${statCards(HDI_COMPONENTS)}
  <section class="figure">
    <h3>Reading the index</h3>
    <p class="caption">A child born in Indonesia in 2025 can expect to live 74.47 years and to
    spend 13.30 years in education; adults today average 9.07 years of schooling. Adjusted real
    expenditure stands at Rp12.802 million per person per year. Each component is published by
    BPS alongside the headline index — the index is a summary, never a substitute.</p>
    ${tag(SOURCES.ipm)}
  </section>`;
}

export function sourcesPage() {
  const rows = REGISTER.map(
    (r) => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`,
  ).join('');
  return `
  <section class="page-head">
    <h2>Sources &amp; Methods</h2>
    <p class="lede">Every figure on Angka Nusantara comes from BPS — Statistics Indonesia
    (Badan Pusat Statistik), the national statistics office established under Indonesia's
    Statistics Law. Nothing here is estimated, modelled or invented by this site.</p>
  </section>
  <section class="figure">
    <h3>How the numbers are made</h3>
    <p class="caption"><strong>Population Census (Sensus Penduduk)</strong> — a full count held
    every ten years; the 2020 census combined register data with field enumeration.
    <strong>Sakernas</strong>, the National Labour Force Survey, measures employment each
    February and August/November. <strong>Susenas</strong>, the National Socio-Economic
    Survey, measures poverty, inequality and welfare each March and September.
    <strong>National accounts</strong> compile GDP from production, expenditure and income
    approaches. The <strong>Human Development Index (IPM)</strong> is BPS's own adaptation of
    the UNDP method to Indonesian data.</p>
    <p class="caption">Conventions: "Rp" is the Indonesian rupiah; "M" and "B" are million and
    billion; percentages are as published by BPS, including their rounding. The
    "100 people" waffle rounds the census age shares (23.3 / 70.72 / 5.95) to whole dots
    (23 / 71 / 6) so the village always holds exactly 100.</p>
  </section>
  <section class="figure">
    <h3>The figure register — every number on this site, traced</h3>
    <div class="table-wrap"><table>
      <thead><tr><th>Figure</th><th>Value</th><th>Source</th><th>Period</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>`;
}
