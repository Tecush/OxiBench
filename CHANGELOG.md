# Changelog

## 1.0.0 – 2026-12-22

First public release.

- **OCV:** Nernst voltage for H₂/H₂O fuel against air or O₂; gap, leak verdict, equivalent H₂O and pO₂; import and comparison of OCV recordings (drift, change, noise) with report.
- **I–V (LSV):** current and power density, peak power, current at a benchmark voltage, ASR in a voltage window and near OCV, hysteresis, Arrhenius activation energy.
- **CA:** stability of potentiostatic holds (rate in %/h, sudden steps, noise) and change between consecutive holds.
- **EIS:** reads ZScope projects (.zscope); ohmic and polarisation resistance, electrode processes by frequency band with effective capacitance, bias effect and voltage-loss breakdown, degradation over time, activation energies, EIS/I–V cross-check, detection of collapsed fit elements, written findings.
- Reports (HTML) and tables (CSV, clipboard) for every tab.
- Own reader for BioLogic EC-Lab .mpr files.
- Works offline; Windows desktop app built with Neutralinojs.
