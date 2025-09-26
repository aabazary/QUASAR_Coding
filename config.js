// Configuration constants and channel definitions
export const CHANNEL_DEFINITIONS = {
    // EEG channels (μV)
    eeg: ['P3', 'C3', 'F3', 'Fz', 'F4', 'C4', 'P4', 'Cz', 'A1', 'Fp1', 'Fp2', 'T3', 'T5', 'O1', 'O2', 'F7', 'F8', 'A2', 'T6', 'T4', 'Pz'],
    // ECG channels (mV) - these are in thousands of μV
    ecg: ['X1:LEOG', 'X2:REOG'],
    // Common Mode reference
    cm: ['CM'],
    // Ignored channels
    ignored: ['X3:', 'Trigger', 'Time_Offset', 'ADC_Status', 'ADC_Sequence', 'Event', 'Comments']
};

// Color schemes for different channel types
export const COLOR_SCHEMES = {
    eeg: ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd', '#8c564b', '#e377c2', '#7f7f7f', '#bcbd22', '#17becf'],
    ecg: ['#ff0000', '#ff6600'],
    cm: ['#ffd700']
};

// Default sample rate
export const DEFAULT_SAMPLE_RATE = 300;
