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


Outputs: 

1. Motion Graphics [ I think its best for this only ]
<img width="895" height="493" alt="image" src="https://github.com/user-attachments/assets/efecd7e5-70c7-4a9c-a583-f1808832baba" />
<img width="895" height="493" alt="image" src="https://github.com/user-attachments/assets/ba687a48-245d-459c-9a05-33ed1295cc56" />
<img width="895" height="493" alt="image" src="https://github.com/user-attachments/assets/be71d866-a5a2-4ed6-a751-6f64cedf0d47" />
<img width="895" height="493" alt="image" src="https://github.com/user-attachments/assets/77128172-b2f3-4d7a-8886-688768e44ad4" />

2. Pipe and Fallen Star
<img width="904" height="497" alt="image" src="https://github.com/user-attachments/assets/779bb0bb-a9e3-415d-bf50-d5d0c22f6b96" />
<img width="904" height="497" alt="image" src="https://github.com/user-attachments/assets/d19cba20-86ae-4754-8221-706e4b31cd24" />
<img width="904" height="497" alt="image" src="https://github.com/user-attachments/assets/c95ea0d3-6e8f-49ca-9502-99a0cc0db9a3" />
<img width="904" height="497" alt="image" src="https://github.com/user-attachments/assets/36dee05d-ceb2-4f39-afb6-2e633321c8ea" />
<img width="904" height="497" alt="image" src="https://github.com/user-attachments/assets/f22d94b2-6f8d-4b1e-be05-eccfdce1d861" />
<img width="904" height="497" alt="image" src="https://github.com/user-attachments/assets/56dc47d1-f057-450c-bd94-23e743b99e6d" />
<img width="904" height="497" alt="image" src="https://github.com/user-attachments/assets/b3a8b19b-c1bd-4516-8d05-65409fd925db" />

