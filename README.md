# hyperframe-video-generation
Generating Videos using HyperFrames Pipeline

main-repo/
├── .github/
│   └── workflows/
│       └── render-matrix.yml    <-- The workflow file you have
|── hyperframes.json             <-- Recommended: Project settings
└── composition/                 <-- The HyperFrames project folder
    ├── index.html               <-- ESSENTIAL: The main composition file
    └── assets/                  <-- Optional: Media files (fonts, images, etc.)

The official documentation confirms that only the project source is essential, and a simple project may only need an index.html file and an asset. The index.html file is the top-level composition that defines the video's timeline, scenes, and animations.

🛠️ Other Dependencies Handled by the Workflow

The workflow itself is designed to install the other required tools, so you do not need to commit them:

    Node.js & FFmpeg: The workflow includes steps to install these automatically.

    HyperFrames CLI: The workflow installs the latest version of the CLI globally (npm install -g hyperframes@latest).

    jq: The ubuntu-latest runner comes with jq pre-installed, so the JSON parsing in your render step will work without extra setup.

    