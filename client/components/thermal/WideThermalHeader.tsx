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
        <header className="wide-thermal-header text-center mb-4">
            <div className="flex items-center justify-center gap-4">
                {showLogo && (
                    <img src={logo} alt="Mango Logo" style={{ width: '60px', height: 'auto' }} />
                )}
                <div className="text-left">
                    <h1 className="font-extrabold text-xl leading-none mb-1">MS MANGO MUNDY</h1>
                    <p className="font-bold text-sm">Commission & Wholesale Agent</p>
                </div>
            </div>
            <div className="mt-2 border-b-2 border-black pb-2">
                <p className="font-bold text-base">Mob: 9952235676, 9443735676</p>
            </div>
        </header>
    );
};

export default WideThermalHeader;
