import kioskImg from "../assets/kiosk.png";
import solarImg from "../assets/solar.jpg";
import bioImg from "../assets/bio.webp";
import printerImg from "../assets/printer.jpeg";
import rollsImg from "../assets/rolls.jpeg";
import digitalImg from "../assets/digital.jpeg";

const productsvertical=[
    {
        id: 6,
        name:"Self-Ordering Kiosk" ,
        price:45000,
        desc:"Kill the queue and lift average ticket size on autopilot.",
        img: kioskImg,
    },
    {   id:7, 
        name:"Solar-Powered 4G Soundbox", 
        price:1799, 
        desc: "Charges in the sun, perfect for roadside/open shops.",
        img: solarImg },
    {   id: 8,
         name:"Aadhaar L1 Biometric Scanner + RD Service" ,
         price:2299,
         desc: "Desk-ready e-KYC verification, paired with annual RD renewal.",
         img: bioImg },
    {   id: 9,
        name:"Bluetooth Thermal Receipt Printer" ,
        price:2199 ,
        desc: "Wireless pocket printing that keeps mobile checkouts moving.",
        img: printerImg },
    {
        id:10 ,
        name: "Thermal Paper Rolls (50 Pack)",
        price:650 ,
        desc: "Bulk 57mm rolls so checkout never stalls mid-rush.",
        img: rollsImg
    },
    {
        id:11,
        name: "Digital Billing & Reconciliation Add-On",
        price:"₹699/outlet/mo",
        desc:"Auto-matched payouts and GST bills. Zero late-night spreadsheets.",
        img: digitalImg

    },
]

export {productsvertical}