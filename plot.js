import { parsedData, getChannelType } from './data.js';
import { COLOR_SCHEMES } from './config.js';

// Global plot reference
export let currentPlot = null;

// Create the initial plot
export function createInitialPlot() {
    updatePlot();
}

// Get selected channels from checkboxes
function getSelectedChannels() {
    const selected = [];
    document.querySelectorAll('.channel-item input[type="checkbox"]:checked').forEach(checkbox => {
        const channelName = checkbox.id.replace('channel-', '');
        selected.push(channelName);
    });
    return selected;
}

// Update the plot based on current selections
export function updatePlot() {
    if (!parsedData) return;
    
    const selectedChannels = getSelectedChannels();
    const unitDisplay = document.querySelector('input[name="unitDisplay"]:checked').value;
    
    const traces = [];
    const layout = createLayout();
    
    // Add traces for each selected channel
    selectedChannels.forEach((channelName, index) => {
        const channelType = getChannelType(channelName);
        const data = parsedData.channelData[channelName];
        
        if (!data) return;
        
        let yData = data;
        let yAxis = 'y';
        let unit = 'μV';
        
        // Handle unit conversion and scaling
        if (unitDisplay === 'normalized') {
            const min = Math.min(...data);
            const max = Math.max(...data);
            yData = data.map(val => (val - min) / (max - min));
            unit = 'normalized';
        } else {
            // Original units
            if (channelType === 'ecg') {
                // ECG channels are in thousands of μV, convert to mV
                yData = data.map(val => val / 1000);
                unit = 'mV';
                yAxis = 'y2';
            } else if (channelType === 'cm') {
                // CM is also large amplitude
                yData = data.map(val => val / 1000);
                unit = 'mV';
                yAxis = 'y2';
            }
        }
        
        const trace = {
            x: parsedData.timeData,
            y: yData,
            name: channelName,
            type: 'scatter',
            mode: 'lines',
            line: {
                width: 1,
                color: getChannelColor(channelName, channelType, index)
            },
            yaxis: yAxis,
            hovertemplate: `<b>${channelName}</b><br>` +
                          `Time: %{x:.3f}s<br>` +
                          `Value: %{y:.2f} ${unit}<br>` +
                          `<extra></extra>`
        };
        
        traces.push(trace);
    });
    
    // Update layout based on selected channels
    updateLayoutForChannels(layout, selectedChannels, unitDisplay);
    
    // Create or update the plot
    Plotly.newPlot('plot', traces, layout, {
        responsive: true,
        displayModeBar: true,
        modeBarButtonsToRemove: ['lasso2d', 'select2d'],
        displaylogo: false,
        scrollZoom: true
    }).then(function() {
        currentPlot = document.getElementById('plot');
        setupCustomInteractions();
    });
}

// Get color for a channel
function getChannelColor(channelName, channelType, index) {
    const colors = COLOR_SCHEMES[channelType] || COLOR_SCHEMES.eeg;
    return colors[index % colors.length];
}

// Create base layout
function createLayout() {
    return {
        title: {
            text: 'EEG/ECG Multichannel Plot',
            font: { size: 18 }
        },
        xaxis: {
            title: 'Time (seconds)',
            showgrid: true,
            gridcolor: '#e0e0e0'
        },
        yaxis: {
            title: 'Amplitude (μV)',
            showgrid: true,
            gridcolor: '#e0e0e0',
            side: 'left'
        },
        yaxis2: {
            title: 'Amplitude (mV)',
            showgrid: false,
            side: 'right',
            overlaying: 'y'
        },
        legend: {
            x: 1.02,
            y: 1,
            bgcolor: 'rgba(255,255,255,0.8)',
            bordercolor: '#ccc',
            borderwidth: 1
        },
        margin: { l: 60, r: 80, t: 60, b: 60 },
        hovermode: 'x unified',
        showlegend: true
    };
}

// Update layout based on selected channels
function updateLayoutForChannels(layout, selectedChannels, unitDisplay) {
    const hasEEG = selectedChannels.some(ch => getChannelType(ch) === 'eeg');
    const hasECG = selectedChannels.some(ch => getChannelType(ch) === 'ecg' || getChannelType(ch) === 'cm');
    
    if (unitDisplay === 'normalized') {
        layout.yaxis.title = 'Normalized Amplitude (0-1)';
        layout.yaxis2.visible = false;
    } else if (hasEEG && hasECG) {
        layout.yaxis.title = 'EEG Amplitude (μV)';
        layout.yaxis2.title = 'ECG/CM Amplitude (mV)';
        layout.yaxis2.visible = true;
    } else if (hasEEG) {
        layout.yaxis.title = 'Amplitude (μV)';
        layout.yaxis2.visible = false;
    } else if (hasECG) {
        layout.yaxis.title = 'Amplitude (mV)';
        layout.yaxis2.visible = false;
    }
}

// Export plot as image
export function exportPlot() {
    if (currentPlot) {
        Plotly.downloadImage(currentPlot, {
            format: 'png',
            width: 1200,
            height: 800,
            filename: 'eeg_ecg_plot'
        });
    }
}

// Reset zoom to show all data
export function resetZoom() {
    if (currentPlot) {
        const unitDisplay = document.querySelector('input[name="unitDisplay"]:checked').value;
        
        // Base reset properties
        const resetProps = {
            'xaxis.autorange': true,
            'yaxis.autorange': true
        };
        
        // Only reset yaxis2 if it's visible (not in normalized mode)
        if (unitDisplay !== 'normalized') {
            resetProps['yaxis2.autorange'] = true;
        }
        
        Plotly.relayout(currentPlot, resetProps);
    }
}

// Setup custom interactions (mouse wheel zoom + middle mouse pan)
function setupCustomInteractions() {
    if (!currentPlot) return;
    
    // Just prevent page scroll on mouse wheel - let Plotly handle everything else
    currentPlot.addEventListener('wheel', function(event) {
        event.preventDefault();
    }, { passive: false });
}
