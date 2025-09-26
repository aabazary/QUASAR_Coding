import { channelConfig } from './data.js';
import { updatePlot, exportPlot, resetZoom } from './plot.js';

// Setup channel selector UI
export function setupChannelSelector() {
    const selector = document.getElementById('channelSelector');
    selector.innerHTML = '';
    
    // Add channels by type
    const channelTypes = [
        { channels: channelConfig.eeg, type: 'eeg' },
        { channels: channelConfig.ecg, type: 'ecg' },
        { channels: channelConfig.cm, type: 'cm' }
    ];
    
    channelTypes.forEach(({ channels, type }) => {
        channels.forEach(channel => {
            const item = createChannelItem(channel, type, true);
            selector.appendChild(item);
        });
    });
}

// Create a channel selector item
function createChannelItem(channelName, type, checked = true) {
    const item = document.createElement('div');
    item.className = `channel-item ${type}`;
    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `channel-${channelName}`;
    checkbox.checked = checked;
    checkbox.addEventListener('change', updatePlot);
    
    const label = document.createElement('label');
    label.htmlFor = `channel-${channelName}`;
    label.textContent = channelName;
    
    item.appendChild(checkbox);
    item.appendChild(label);
    
    return item;
}

// Setup event listeners
export function setupEventListeners() {
    // Unit display toggle
    document.querySelectorAll('input[name="unitDisplay"]').forEach(radio => {
        radio.addEventListener('change', updatePlot);
    });
    
    // Button event listeners using data attributes
    document.querySelectorAll('[data-action]').forEach(button => {
        const action = button.getAttribute('data-action');
        button.addEventListener('click', () => handleButtonAction(action));
    });
}

// Update data information panel
export function updateDataInfo(parsedData) {
    const infoDiv = document.getElementById('dataInfo');
    
    const stats = [
        { label: 'Duration', value: `${parsedData.duration.toFixed(2)}s` },
        { label: 'Sample Rate', value: `${parsedData.sampleRate} Hz` },
        { label: 'Data Points', value: parsedData.timeData.length.toLocaleString() },
        { label: 'EEG Channels', value: channelConfig.eeg.length },
        { label: 'ECG Channels', value: channelConfig.ecg.length },
        { label: 'Total Channels', value: Object.keys(parsedData.channelData).length }
    ];
    
    infoDiv.innerHTML = `
        <div class="stats">
            ${stats.map(stat => `
                <div class="stat-item">
                    <div class="stat-label">${stat.label}</div>
                    <div class="stat-value">${stat.value}</div>
                </div>
            `).join('')}
        </div>
    `;
}


// Handle button actions
function handleButtonAction(action) {
    switch (action) {
        case 'selectAll':
            selectAllChannels();
            break;
        case 'deselectAll':
            deselectAllChannels();
            break;
        case 'selectEEG':
            selectEEGOnly();
            break;
        case 'selectECG':
            selectECGOnly();
            break;
        case 'export':
            exportPlot();
            break;
        case 'resetZoom':
            resetZoom();
            break;
        default:
            console.warn('Unknown action:', action);
    }
}

// Channel selection helper functions
function selectAllChannels() {
    document.querySelectorAll('.channel-item input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = true;
    });
    updatePlot();
}

function deselectAllChannels() {
    document.querySelectorAll('.channel-item input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    updatePlot();
}

function selectEEGOnly() {
    deselectAllChannels();
    channelConfig.eeg.forEach(channelName => {
        const checkbox = document.getElementById(`channel-${channelName}`);
        if (checkbox) checkbox.checked = true;
    });
    updatePlot();
}

function selectECGOnly() {
    deselectAllChannels();
    [...channelConfig.ecg, ...channelConfig.cm].forEach(channelName => {
        const checkbox = document.getElementById(`channel-${channelName}`);
        if (checkbox) checkbox.checked = true;
    });
    updatePlot();
}

