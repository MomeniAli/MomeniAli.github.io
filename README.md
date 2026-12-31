# momeniali.github.io

Personal website of Ali Momeni. Plain HTML, CSS and JavaScript: there is nothing to install or build.
Double-click `index.html` to preview it. All files sit in one folder so they can be
uploaded to GitHub in one go with "choose your files".

## Where things are

| To change | Edit |
|---|---|
| Text, news, papers, talks, awards | `index.html` |
| Colours, fonts, spacing | `style.css` (tokens at the top) |
| Photo | replace `ali-momeni.jpg` (square) |
| CV | replace `Ali_Momeni_CV.pdf` |
| Paper thumbnails | SVG, WebP and JPEG files. Use the default 8:5 frame or a taller 4:3 frame for the optical setup. |

**Add news:** copy one `<li>` line at the top of the News list.

**Adding a selected publication**

Copy a `<li>` block in “Selected publications”. Link the title to the paper, list the authors, then give the venue or arXiv and the year. For more than ten authors, use “et al.” after the first author. Keep the venue and year bold and red.

The CV here is the full CV with the referees' names and e-mail addresses replaced by
"Available on request", because this copy is public.

## Credits

- `physdesignbench-fig1.svg` is Figure 1 from Momeni et al., [PhysDesignBench](https://arxiv.org/pdf/2611.40007v1#page=1). The chart was extracted from the PDF with its vector labels, bars and error bars intact.
- `optical-vision-setup.webp` shows the optical setup from Figure 1a of Momeni et al., [Multi-channel optical vision model](https://arxiv.org/pdf/2606.10253v2#page=3). It omits the panel letter and heading and preserves the diagram in lossless WebP.
- `metasurface-network-fig1.webp` is the unmodified [Figure 1](https://www.nature.com/articles/s41467-026-74554-3/figures/1) by Song et al., Nature Communications (2026), [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).
- `neuroacoustic-fig2a.jpg` shows the experimental setup cropped from [Figure 2](https://acta-acustica.edpsciences.org/articles/aacus/full_html/2026/01/aacus260100/F2.html) by Momeni et al., Acta Acustica (2026), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The crop omits the panel label and panel b.

- `schemato-rc.svg` illustrates the netlist and RC band-pass filter from Figure 7 of Matsuo et al., [Schemato](https://arxiv.org/pdf/2411.13899#page=6). The center symbol represents the language model.
- `phyff.svg` illustrates the two forward passes and local weight update in one layer of [PhyFF](https://openreview.net/pdf?id=aqsFLVg0tY), Momeni et al., NeurIPS workshop (2023).
- `multioperator-metasurface.svg` is an original schematic of the polarization-selective design in [Figure 4](https://arxiv.org/pdf/1811.02618#page=8) of [Momeni et al., Physical Review Applied 11, 064042 (2019)](https://doi.org/10.1103/PhysRevApplied.11.064042). The curves show ideal, independently scaled field profiles for a Gaussian input, its reflected TM derivative and its transmitted TE integral.

`physdesignbench-scores.jpg` is a December 2026 snapshot of the first chart on
[PhysDesignBench](https://physdesignbench.com/) with Overall and Mean normalized score selected.

Figures: `phyll.jpg` is from the PhyLL repository (Science 2023), `training-pnns.jpg` is cropped from
Fig. 2 of Nature 645, 53 (2025), and `time-floquet.jpg` from Fig. 1 of Nat. Commun. 13, 2651 (2022), CC BY 4.0.
The other SVG thumbnails are schematic drawings made for this site.
Fonts: Lato and STIX Two Text, SIL Open Font License (see the `OFL-` files).
