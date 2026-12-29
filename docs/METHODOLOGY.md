# Methodology v0.1 — research proposal, not validated scores
## Four distinct clocks
Commercial life: model introduction to successor. Designed life: documented engineering target, often unknown. Supported life: separately documented software, parts and service availability. Actual life: observed functional and active service across owners. Warranty duration is not designed life.

## Evidence and uncertainty
Store source ID, exact claim locator, retrieval date, geographic/temporal scope, unit, boundary, evidence type, review status and uncertainty for every claim. Separate manufacturer claims, independent measurements and participant self-reports. Confidence is assessed per claim through provenance, directness, representativeness and corroboration; no arbitrary confidence number substitutes for review. Conflicts coexist until resolved. Missing values remain null, not zero. Retain original units and conversions. Publish confidence intervals where estimable and explain measurement, sampling and model uncertainty separately.

## Longevity analysis
Define endpoint before analysis: first failure, functional retirement or active-use exit. Use acquisition/manufacture dates consistently and distinguish ownership spells from device life. A device still operating at last confirmation is right-censored there, never assumed to fail then. Unknown acquisition dates require interval methods or exclusion with sensitivity analysis; delayed entry requires left-truncation handling. Transfers end an ownership spell, not the device's life. Loss to follow-up may be informative; report attrition and sensitivity bounds.

Estimate Kaplan–Meier S(t)=product over event times of (1-d_i/n_i), with risk sets, censor counts, confidence intervals and sample sizes. Report median only if survival crosses 0.5; otherwise report not reached. Consider restricted mean survival time at a common supported horizon. Do not fit Weibull by default; assess fit and model assumptions. Treat disposal, loss and irreparable failure as distinct competing events when appropriate; ordinary KM censoring of competing retirement causes overstates cause-specific incidence. Cluster repeat owners/devices in uncertainty estimation. Benchmark tests must include tied events and censoring.

Self-selected participants, recall errors, survivorship, socioeconomic differences and nonrandom repairs confound comparisons. Stratify category, model/cohort, geography and usage intensity. Do not extrapolate a convenience sample to all sales. Preregister any weighting; publish unweighted results too.

## Life extension ratio
LER = observed active service / documented reference service, only for comparable units and boundaries. For still-active products, observed duration is a lower bound, so LER is also a lower bound. Record reference source, version and interval. Annual model launches are not a defensible lifespan reference. A duration ratio alone is not avoided waste or avoided emissions.

## Waste and environmental accounting
For packaging, report items and measured mass per household-week, material and collection route; distinguish intention to recycle from verified recycling. Do not infer global brand waste from audit counts without market share, sampling and geography denominators. Separate absolute totals from impact per unit/service-year. Lifecycle assessment must declare functional unit, cradle-to-grave boundaries, allocation, repair inputs, energy mix, transport and end-of-life scenarios; avoid double-counting transfers and recycled material credits.

## Proposed Corporate Lifecycle Index
Research-only weights: footprint 20%, waste 20%, durability 15%, repairability 15%, circularity 15%, transparency 10%, societal utility 5%. These are normative proposals, not scientific facts. No real-company index is implemented. Before release, define each indicator and normalization within comparable categories, minimum coverage, provenance review, uncertainty propagation and rank sensitivity under alternative weights. Unknown data must not be silently scored zero or silently renormalized. Publish indicator coverage alongside any permitted score, and suppress aggregate scores with insufficient evidence. Keep societal utility as a separately debated value judgment. Companies may challenge factual inputs; sponsors cannot buy methodological changes.
