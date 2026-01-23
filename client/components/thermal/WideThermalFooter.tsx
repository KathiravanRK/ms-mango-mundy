import React from 'react';

interface WideThermalFooterProps {
    showAddress?: boolean;
    message?: string;
}

/**
 * Wide thermal print footer for 4.25-inch (108mm) POS receipts.
 */
const WideThermalFooter: React.FC<WideThermalFooterProps> = ({ showAddress = true, message }) => {
    return (
        <footer className="wide-thermal-footer mt-4 border-t-2 border-black pt-2 text-center">
            {message && <p className="font-bold text-lg mb-2">{message}</p>}
            {showAddress && (
                <div className="text-sm font-bold">
                    <p>Salem Main Road, Kaveripattinam - 635112</p>
                    <p>Krishnagiri Dist, Tamil Nadu</p>
                </div>
            )}
            <p className="text-xs mt-2 italic">Thank you for your business!</p>
        </footer>
    );
};

export default WideThermalFooter;
