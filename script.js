// Main application orchestrator
import { loadData } from './data.js';
import { setupChannelSelector, setupEventListeners, updateDataInfo } from './ui.js';
import { createInitialPlot } from './plot.js';

// Initialize the application
document.addEventListener('DOMContentLoaded', async function() {
    try {
        const data = await loadData();
        setupChannelSelector();
        updateDataInfo(data);
        createInitialPlot();
        setupEventListeners();
    } catch (error) {
        console.error('Failed to initialize application:', error);
    }
});
