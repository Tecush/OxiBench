<p align="center">
  <img src="icon/OxiBench-256.png" width="128" alt="OxiBench logo">
</p>

<h1 align="center">OxiBench</h1>

<p align="center"><b>Solid oxide cell test analysis: OCV · I–V · chronoamperometry · EIS</b></p>

<p align="center">
  <!-- After the first Zenodo release, replace XXXXXXX with the concept record number (see RELEASING.md) -->
  <a href="https://doi.org/10.5281/zenodo.10.5281/zenodo.25525161"><img src="https://zenodo.org/badge/DOI/10.5281/zenodo.10.5281/zenodo.25525161.svg" alt="DOI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License"></a>
  <a href="https://github.com/Tecush/OxiBench/releases/latest"><img src="https://img.shields.io/github/v/release/Tecush/OxiBench" alt="Latest release"></a>
</p>

OxiBench turns the raw files from a solid oxide cell (SOC/SOFC/SOEC) test station into numbers, plots and reports. It reads BioLogic EC-Lab files directly and the impedance fits made in [ZScope](https://doi.org/10.5281/zenodo.20357547). Everything runs on your own computer, online or offline: no data is uploaded.

![OxiBench, OCV tab](docs/screenshot-ocv.png)

## Download

| What | For whom |
|---|---|
| **[OxiBench.exe](https://github.com/Tecush/OxiBench/releases/latest)** (Windows 10/11, in the release zip) | Desktop app. No installation: unzip and double-click. |
| **[OxiBench.html](https://github.com/Tecush/OxiBench/releases/latest)** (in the release zip) | The same program as one web page. Open it in Chrome, Edge or Firefox on Windows, macOS or Linux. Works offline. |
| **[Online version](https://tecush.github.io/OxiBench/)** | Nothing to download. Runs in the browser; files are still read only on your computer. |

On first start, Windows SmartScreen may say *"Windows protected your PC"*, because the program is not code-signed. Click **More info → Run anyway**.

## What it does

### OCV
- Theoretical Nernst voltage for an H₂/H₂O fuel against air or O₂, at any temperature.
- Compares a measured OCV with theory: the gap, a leak verdict, and the H₂O content and fuel-side pO₂ the cell is actually behaving as if it has.
- Imports and compares several OCV recordings: final value, drift, total change and noise; with an overlay plot and report.

### I–V (LSV)
- Current density and power density curves from linear sweeps, for any cell area.
- Peak power, current at a benchmark voltage, area-specific resistance (ASR) in a chosen voltage window and near OCV, and sweep hysteresis.
- Arrhenius plot and activation energy across temperatures.

### CA (potentiostatic holds)
- Stability of each hold: start and end current, change, rate in %/h, largest sudden step and noise.
- Change between consecutive holds of the same experiment, to separate degradation during a hold from changes between holds.

### EIS (from ZScope fits)
- Reads ZScope project files (`.zscope`) with the fitted circuits, parameter errors and the original EC-Lab files.
- R<sub>ohm</sub>, R<sub>pol</sub>, R<sub>total</sub> and ohmic share; each electrode process with peak frequency, effective capacitance and CPE exponent, grouped into high-, mid- and low-frequency bands (boundaries adjustable).
- Bias effect: each spectrum under load is paired with its OCV spectrum, with the voltage loss split into ohmic and electrode parts.
- Change over time (degradation rates), activation energy of each part, and a cross-check of EIS against the I–V slope.
- Detects collapsed or poorly determined fit elements, so their per-process values are not mistaken for results.
- Short written findings from the numbers.

Every tab exports a report (HTML, printable to PDF) and a CSV table, or copies the table for Excel/Origin.

## Input files

| Tab | Files |
|---|---|
| OCV, I–V, CA | BioLogic EC-Lab `.mpr` (binary), `.mpt` / `.txt` / `.csv` text exports |
| EIS | ZScope project files `.zscope` |

The `.mpr` reader was written for OxiBench from the structure of the file format. If a file cannot be read (for example, an EC-Lab technique with columns it does not know), export it from EC-Lab as text (`.mpt`) and load that instead.

## Notes on the methods

- Nernst voltage: E = E°(T) + (RT/2F)·ln(p<sub>H₂</sub>·p<sub>O₂</sub><sup>½</sup>/p<sub>H₂O</sub>), with ΔG° ≈ −246.0 + 0.0535·T kJ/mol for H₂ + ½O₂ → H₂O(g), a linear fit to tabulated data (about ±3 mV between 530 and 1030 °C). Total pressure 1 atm, ideal gases, purely ionic electrolyte.
- EIS effective capacitance of an R‖CPE element: C = (R·Q)<sup>1/n</sup>/R; peak frequency f = 1/(2π(R·Q)<sup>1/n</sup>).
- Activation energies use the earliest measurement at each temperature, so that later degradation does not bias them.
- The written findings are produced from the numbers by simple rules. They are hints for interpretation, not conclusions; check them against your knowledge of the cell.

## Relation to ZScope

OxiBench is an independent program. It only reads the project files that ZScope saves; impedance fitting itself is done in ZScope.

## Building from source

The whole program is one file, [`docs/index.html`](docs/index.html). Open it in a browser to run it. The online version is served from the `docs` folder with GitHub Pages.

To build the Windows app (and the release zip) you need [Node.js](https://nodejs.org) 18 or newer:

```bash
npm install
npm run build        # → dist/OxiBench-<version>-windows.zip
```

The desktop app uses the [Neutralinojs](https://neutralino.js.org) runtime, which shows the page in the WebView2 engine built into Windows 10/11. The build also runs automatically for every GitHub release (see `.github/workflows/release.yml`). Release steps are in [RELEASING.md](RELEASING.md).

## How to cite

If you use OxiBench in published work, please cite the Zenodo record (the "Cite this repository" button on GitHub gives the format):

> Mohammadi, T. (2026). *OxiBench: solid oxide cell test analysis* (v1.0.0). Zenodo. https://doi.org/10.5281/zenodo.10.5281/zenodo.25525161

## Author

Tecush Mohammadi, Department for Electronic Ceramics, Jožef Stefan Institute, Ljubljana, Slovenia.

## License

OxiBench is released under the [MIT License](LICENSE). Third-party components (the Hanken Grotesk typeface and the Neutralinojs runtime) are listed with their licences in [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).
