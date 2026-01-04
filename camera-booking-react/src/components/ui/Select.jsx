import React from 'react';

const Select = ({ label, options, value, onChange, className = '', error, ...props }) => {
    return (
        <div className="space-y-2">
            {label && (
                <label className="block text-slate-700 dark:text-gray-300 text-sm font-bold ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                <select
                    value={value}
                    onChange={onChange}
                    className={`
                        w-full px-4 py-3.5 
                        bg-white dark:bg-white/5 
                        text-slate-900 dark:text-white 
                        border border-gray-200 dark:border-white/10 
                        rounded-2xl 
                        focus:ring-2 focus:ring-indigo-500 focus:border-transparent 
                        hover:border-indigo-300 dark:hover:border-indigo-500/30 
                        transition-all outline-none appearance-none 
                        cursor-pointer font-medium
                        [color-scheme:light] dark:[color-scheme:dark]
                        ${error ? 'border-red-500' : ''}
                        ${className}
                    `}
                    {...props}
                >
                    {options.map((opt) => (
                        <option
                            key={opt.value}
                            value={opt.value}
                            className="bg-white dark:bg-[#16161b] text-slate-900 dark:text-white"
                        >
                            {opt.label}
                        </option>
                    ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 dark:text-gray-500 group-hover:text-indigo-500 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>
            {error && <p className="text-red-500 text-xs italic ml-1">{error}</p>}
        </div>
    );
};

export default Select;
