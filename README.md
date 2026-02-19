# EchoLens - Real-time Sign Language Interpreter

EchoLens is a real-time sign language interpreter that uses your webcam to recognize hand gestures and converts them into text and voice. This application helps bridge communication between hearing and speech-impaired individuals and the hearing world.

## Features

- 🎥 Real-time webcam hand gesture recognition
- ✋ Hand tracking with TensorFlow.js and MediaPipe
- 🔤 Real-time text output of interpreted signs
- 🔊 Text-to-speech functionality
- 🌙 Dark mode support
- 📱 Responsive design for all screen sizes

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **AI/ML**: TensorFlow.js, MediaPipe Hands
- **Voice**: Web Speech API
- **Animation**: Framer Motion
- **Styling**: Tailwind CSS with custom theming

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- A modern web browser with WebRTC support (Chrome, Firefox, Edge, etc.)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/echolens.git
   cd echolens
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm start
   # or
   yarn start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

## Usage

1. Allow camera access when prompted
2. Position your hands in front of the camera
3. The app will detect hand gestures and display the interpreted text
4. Use the speaker button to hear the text read aloud
5. Toggle dark mode using the moon/sun icon in the top-right corner

## Project Structure

```
echolens/
├── public/                 # Static files
├── src/
│   ├── components/         # React components
│   │   ├── WebcamFeed.tsx  # Webcam and hand detection
│   │   └── OutputDisplay.tsx # Text output and TTS
│   ├── utils/              # Utility functions
│   │   └── draw.ts         # Hand drawing utilities
│   ├── App.tsx             # Main App component
│   ├── index.tsx           # Entry point
│   └── index.css           # Global styles
├── .gitignore
├── package.json
├── tailwind.config.js      # Tailwind CSS config
└── README.md
```

## Customization

### Adding New Gestures

To add new gestures:

1. Update the gesture detection logic in `WebcamFeed.tsx`
2. Add new gesture-to-text mappings in the detection function
3. The app will automatically update with the new gestures

### Styling

This project uses Tailwind CSS for styling. You can customize the theme in `tailwind.config.js`.

## Future Improvements

- [ ] Add support for more sign language alphabets
- [ ] Implement a training mode for custom gestures
- [ ] Add multi-language support
- [ ] Improve gesture recognition accuracy
- [ ] Add user authentication for saving preferences

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [TensorFlow.js](https://www.tensorflow.org/js) for the handpose model
- [MediaPipe](https://mediapipe.dev/) for hand tracking
- [React Webcam](https://github.com/mozmorris/react-webcam) for webcam access
- [Framer Motion](https://www.framer.com/motion/) for animations

---

Made with ❤️ by [Your Name]
