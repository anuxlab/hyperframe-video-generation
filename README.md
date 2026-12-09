# hyperframe-video-generation

Generating videos with the [HyperFrames](https://hyperframes.heygen.com) pipeline on free GitHub Actions runners.

| Workflow | What it makes | Output |
|---|---|---|
| **Render Story (matrix → film)** | *Pip and the Fallen Star* — 8 scenes, 6 characters, ~55 s with crossfades and a generated score | `output/story/` |
| **Render Motion Graphics Showcase** | 9 pieces: kinetic type, data-viz, logo reveal, 3D cards, text FX, liquid shapes, broadcast graphics, radial visualiser, alpha-channel overlay | `output/motion/` |

Run either from **Actions → Run workflow** (choose `draft` for a fast first pass). Both also run on pushes
that touch their sources. See [docs/PIPELINE.md](docs/PIPELINE.md).

The original `render-matrix.yml` is untouched.

Node.js, FFmpeg and the HyperFrames CLI are installed by `.github/actions/setup-hyperframes`.
