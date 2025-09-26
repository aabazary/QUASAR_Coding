# 🧠💓 EEG/ECG Multichannel Plot

An interactive web application for visualizing EEG and ECG data with scrollable, zoomable plots. Built with JavaScript and Plotly.js for real-time data exploration.

![EEG/ECG Multichannel Plot Demo](QuasarGif.gif)

## ✨ Features

### 🎯 Core Functionality
- **📊 Interactive Plotting**: Scrollable, zoomable time-series plots using Plotly.js
- **🔗 Multi-channel Support**: Simultaneous visualization of EEG and ECG channels
- **📏 Dual Y-axis Scaling**: Separate scaling for EEG (μV) and ECG (mV) channels
- **🎛️ Channel Selection**: Toggle individual channels on/off
- **🔄 Unit Conversion**: Switch between original units and normalized display

### 🖱️ Interactive Features
- **🔍 Mouse Wheel Zoom**: Scroll to zoom in/out at cursor position
- **🖱️ Pan Navigation**: Shift + Left Click + Drag to pan around the plot
- **📦 Rectangle Zoom**: Left Click + Drag to select area for zooming
- **📊 Range Slider**: Built-in time range selection
- **💡 Hover Information**: Detailed channel information on hover
- **👆 Legend Interaction**: Click to show/hide channels
- **💾 Export Functionality**: Download plots as PNG images

### 🧠 Channel Management
- **🧠 EEG Channels**: 21 channels (P3, C3, F3, Fz, F4, C4, P4, Cz, A1, Fp1, Fp2, T3, T5, O1, O2, F7, F8, A2, T6, T4, Pz)
- **💓 ECG Channels**: 2 channels (X1:LEOG, X2:REOG)
- **📡 Reference Channel**: CM (Common Mode)
- **⚡ Quick Selection**: Preset buttons for EEG-only, ECG-only, or all channels

## 🚀 How to Run

### 📋 Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (required for loading CSV files)

### ⚙️ Setup Instructions

1. **📥 Clone or download** this repository to your local machine

2. **📦 Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

3. **🌐 Start the local web server** using the provided npm scripts:
   ```bash
   # Start server (opens browser automatically)
   npm run dev
   
   # Or start server without auto-opening browser
   npm start
   ```

   **Alternative: VS Code Live Server Extension**
   - Install "Live Server" extension
   - Right-click on `index.html` and select "Open with Live Server"

4. **🌍 Open your browser** and navigate to `http://localhost:8000`

5. **📊 Load your data**: Place your CSV file in the same directory as `index.html` and name it `data.csv`

## 🎨 Design Choices

### 📏 Scaling Strategy
The application handles the significant amplitude differences between EEG and ECG signals through:

1. **🔄 Dual Y-axis System**: 
   - Left axis (Y1): EEG channels in μV
   - Right axis (Y2): ECG/CM channels in mV (converted from thousands of μV)

2. **⚡ Automatic Unit Conversion**:
   - ECG channels (X1:LEOG, X2:REOG): Divided by 1000 to convert from μV to mV
   - CM channel: Also converted to mV for consistency
   - EEG channels: Remain in original μV units

3. **📊 Normalization Option**: 
   - Alternative display mode that normalizes all channels to 0-1 range
   - Useful for comparing signal patterns regardless of amplitude

### 🔧 Data Processing
- **📋 Metadata Handling**: Automatically extracts sample rate and other metadata from CSV comments
- **🏷️ Channel Categorization**: Intelligently categorizes channels as EEG, ECG, or reference
- **⚠️ Error Handling**: Graceful handling of missing data and parsing errors
- **⚡ Performance**: Efficient rendering for large datasets (30,000+ data points)

### 👤 User Experience
- **📱 Responsive Design**: Works on desktop and tablet devices
- **🎨 Color Coding**: Distinct color schemes for different channel types
- **⚡ Quick Actions**: One-click channel selection presets
- **💡 Visual Feedback**: Loading states and error messages
- **♿ Accessibility**: Keyboard navigation and screen reader support

## Technical Implementation

### Architecture
- **Frontend**: Pure JavaScript with Plotly.js for visualization
- **Data Parsing**: PapaParse library for robust CSV handling
- **Styling**: CSS Grid and Flexbox for responsive layout
- **No Dependencies**: Runs entirely in the browser

### Key Components
- `index.html`: Main application structure
- `styles.css`: CSS styling and responsive layout
- `script.js`: Core application logic and Plotly integration
- `data.csv`: Data file (user-provided)

### Performance Considerations
- **Efficient Rendering**: Plotly.js handles large datasets with hardware acceleration
- **Memory Management**: Data is processed once and cached for multiple views
- **Responsive Updates**: Only re-renders when necessary

## 🤖 AI Assistance

This project was developed with AI assistance using Claude (Anthropic). I used AI as a collaborative tool to help with:

- **🏗️ Architecture Design**: Getting guidance on structuring the dual y-axis system and channel categorization
- **💻 Code Implementation**: Assistance with JavaScript logic for data parsing and visualization
- **🎨 UI/UX Design**: Help creating an intuitive interface for channel selection and controls
- **📚 Documentation**: Support with comprehensive README and code comments
- **🔧 Problem Solving**: Guidance on handling edge cases in CSV parsing and data visualization

The AI assistance was particularly helpful for:
- Understanding the complex scaling requirements between EEG and ECG signals
- Implementing efficient data structures for channel management
- Creating responsive CSS layouts
- Writing robust error handling code

**Note**: While AI provided valuable assistance, all design decisions, feature prioritization, and final implementation choices were made by me based on the assessment requirements and my understanding of the problem domain.

## 🚀 Future Work

Due to the 2-4 hour time constraint, several features were planned but not implemented:

### 🔥 High Priority Features
- **📡 Real-time Data Streaming**: Support for live data updates
- **🔧 Advanced Filtering**: Bandpass, notch, and other signal processing filters
- **📝 Annotation System**: Mark events and add notes to specific time points
- **📊 Statistical Analysis**: Power spectral density, coherence analysis
- **💾 Data Export**: Export processed data as CSV or other formats

### ⭐ Medium Priority Features
- **🔄 Channel Reordering**: Drag-and-drop to reorder channel display
- **🎨 Custom Color Schemes**: User-defined color palettes
- **📁 Multiple File Support**: Load and compare multiple datasets
- **⌨️ Keyboard Shortcuts**: Hotkeys for common operations
- **📱 Mobile Optimization**: Touch-friendly controls for tablets

### 💡 Low Priority Features
- **🌐 3D Visualization**: 3D head model with channel positions
- **🤖 Machine Learning**: Automated artifact detection
- **👥 Collaboration**: Share plots and annotations with team members
- **🔌 Plugin System**: Extensible architecture for custom analysis tools

## 🔧 Troubleshooting

### ⚠️ Common Issues

**"Failed to load data file"**
- Ensure the CSV file is named exactly `data.csv`
- Check that you're running a local web server (not opening the HTML file directly)
- Verify the CSV file is in the same directory as `index.html`

**"Plot not displaying"**
- Check browser console for JavaScript errors
- Ensure all external libraries (Plotly.js, PapaParse) are loading
- Try refreshing the page

**"Channels not showing"**
- Verify the CSV file has the expected column headers
- Check that the data contains valid numeric values
- Ensure the file follows the specified format (metadata lines starting with #)

### 🌐 Browser Compatibility
- **Chrome**: ✅ Full support
- **Firefox**: ✅ Full support
- **Safari**: ✅ Full support
- **Edge**: ✅ Full support
- **Internet Explorer**: ❌ Not supported (uses modern JavaScript features)

## 📄 License

This project is provided as-is for educational and assessment purposes. Feel free to modify and extend as needed.

## 📞 Contact

For questions about this implementation or suggestions for improvements, please refer to the assessment guidelines provided.
