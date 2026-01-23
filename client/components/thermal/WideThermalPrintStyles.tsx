import React from 'react';

/**
 * Wide Thermal print styles for 4.25-inch (approx 108mm) receipt printers.
 * Optimized for wider thermal paper, allowing for more detailed columns or larger fonts.
 */
const WideThermalPrintStyles: React.FC = () => {
    return (
        <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');
      
      /* Global Print Setup */
      @page {
        size: 108mm auto; /* 4.25 inches */
        margin: 0 !important;
      }
      
      @media print {
        /* Single, simplified print block */
        @page {
          size: 108mm 200mm; 
          margin: 0 !important;
        }

        /* Global resets for print */
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          animation: none !important;
          transition: none !important;
        }

        /* Ensure page and root occupy the 108mm width */
        html, body, #root, #root > div {
          width: 108mm !important;
          min-height: 200mm !important;
          margin: 0 !important;
          padding: 0 !important;
          background: #fff !important;
          overflow: visible !important;
          height: auto !important;
        }

        /* Hide everything else */
        body * {
          visibility: hidden !important;
        }

        /* Reveal print area */
        #root,
        #root > div,
        .print-modal-active,
        .modal-content,
        .modal-body,
        #wide-thermal-print-area,
        .wide-thermal-print-container {
          display: contents !important;
          visibility: visible !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
          margin: 0 !important;
        }

        /* Force container width */
        #wide-thermal-print-area, .wide-thermal-print-container {
          display: block !important;
          width: 108mm !important;
          max-width: 108mm !important;
          margin: 0 !important;
          padding: 3mm !important; /* Slightly more padding for aesthetics */
          background: #fff !important;
          box-sizing: border-box !important;
          position: relative !important;
          border: none !important;
          box-shadow: none !important;
        }

        /* Visible Content */
        #wide-thermal-print-area *, .wide-thermal-print-container * {
          visibility: visible !important;
          -webkit-transform: none !important;
          transform: none !important;
        }

        /* Hide chrome */
        aside, nav, .no-print, .modal-header, .modal-footer, .print-modal-chrome, button {
          display: none !important;
        }

        /* Typography - Bold Black */
        #wide-thermal-print-area, .wide-thermal-print-container, 
        #wide-thermal-print-area *, .wide-thermal-print-container * {
          color: #000 !important;
          -webkit-text-fill-color: #000 !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          font-weight: 700 !important;
          text-shadow: none !important;
        }

        /* Borders & Lines */
        .wide-thermal-print-container .dashed-line { border-top-color: #000 !important; }
        .wide-thermal-print-container .thick-line { border-top-color: #000 !important; }
        .wide-thermal-print-container table { border-collapse: collapse !important; width: 100% !important; }
        .wide-thermal-print-container th, .wide-thermal-print-container td { color: #000 !important; }
      }
      
      /* Screen / Preview Styles */
      .wide-thermal-print-container {
        width: 104mm; /* Match print width minus margins approx */
        font-family: 'Roboto', 'Inter', system-ui, sans-serif;
        font-size: 11pt; /* Can potentially use larger font for 4 inch */
        color: #000;
        line-height: 1.5;
        padding: 3mm !important;
        box-sizing: border-box;
        background: white;
        margin: 8px auto;
        border: 1px solid #ddd;
        border-radius: 4px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        position: relative;
        z-index: 10;
        min-height: auto !important;
        height: auto !important;
      }

      .text-center { text-align: center !important; }
      .text-right { text-align: right !important; }
      .font-bold { font-weight: 700 !important; }

      .wide-thermal-print-container .dashed-line {
        border-top: 1px dashed #000 !important;
        margin: 4px 0 !important;
        width: 100% !important;
      }
      
      .wide-thermal-print-container .thick-line {
        border-top: 2px solid #000 !important;
        margin: 8px 0 !important;
        width: 100% !important;
      }
      
      /* New grid layouts for wider paper */
      .wide-thermal-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
      }
    `}</style>
    );
};

export default WideThermalPrintStyles;
