import React, { useState, useCallback } from 'react';
import PrintPreviewModal from '../components/ui/PrintPreviewModal';

type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl';

interface PrintPreviewOptions {
    mode?: 'thermal' | 'wide-thermal' | 'a4';
    size?: ModalSize;
}

const usePrintPreview = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [printContent, setPrintContent] = useState<React.ReactNode>(null);
    const [printTitle, setPrintTitle] = useState('');
    const [options, setOptions] = useState<PrintPreviewOptions>({ mode: 'thermal', size: '4xl' });

    const openPrintPreview = useCallback((title: string, content: React.ReactNode, opts: PrintPreviewOptions = {}) => {
        // Default size: 'sm' for thermal, 'md' for wide-thermal, '4xl' for A4
        let defaultSize: ModalSize = 'sm';
        if (opts.mode === 'a4') defaultSize = '4xl';
        if (opts.mode === 'wide-thermal') defaultSize = 'md';

        const finalOpts: PrintPreviewOptions = { mode: 'thermal', size: defaultSize, ...opts };

        setPrintTitle(title);
        setPrintContent(content);
        setOptions(finalOpts);
        setIsOpen(true);

        let modeClass = 'thermal-print-view';
        if (finalOpts.mode === 'a4') modeClass = 'a4-print-view';
        if (finalOpts.mode === 'wide-thermal') modeClass = 'wide-thermal-print-view'; // You might need to add this class validation in CSS if used for scoping

        document.body.classList.add('print-active', modeClass);
    }, []);

    const closePrintPreview = useCallback(() => {
        setIsOpen(false);
        const modeClass = options.mode === 'thermal' ? 'thermal-print-view' : (options.mode === 'wide-thermal' ? 'wide-thermal-print-view' : 'a4-print-view');
        document.body.classList.remove('print-active', modeClass);
        setTimeout(() => {
            setPrintContent(null);
            setPrintTitle('');
        }, 300);
    }, [options.mode]);

    const handlePrint = () => {
        // Try to open a focused print window
        try {
            // Check for standard thermal or wide thermal
            const printEl = document.getElementById('thermal-print-area') ||
                document.getElementById('wide-thermal-print-area') ||
                document.querySelector('.thermal-print-container') ||
                document.querySelector('.wide-thermal-print-container');

            if (!printEl) {
                window.print();
                return;
            }

            const isWide = options.mode === 'wide-thermal' || printEl.classList.contains('wide-thermal-print-container') || printEl.id === 'wide-thermal-print-area';
            const widthMM = isWide ? 108 : 80;
            const widthPx = isWide ? 600 : 400; // rough approx for window size

            const printWindow = window.open('', '_blank', `width=${widthPx},height=800`);
            if (!printWindow) { window.print(); return; }

            const doc = printWindow.document;
            doc.open();
            doc.write('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">');
            doc.write(`<title>${printTitle || 'Print'}</title>`);

            // Clone and inject all style and link elements
            const headStyles = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'));
            headStyles.forEach(node => {
                try {
                    doc.head.appendChild(node.cloneNode(true));
                } catch (e) {
                    // ignore
                }
            });

            // Minimal body styling
            doc.write(`<style>html,body{margin:0;padding:0;background:#fff;}@page{size:${widthMM}mm auto;margin:0;}body{width:${widthMM}mm;}</style>`);

            doc.write('</head><body>');
            const cloned = (printEl as HTMLElement).cloneNode(true) as HTMLElement;
            // Ensure ID match for css selectors
            if (!cloned.id) cloned.id = isWide ? 'wide-thermal-print-area' : 'thermal-print-area';

            doc.body.appendChild(cloned);

            doc.write('\n<script>function finish(){window.focus();setTimeout(()=>{window.print();setTimeout(()=>window.close(),500);},250);}window.onload=finish;<\/script>');
            doc.write('</body></html>');
            doc.close();
        } catch (err) {
            window.print();
        }
    };

    const PrintPreview: React.FC = () => {
        return React.createElement(
            PrintPreviewModal,
            {
                isOpen: isOpen,
                onClose: closePrintPreview,
                title: printTitle,
                onPrint: handlePrint,
                size: options.size,
                children: printContent
            }
        );
    };

    return { openPrintPreview, PrintPreview };
};

export default usePrintPreview;