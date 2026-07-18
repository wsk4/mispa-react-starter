// src/components/ui/HeroBanner.jsx
import React from "react";

const HeroBanner = ({ title, description }) => {
    // HeroBanner receives props so content can be updated without changing layout.
    return (
        <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">
            {title}
            </h2>
            <p className="text-gray-600 mb-4">
            {description}
            </p>
            <button className="px-5 py-2 rounded bg-blue-600 text-white text-sm hover:bg-blue-700">
            Get Started
            </button>
        </div>
        <div className="flex-1 w-full">
            {/* Placeholder visual area for future illustration or graphic. */}
            <div className="w-full h-40 sm:h-48 md:h-56 bg-blue-50 border border-dashed border-blue-200 rounded" />
        </div>
        </div>
    );
};

export default HeroBanner;