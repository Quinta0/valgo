# VALGO

![VALGO](image.png)

## Live Demo
Check out the live demo [here](https://quinta0.github.io/valgo/).

## About The Project
Valgo is an interactive, narrated visualizer for nine classic sorting algorithms. It's built to be calm and clear: warm paper, black ink, and one colour of light that always marks what the algorithm is looking at.

Every algorithm runs once, up front, recording every step (compare, swap, pivot, merge, bucket placement...). The player then replays that recording like a video: play, pause, step frame by frame, or scrub. Nothing is re-computed while it plays.

### Features
- Nine algorithms, laid out as tabs from the slowest family to the fastest
- One meaning per colour: unsorted bars are steel, compared bars are blue, moving bars are ocher, the quicksort pivot is hollow until it lands, and finished bars turn to ink
- Swap arcs, a sliding pointer under the bars being compared, and a fade on everything outside the active partition or merge range
- A plain-language narration of every step, in 10 languages
- Python and JavaScript code next to each algorithm, with the line that produced the current step lit up as it plays
- Frame-by-frame stepping: Space plays and pauses, ← and → step (hold Shift to jump ten)
- A growth chart that plots O(n²), O(n log² n), O(n log n) and O(n + k) on one honest shared scale, with real values at your array size
- Light and dark modes that follow your system setting

### Supported Algorithms
Bubble, Insertion, Shell, Merge, Heap, Quick, Counting, Radix and Bucket sort.

### Design
The interface follows **Kanso**, a design language by Dixant Patel (MIT): Instrument Serif for headlines, Jost for the interface, Geist Mono for specs, and colours from Sanzo Wada's *A Dictionary of Color Combinations*. It uses one paint (Structural blue), applied only as light.

## Built With
- [Next.js](https://nextjs.org/)
- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites
- Node.js 20.9 or later
- npm

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/Quinta0/valgo.git
   ```
2. Navigate to the project directory
   ```sh
    cd valgo
    ```
3. Install dependencies
   ```sh
    npm install
    ```
4. Start the development server
   ```sh
    npm run dev
    ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Usage

- Select a sorting algorithm from the dropdown menu.
- Adjust the array size using the slider if desired.
- Click the "Start" button to begin the visualization.
- Use the "Pause" and "Resume" buttons to control the animation.
- Click "Reset" to generate a new random array.
- Read the algorithm explanation provided below the visualization.

### Contributing
Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are greatly appreciated.

1. Fork the Project
2. Create your Feature Branch `git checkout -b feature/AmazingFeature`
3. Commit your Changes `git commit -m 'Add some AmazingFeature'`
4. Push to the Branch `git push origin feature/AmazingFeature`
5. Open a Pull Request

### License
Distributed under the MIT License. See LICENSE for more information.

