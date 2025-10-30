import React from "react";

export const Demos = () => {
    const link = "https://www.gstatic.com/webp/gallery/2.webp";
    return (
        <>
            <div className="grid-image" style={{ width: "100", height: "100", backgroundImage: 'url(' + link + ')' }} />
            <div style={{ border: "1px solid skyblue", textAlign: "center" }}>
                <img width={100} height={100} src="https://www.gstatic.com/webp/gallery/2.webp" alt="Plugin Icongallery" />
            </div>
        </>
    )
} 
