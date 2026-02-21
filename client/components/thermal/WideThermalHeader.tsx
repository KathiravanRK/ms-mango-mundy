import React from 'react';
import logo from '../../utils/logo.png';

interface WideThermalHeaderProps {
    showLogo?: boolean;
}

/**
 * Wide thermal print header for 4.25-inch (108mm) POS receipts.
 * Designed to utilize the extra width for better branding presence.
 */
const WideThermalHeader: React.FC<WideThermalHeaderProps> = ({ showLogo = true }) => {
    return (
        <header className="wide-thermal-header border-none bg-white w-full flex flex-col items-center justify-center text-center mt-2 mb-2">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', gap: '16px' }}>
                {showLogo && (
                    <img
                        src={logo}
                        alt="Mango Logo"
                        style={{ width: '60px', height: 'auto', filter: 'grayscale(100%) brightness(50%)' }}
                    />
                )}
                <div style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 900, lineHeight: 1.1, margin: 0, color: '#000' }}>MS</h1>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0.1rem 0', lineHeight: 1.2, color: '#000' }}>Mango Mundy</h2>
                </div>
            </div>
            <p style={{ fontSize: '1rem', fontWeight: 700, margin: '4px 0 0 0', color: '#000' }}>Mob: 9952235676, 9443735676</p>
        </header>
    );
};

export default WideThermalHeader;
