import React from "react";

export const Demos = () => {
    const linkWebP = "https://www.gstatic.com/webp/gallery/2.webp";
    const linkJPG = "https://www.gstatic.com/webp/gallery/1.jpg";
    return (
        <>
            <div className="grid-image" style={{ width: "100", height: "100", backgroundImage: 'url(' + linkWebP + ')' }} />
            <div style={{ border: "1px solid skyblue", textAlign: "center" }}>
                <img width={100} height={100} src={linkWebP} alt="Plugin Icongallery" />
            </div>
            <div className="grid-image" style={{ width: "100", height: "100", backgroundImage: 'url(' + linkJPG + ')' }} />
            <div style={{ border: "1px solid skyblue", textAlign: "center" }}>
                <img width={100} height={100} src={linkJPG} alt="Plugin Icongallery" />
            </div>
        </>
    )
} 
