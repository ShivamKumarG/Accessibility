import React, { useEffect, useRef } from "react";
import "./Navbar.css"
const Navbar = () =>{

    const navRef = useRef(null);

    useEffect(()=>{
        const speech = new SpeechSynthesisUtterance(" Dashboard Navbar");
        speech.lang = "en-US";
        window.speechSynthesis.speak(speech);
    },[]);

    return(
       <header>
        <nav ref={navRef} className="navbar" aria-label="Main navigation">
           <div className="navbar-brand" tabIndex={0}>Dashboard</div> 
        </nav>
       
       </header>
    )
}
export default Navbar;


// Material UI

// import * as React from 'react';
// import AppBar from '@mui/material/AppBar';
// import Box from '@mui/material/Box';
// import Toolbar from '@mui/material/Toolbar';
// import Typography from '@mui/material/Typography';
// import AssessmentIcon from '@mui/icons-material/Assessment';

// export default function Navbar() {
//   return (
//     <Box component="header" sx={{ flexGrow: 1 }}>
//       <AppBar position="static" color="primary">
//         <Toolbar>
//           <AssessmentIcon sx={{ mr: 1 }} />
//           <Typography variant="h6" component="div">
//             Dashboard
//           </Typography>
//         </Toolbar>
//       </AppBar>
//     </Box>
//   );
// }


