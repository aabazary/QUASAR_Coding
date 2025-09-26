import { CHANNEL_DEFINITIONS, DEFAULT_SAMPLE_RATE } from './config.js';

// Global data variables
export let rawData = null;
export let parsedData = null;
export let channelConfig = {
    eeg: [],
    ecg: [],
    cm: [],
    other: []
};

// Load and parse the CSV data
export async function loadData() {
    try {
        const response = await fetch('data.csv');
        const csvText = await response.text();
        
        // Parse CSV using PapaParse
        return new Promise((resolve, reject) => {
            Papa.parse(csvText, {
                complete: function(results) {
                    if (results.errors.length > 0) {
                        console.warn('CSV parsing warnings:', results.errors);
                    }
                    
                    rawData = results.data;
                    parsedData = parseCSVData(rawData);
                    resolve(parsedData);
                },
                error: function(error) {
                    showError('Failed to parse CSV data: ' + error.message);
                    reject(error);
                }
            });
        });
    } catch (error) {
        showError('Failed to load data file: ' + error.message);
        throw error;
    }
}

// Parse CSV data, handling metadata and extracting channels
export function parseCSVData(data) {
    const parsed = {
        metadata: {},
        headers: [],
        timeData: [],
        channelData: {},
        sampleRate: DEFAULT_SAMPLE_RATE,
        duration: 0
    };
    
    let dataStartIndex = -1;
    
    // Extract metadata and find data start
    for (let i = 0; i < data.length; i++) {
        const line = data[i];
        if (line.length === 0) continue;
        
        if (line[0].startsWith('#')) {
            // Parse metadata
            const key = line[0].replace('#', '').trim();
            const value = line[1];
            parsed.metadata[key] = value;
        } else if (line[0] === 'Time') {
            // Found header row
            parsed.headers = line;
            dataStartIndex = i + 1;
            break;
        }
    }
    
    if (dataStartIndex === -1) {
        throw new Error('Could not find data header row');
    }
    
    // Extract sample rate from metadata
    if (parsed.metadata['Sample_Frequency_(Hz) =']) {
        parsed.sampleRate = parseFloat(parsed.metadata['Sample_Frequency_(Hz) =']);
    }
    
    // Process data rows
    for (let i = dataStartIndex; i < data.length; i++) {
        const row = data[i];
        if (row.length === 0 || row[0] === '') continue;
        
        const time = parseFloat(row[0]);
        if (isNaN(time)) continue;
        
        parsed.timeData.push(time);
        
        // Extract channel data
        for (let j = 1; j < row.length; j++) {
            const channelName = parsed.headers[j];
            const value = parseFloat(row[j]);
            
            if (!isNaN(value) && !CHANNEL_DEFINITIONS.ignored.includes(channelName)) {
                if (!parsed.channelData[channelName]) {
                    parsed.channelData[channelName] = [];
                }
                parsed.channelData[channelName].push(value);
            }
        }
    }
    
    parsed.duration = parsed.timeData[parsed.timeData.length - 1] - parsed.timeData[0];
    
    // Categorize channels
    categorizeChannels(parsed);
    
    return parsed;
}

// Categorize channels into EEG, ECG, CM, and other
export function categorizeChannels(parsed) {
    channelConfig.eeg = [];
    channelConfig.ecg = [];
    channelConfig.cm = [];
    channelConfig.other = [];
    
    Object.keys(parsed.channelData).forEach(channelName => {
        if (CHANNEL_DEFINITIONS.eeg.includes(channelName)) {
            channelConfig.eeg.push(channelName);
        } else if (CHANNEL_DEFINITIONS.ecg.includes(channelName)) {
            channelConfig.ecg.push(channelName);
        } else if (CHANNEL_DEFINITIONS.cm.includes(channelName)) {
            channelConfig.cm.push(channelName);
        } else {
            channelConfig.other.push(channelName);
        }
    });
}

// Get channel type
export function getChannelType(channelName) {
    if (channelConfig.eeg.includes(channelName)) return 'eeg';
    if (channelConfig.ecg.includes(channelName)) return 'ecg';
    if (channelConfig.cm.includes(channelName)) return 'cm';
    return 'other';
}

// Show error message
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.textContent = message;
    document.querySelector('.container').appendChild(errorDiv);
}
