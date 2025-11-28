import React from 'react';

export const BackgroundGradients = () => {
    return (
        <>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[800px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
        </>
    );
};
