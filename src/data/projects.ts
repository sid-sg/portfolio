interface Project {
  id: string;
  name: string;
  summary: string;
  description: string;
  technologies: string[];
  details: string[];
  repository: string;
  website?: string;
  status?: string;
  future?: string;
}

export const orqi: Project = {
  id: "orqi",
  name: "Orqi",
  summary: "An experimental statically typed programming language.",
  description:
    "Orqi combines imperative and functional programming. Its tree-walk interpreter runs source files and keeps definitions in scope between interactive REPL submissions.",
  technologies: ["C++23", "GoogleTest", "CMake"],
  details: [
    "A custom lexer and handwritten recursive-descent parser produce the AST. Diagnostics point to source spans, and panic-mode recovery lets parsing continue after an error.",
    "Semantic analysis includes static type checking and local type inference. Bindings are immutable by default, with explicit mutability.",
    "Functions and structs use lexical scoping. Blocks and control flow are expressions.",
  ],
  repository: "https://github.com/sid-sg/orqi-interpreter",
  status: "In active development",
  future:
    "I’d like to explore bytecode execution, native compilation with LLVM and runtime memory management.",
};

export const projects: Project[] = [
  orqi,
  {
    id: "file-transfer",
    name: "Multithreaded Secure File Transfer",
    summary:
      "A TLS-encrypted TCP client and server for remote file operations.",
    description:
      "A TCP client can upload, download, rename and delete remote files. On the server, a thread pool handles concurrent clients using mutexes and condition variables.",
    technologies: ["C++", "OpenSSL", "SQLite", "zlib", "CMake"],
    details: [
      "OpenSSL provides TLS encryption. Authentication uses SQLite and PBKDF2-based password hashing.",
      "File transfers support on-the-fly compression with zlib and Linux optimizations using sendfile() and kTLS.",
    ],
    repository:
      "https://github.com/sid-sg/Multithreaded-Secure-FTP-Client-Server",
  },
  {
    id: "sudokux",
    name: "SudokuX",
    summary:
      "An interactive Sudoku generator and solver with a WebAssembly port.",
    description:
      "Generate a puzzle, play it by hand or let a solver fill the grid. The generator checks that each puzzle has a unique solution and supports several difficulty levels.",
    technologies: ["C++", "Dear ImGui", "WebAssembly", "CMake"],
    details: [
      "The solvers explore backtracking, simulated annealing and an exact cover formulation using Algorithm X with Dancing Links.",
      "The WebAssembly port brings the interactive application to the browser.",
    ],
    repository: "https://github.com/sid-sg/SudokuX",
  },
  {
    id: "signcall",
    name: "SignCall",
    summary:
      "A real-time video calling application with on-device sign language recognition.",
    description:
      "Developed as my final-year B.Tech. project, SignCall combines peer-to-peer video calling with in-browser machine learning for real-time sign language recognition.",
    technologies: [
      "TypeScript",
      "Python",
      "WebRTC",
      "PyTorch",
      "ONNX Runtime",
      "MediaPipe",
      "Web Workers",
      "React",
      "Node.js",
      "Socket.IO",
    ],
    details: [
      "WebRTC handles peer-to-peer video streaming and data channels, with a Socket.IO signaling server for establishing connections.",
      "MediaPipe extracts hand landmarks, which are used as input features for a custom sign language recognition model developed in PyTorch and exported to ONNX.",
      "Model inference runs locally in the browser using ONNX Runtime Web inside a Web Worker, keeping inference off the main UI thread.",
    ],
    repository: "https://github.com/sid-sg/SignCall",
  },
];
