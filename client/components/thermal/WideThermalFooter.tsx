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
        <footer className="wide-thermal-footer" style={{ textAlign: 'center', marginTop: '10px', fontSize: '1rem', fontWeight: '700' }}>
            {message && <p className="mb-2">{message}</p>}
            {showAddress && (
                <div style={{ lineHeight: '1.3' }}>
                    <p style={{ margin: 0 }}>Salem Main Road,</p>
                    <p style={{ margin: 0 }}>Kaveripattinam - 635112, Tamil Nadu, India</p>
                </div>
            )}
        </footer>
    );
};

export default WideThermalFooter;
