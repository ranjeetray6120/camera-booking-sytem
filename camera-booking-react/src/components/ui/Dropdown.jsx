import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

const Dropdown = ({ trigger, children, align = 'right' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const triggerRef = useRef(null);
    const dropdownRef = useRef(null);
    const [coords, setCoords] = useState({ top: 0, left: 0 });

    const toggleDropdown = (e) => {
        e.stopPropagation();
        if (!isOpen) {
            const rect = triggerRef.current.getBoundingClientRect();
            setCoords({
                top: rect.bottom + window.scrollY,
                left: align === 'right'
                    ? rect.right + window.scrollX
                    : rect.left + window.scrollX,
                transform: align === 'right' ? 'translateX(-100%)' : 'none'
            });
        }
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                triggerRef.current &&
                !triggerRef.current.contains(event.target) &&
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        const handleScroll = () => {
            if (isOpen) setIsOpen(false); // Close on scroll to avoid position desync
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            window.addEventListener('scroll', handleScroll, true);
            window.addEventListener('resize', handleScroll);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('scroll', handleScroll, true);
            window.removeEventListener('resize', handleScroll);
        };
    }, [isOpen]);

    return (
        <>
            <div ref={triggerRef} onClick={toggleDropdown} className="inline-block">
                {trigger}
            </div>

            {isOpen && createPortal(
                <div
                    ref={dropdownRef}
                    style={{
                        position: 'absolute',
                        top: coords.top,
                        left: coords.left,
                        transform: coords.transform,
                        zIndex: 9999
                    }}
                    className="mt-2 w-56 rounded-md shadow-lg bg-white dark:bg-[#16161b] ring-1 ring-black ring-opacity-5 dark:ring-white/10 focus:outline-none animate-fade-in-down origin-top-right backdrop-blur-xl bg-white/95 dark:bg-[#16161b]/95"
                >
                    <div className="py-1" role="menu" aria-orientation="vertical">
                        {React.Children.map(children, (child) => {
                            if (!child) return null;
                            return React.cloneElement(child, {
                                onClick: (e) => {
                                    // e.stopPropagation(); // Optional
                                    if (child.props.onClick) child.props.onClick(e);
                                    setIsOpen(false);
                                },
                                className: `block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white cursor-pointer ${child.props.className || ''}`
                            });
                        })}
                    </div>
                </div>,
                document.body
            )}
        </>
    );
};

export const DropdownItem = ({ children, onClick, className, ...props }) => {
    return (
        <button
            type="button"
            className={className}
            onClick={onClick}
            role="menuitem"
            {...props}
        >
            {children}
        </button>
    );
};

export default Dropdown;
