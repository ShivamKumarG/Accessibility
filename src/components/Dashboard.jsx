// import React,{ useEffect, useRef } from "react";
// import { BarChart,Bar,XAxis,YAxis,Tooltip,PieChart,Pie,Cell,ResponsiveContainer } from "recharts"
// import "./Dashboard.css"
// import Navbar from "./Navbar";

// const gdpData = [
//     { country:"India", gdp: 4300 },
//     { country:"Russia", gdp: 11200 },
//     { country:"China", gdp: 18000 },
//     { country:"UAE", gdp: 2500 }
// ]

// const militryData = [
//     { name: "India", value:500000},
//     { name: "Russia", value:200000},
//     { name: "China", value:600000},
//     { name: "UAE", value:100000}

// ]

// const COLORS = ["#f97316","#2563eb","#e61111","#16a34a",];

// const Dashboard = () =>{
//     const mainHeadingRef = useRef(null);
//     const gdpHeadingRef = useRef(null);
//     const militaryHeadingRef = useRef(null);

//   //  const speak = (text) => {
//   //   const speech = new SpeechSynthesisUtterance(text);
//   //   speech.lang = "en-US";
//   //   window.speechSynthesis.speak(speech);

//   //  }

//   //   useEffect(() =>{
//   //       mainHeadingRef.current?.focus();

//   //       speak("Dashboard analysis");
//   //       speak("Bar chart showing GDP comparision of countries");
//   //       speak("Donut chart showing militry comparision of countries");
//   //   }, []);


//     return (
        

//        <>
//        <Navbar />
//         <main aria-labelledby="dashboard-title">
            
//             <h1  id="dashboard-title" ref={mainHeadingRef} tabIndex="-1" >Dashboard Analysis</h1>
//            <div className="dashboard-flex">
//             <section aria-labelledby="gdp-heading">
//                 <h2 id="gdp-heading" ref={gdpHeadingRef} tabIndex="-1" >GDP Comparision of India,Russia,China,UAE</h2>
//                 <div role="img" aria-label="Bar chart comparing GDP">
//                     <ResponsiveContainer width="100%" height={300}>
//                         <BarChart data={gdpData} >
//                             <XAxis dataKey="country" />
//                             <YAxis />
//                             <Tooltip />
//                             <Bar dataKey="gdp">
//                                 {gdpData.map((entry,index) => (
//                                     <Cell key={index} fill={COLORS[index % COLORS.length]} />
//                                 ))}
//                             </Bar>
//                         </BarChart>
//                     </ResponsiveContainer>
//                 </div>
//             </section>
            
//             <section aria-labelledby="military-heading">
//                 <h2 id="military-heading" ref={militaryHeadingRef} tabIndex="-1" >Militry Power Comparision </h2>
//                 <div role="img" aria-label="Donut chart comparing militry power">
//                     <ResponsiveContainer width="100%" height={300} >
//                         <PieChart>
//                             <Pie data={militryData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} label={({ name,value }) => `${name}:${value}`} >
//                                 {militryData.map((entry, index) => (
//                                     <Cell key={index} fill={COLORS[index% COLORS.length]} />
//                                 ))}
//                             </Pie>
//                             <Tooltip />
//                         </PieChart>
//                     </ResponsiveContainer>
//                 </div>
//                 {/* <ul aria-label="Chart legend">
//                     {militryData.map((item,index) => (
//                         <li key={item.name} tabIndex="0">
//                             <span aria-hidden="true" /> 
//                             {item.name} - {item.value}
//                             </li>
//                     ))}
                   
//                 </ul> */}
//             </section>
//             </div>
//         </main>
//         </>
      
//     )
// }
// export default Dashboard;


// import React, { useEffect, useRef } from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   PieChart,
//   Pie,
//   Cell,
//   ResponsiveContainer
// } from "recharts";
// import "./Dashboard.css";
// import Navbar from "./Navbar"
 
// const gdpData = [
//   { country: "India", gdp: 4300 },
//   { country: "Russia", gdp: 1800 },
//   { country: "China", gdp: 14300 },
//   { country: "UAE", gdp: 2500 }
// ];
 
// const militaryData = [
//   { name: "India", value: 500000 },
//   { name: "Russia", value: 200000 },
//   { name: "China", value: 600000 },
//   { name: "UAE", value: 100000 }
// ];
 
// const COLORS = ["#1976d2", "#388e3c", "#f57c00", "#7b1fa2"];
 
// const Dashboard = () => {
//   const headingRef = useRef(null);
 
  
//   useEffect(() => {
//     headingRef.current?.focus();
//   }, []);
 
//   return (
//     <>
//     <Navbar />
//     <main aria-labelledby="dashboard-title">
     
//       <h1 id="dashboard-title" tabIndex="-1" ref={headingRef}>
//         Dashboard Analysis
//       </h1>
 
    
//       <div className="dashboard-flex">
      
//         <section
//           tabIndex="0"
//           aria-labelledby="gdp-heading"
//           aria-describedby="gdp-desc"
//         >
//           <h2 id="gdp-heading">GDP Comparison</h2>
 
//           <p id="gdp-desc" className="sr-only">
//             Bar chart comparing GDP of India, Russia, China and UAE
//           </p>
 
//           <div role="img">
//             <ResponsiveContainer width="100%" height={300}>
//               <BarChart data={gdpData}>
//                 <XAxis dataKey="country" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="gdp">
//                   {gdpData.map((_, index) => (
//                     <Cell
//                       key={index}
//                       fill={COLORS[index % COLORS.length]}
//                     />
//                   ))}
//                 </Bar>
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
 
//           {/* Screen reader fallback */}
//           {/* <ul className="sr-only">
//             {gdpData.map(item => (
//               <li key={item.country}>
//                 {item.country} GDP is {item.gdp} billion dollars
//               </li>
//             ))}
//           </ul> */}
//         </section>
 
      
//         <section
//           tabIndex="0"
//           aria-labelledby="military-heading"
//           aria-describedby="military-desc"
//         >
//           <h2 id="military-heading">Military Power Comparison</h2>
 
//           <p id="military-desc" className="sr-only">
//             Donut chart showing military strength of countries
//           </p>
 
//           <div role="img">
//             <ResponsiveContainer width="100%" height={300}>
//               <PieChart>
//                 <Pie
//                   data={militaryData}
//                   dataKey="value"
//                   nameKey="name"
//                   innerRadius={60}
//                   outerRadius={100}
//                   label
//                 >
//                   {militaryData.map((_, index) => (
//                     <Cell
//                       key={index}
//                       fill={COLORS[index % COLORS.length]}
//                     />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
 
//           {/* Screen reader fallback
//           <ul className="sr-only">
//             {militaryData.map(item => (
//               <li key={item.name}>
//                 {item.name} has military strength of {item.value}
//               </li>
//             ))}
//           </ul> */}
//         </section>
//       </div>
//     </main>
//     </>
//   );
// };
 
// export default Dashboard;



import React, { useEffect, useRef, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";
import "./Dashboard.css";
import Navbar from "./Navbar";

const gdpData = [
  { country: "India", gdp: 4300 },
  { country: "Russia", gdp: 1800 },
  { country: "China", gdp: 14300 },
  { country: "UAE", gdp: 2500 }
];

const militaryData = [
  { name: "India", value: 500000 },
  { name: "Russia", value: 200000 },
  { name: "China", value: 600000 },
  { name: "UAE", value: 100000 }
];

const COLORS = ["#f57c00","#3a2df1", "#f70808f2", "#13a01a"];

const formatNumber = (n) => new Intl.NumberFormat(undefined).format(n);

const LiveRegion = ({ message }) => (
  <div aria-live="polite" aria-atomic="true" className="sr-only">
    {message}
  </div>
);

export default function Dashboard() {
  const headingRef = useRef(null);
  const [liveMsg, setLiveMsg] = useState("");

  
  const [gdpActiveIndex, setGdpActiveIndex] = useState(0);
  const [milActiveIndex, setMilActiveIndex] = useState(0);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const announce = (text) => {
    
    setLiveMsg("");
    setTimeout(() => setLiveMsg(text), 10);
  };

  const handleGdpChange = (idx) => {
    setGdpActiveIndex(idx);
    const item = gdpData[idx];
    announce(`${item.country}: GDP ${formatNumber(item.gdp)} billion USD`);
  };

  const handleMilChange = (idx) => {
    setMilActiveIndex(idx);
    const item = militaryData[idx];
    announce(`${item.name}: Military strength ${formatNumber(item.value)}`);
  };

  return (
    <>
    
      <Navbar />

      <main  aria-labelledby="dashboard-title" >
        <h1 id="dashboard-title" tabIndex={-1} ref={headingRef}>
          Dashboard Analysis
        </h1>

        <div className="dashboard-flex">
        
          <section
            className="chart-section"
            aria-labelledby="gdp-heading"
            aria-describedby="gdp-desc gdp-instructions"
          >
            <h2 id="gdp-heading">GDP Comparison</h2>
            <p id="gdp-desc" className="sr-only">
              Bar chart comparing GDP of India, Russia, China, and UAE.
            
            </p>

         
            <fieldset className="chart-controls" aria-describedby="gdp-instructions">
              <legend className="controls-legend">Select country (GDP)</legend>
              <p id="gdp-instructions" className="controls-hint">
                Bar chart comparing GDP of India, Russia, China, and UAE.
             
              </p>
              <div role="radiogroup" aria-label="Countries in GDP chart" className="radio-group">
                {gdpData.map((d, idx) => (
                  <label key={d.country} className="radio-option">
                    <input
                      type="radio"
                      name="gdp-country"
                      value={d.country}
                      checked={gdpActiveIndex === idx}
                      onChange={() => handleGdpChange(idx)}
                      onFocus={() => handleGdpChange(idx)}
                    />
                    <span className="radio-label">
                      {d.country} — {formatNumber(d.gdp)}B USD
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

           
            <div
              className="chart-wrapper"
              role="group"
              aria-roledescription="bar chart"
              aria-labelledby="gdp-heading"
              aria-describedby="gdp-desc"
            >
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={gdpData}>
                  <XAxis dataKey="country" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="gdp">
                    {gdpData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                        stroke={index === gdpActiveIndex ? "#000" : "none"}
                        strokeWidth={index === gdpActiveIndex ? 2 : 0}
                        opacity={index === gdpActiveIndex ? 1 : 0.7}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

          
            <ul className="sr-only">
              {gdpData.map((item) => (
                <li key={item.country}>
                  {item.country} GDP is {formatNumber(item.gdp)} billion US dollars
                </li>
              ))}
            </ul>
          </section>

         
          <section
            className="chart-section"
            aria-labelledby="military-heading"
            aria-describedby="military-desc mil-instructions"
          >
            <h2 id="military-heading">Military Power Comparison</h2>
            <p id="military-desc" className="sr-only">
              Donut chart showing military personnel strength for India, Russia, China and UAE.
        
            </p>

          
            <fieldset className="chart-controls" aria-describedby="mil-instructions">
              <legend className="controls-legend">Select country (Military)</legend>
              <p id="mil-instructions" className="controls-hint">
                 Donut chart showing military personnel strength for India, Russia, China and UAE.
             
              </p>
              <div role="radiogroup" aria-label="Countries in military chart" className="radio-group">
                {militaryData.map((d, idx) => (
                  <label key={d.name} className="radio-option">
                    <input
                      type="radio"
                      name="mil-country"
                      value={d.name}
                      checked={milActiveIndex === idx}
                      onChange={() => handleMilChange(idx)}
                      onFocus={() => handleMilChange(idx)}
                    />
                    <span className="radio-label">
                      {d.name} — {formatNumber(d.value)}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

        
            <div
              className="chart-wrapper"
              role="group"
              aria-roledescription="donut chart"
              aria-labelledby="military-heading"
              aria-describedby="military-desc"
            >
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={militaryData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={100}
                   
                    activeIndex={milActiveIndex}
                    activeShape={(props) => {
                   
                      const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
                      const RADIAN = Math.PI / 180;
                      return (
                        <g>
                          <path
                            d={props.sectors && props.sectors[0]?.path}
                          />
                         
                          <path
                            d={props.path}
                            fill={fill}
                            stroke="#000"
                            strokeWidth={2}
                          />
                        </g>
                      );
                    }}
                    label
                  >
                    {militaryData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                        opacity={index === milActiveIndex ? 1 : 0.7}
                        stroke={index === milActiveIndex ? "#000" : "none"}
                        strokeWidth={index === milActiveIndex ? 2 : 0}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

          
            <ul className="sr-only">
              {militaryData.map((item) => (
                <li key={item.name}>
                  {item.name} has military strength of {formatNumber(item.value)}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <LiveRegion message={liveMsg} />
      </main>
    </>
  );
}









// import React, { useEffect, useMemo, useRef, useState } from "react";
// import {
//   Box,
//   Card,
//   CardContent,
//   Container,
//   Typography,
//   Stack,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Divider,
//   Switch,
//   FormControlLabel,
//   useTheme,
// } from "@mui/material";
// import useMediaQuery from "@mui/material/useMediaQuery";
// import { visuallyHidden } from "@mui/utils";
// import CircleIcon from "@mui/icons-material/Circle";
// import { BarChart, barElementClasses } from "@mui/x-charts/BarChart";
// import { PieChart } from "@mui/x-charts/PieChart";
// import Navbar from "../components/Navbar";

// const gdpData = [
//   { country: "India", gdp: 4300 },
//   { country: "Russia", gdp: 11200 },
//   { country: "China", gdp: 18000 },
//   { country: "UAE", gdp: 2500 },
// ];

// const militaryData = [
//   { name: "India", value: 500000 },
//   { name: "Russia", value: 200000 },
//   { name: "China", value: 600000 },
//   { name: "UAE", value: 100000 },
// ];

// const COLORS = ["#f97316", "#2563eb", "#e61111", "#16a34a"];

// export default function Dashboard() {
//   const theme = useTheme();
//   const upMd = useMediaQuery(theme.breakpoints.up("md"));
//   const upLg = useMediaQuery(theme.breakpoints.up("lg"));

//   const barHeight = upLg ? 360 : upMd ? 320 : 260;

//   const mainHeadingRef = useRef(null);
//   const liveRegionRef = useRef(null);

//   const prefersReducedMotion = useMemo(() => {
//     if (typeof window === "undefined" || !window.matchMedia) return false;
//     return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//   }, []);

//   const [announceEnabled, setAnnounceEnabled] = useState(() => !prefersReducedMotion);

//   const speak = (text) => {
//     if (!announceEnabled) return;
//     if (typeof window !== "undefined" && "speechSynthesis" in window) {
//       const speech = new SpeechSynthesisUtterance(text);
//       speech.lang = "en-US";
//       window.speechSynthesis.speak(speech);
//     }
//   };

//   const announce = (text) => {
//     if (!liveRegionRef.current) return;
//     liveRegionRef.current.textContent = "";
//     setTimeout(() => {
//       if (liveRegionRef.current) liveRegionRef.current.textContent = text;
//     }, 50);
//   };

//   useEffect(() => {
//     mainHeadingRef.current?.focus();
//     speak(
//       "Dashboard analysis. Bar chart showing GDP comparison of countries. Donut chart showing military comparison of countries."
//     );
//     announce("Dashboard ready. Use Tab to navigate. A data table follows each chart for screen readers.");
//   }, []);

//   useEffect(() => {
//     announce(announceEnabled ? "Announcements enabled." : "Announcements muted.");
//   }, [announceEnabled]);

//   const donutContainerRef = useRef(null);
//   const [donutSize, setDonutSize] = useState(240);

//   useEffect(() => {
//     if (!donutContainerRef.current) return;
//     const el = donutContainerRef.current;
//     const ro = new ResizeObserver((entries) => {
//       for (const entry of entries) {
//         const { width } = entry.contentRect;
//         const size = Math.max(180, Math.min(width, 520));
//         setDonutSize(size);
//       }
//     });
//     ro.observe(el);
//     return () => ro.disconnect();
//   }, []);

//   const innerRadius = Math.round(Math.max(40, donutSize * 0.34));
//   const outerRadius = Math.round(Math.max(innerRadius + 20, donutSize * 0.46));

//   return (
//     <>
//       <Navbar />

//       {/* <Box ref={liveRegionRef} aria-live="polite" role="status" sx={visuallyHidden} /> */}

//       <Container component="main" maxWidth="lg" sx={{ py: { xs: 2, sm: 3 } }}>
//         <Box
//           display="flex"
//           alignItems={{ xs: "flex-start", sm: "center" }}
//           justifyContent="space-between"
//           flexDirection={{ xs: "column", sm: "row" }}
//           gap={2}
//         >
//           <Typography
//             id="dashboard-title"
//             variant="h4"
//             component="h1"
//             ref={mainHeadingRef}
//             tabIndex={-1}
//             sx={{ fontWeight: 700 }}
//           >
//             Dashboard Analysis
//           </Typography>

//           <FormControlLabel
//             control={
//               <Switch
//                 checked={announceEnabled}
//                 onChange={(e) => setAnnounceEnabled(e.target.checked)}
//                 inputProps={{ "aria-label": "Toggle screen reader voice announcements" }}
//               />
//             }
//             label="Voice announcements"
//           />
//         </Box>

//         <Stack
//           direction={{ xs: "column", md: "row" }}
//           spacing={3}
//           alignItems="stretch"
//           sx={{ mt: 1 }}
//         >

          
//           <Card component="section" aria-labelledby="gdp-heading" elevation={3} sx={{ flex: 1 }}>
//             <CardContent sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
//               <Typography
//                 id="gdp-heading"
//                 variant="h6"
//                 component="h2"
//                 tabIndex={-1}
//                 sx={{ mb: 1.5, fontWeight: 600 }}
//               >
//                 GDP Comparison of India, Russia, China, UAE
//               </Typography>

//               <Typography id="gdp-desc" variant="body2" sx={{ mb: 2 }}>
//                 China has the highest GDP among the four, followed by Russia and India, while UAE is lowest.
//               </Typography>

//               <Box component="figure" sx={{ m: 0, flexGrow: 1, display: "flex", flexDirection: "column" }}>
//                 <Box
//                   sx={{ width: "100%", height: barHeight, flexShrink: 0 }}
//                   role="img"
//                   aria-labelledby="gdp-heading"
//                   aria-describedby="gdp-desc gdp-caption"
//                 >
//                   <Box aria-hidden="true" sx={{ width: "100%", height: "100%" }}>
//                     <BarChart
//                       dataset={gdpData}
//                       xAxis={[{ scaleType: "band", dataKey: "country", label: "Country" }]}
//                       series={[
//                         {
//                           dataKey: "gdp",
//                           label: "GDP (in billions USD)",
//                           color: theme.palette.mode === "dark" ? "#90caf9" : "#1976d2",
//                         },
//                       ]}
//                       grid={{ horizontal: true }}
//                       height={barHeight}
//                       sx={{
//                         [`& .${barElementClasses.root}`]: { rx: 4 },
//                         "& .MuiChartsAxis-root text": { fontSize: 12 },
//                       }}
//                       slotProps={{
//                         legend: {
//                           direction: "row",
//                           position: { vertical: "top", horizontal: "right" },
//                           padding: 0,
//                         },
//                         popper: { sx: { p: 1 } },
//                       }}
//                     />
//                   </Box>
//                 </Box>

//                 {/* <Typography component="figcaption" id="gdp-caption" variant="caption" sx={{ display: "block", mt: 1 }}>
//                   Bar chart of GDP (in billions USD) by country. A data table follows.
//                 </Typography> */}

//                 {/* <Box component="div" sx={visuallyHidden}>
//                   <table aria-label="GDP data table">
//                     <caption>GDP values in billions of US dollars</caption>
//                     <thead>
//                       <tr>
//                         <th scope="col">Country</th>
//                         <th scope="col">GDP (Billion USD)</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {gdpData.map((row) => (
//                         <tr key={row.country}>
//                           <th scope="row">{row.country}</th>
//                           <td>{row.gdp.toLocaleString()}</td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </Box> */}
//               </Box>
//             </CardContent>
//           </Card>

//           <Card component="section" aria-labelledby="military-heading" elevation={3} sx={{ flex: 1 }}>
//             <CardContent sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
//               <Typography
//                 id="military-heading"
//                 variant="h6"
//                 component="h2"
//                 tabIndex={-1}
//                 sx={{ mb: 1.5, fontWeight: 600 }}
//               >
//                 Military Power Comparison between  India, Russia, China, UAE
//               </Typography>

//               <Typography id="military-desc" variant="body2" sx={{ mt: 1 }}>
//                 China shows the highest value, followed by India, Russia, and then UAE.
//               </Typography>

//               <Stack
//                 direction={{ xs: "column", md: "row" }}
//                 spacing={2}
//                 alignItems="stretch"
//                 sx={{ flexGrow: 1, minHeight: 0 }}
//               >
//                 <Box
//                   sx={{
//                     flex: "1 1 auto",
//                     minWidth: 0,
//                     display: "flex",
//                     justifyContent: "center",
//                     alignItems: "center",
//                   }}
//                 >
//                   <Box
//                     component="figure"
//                     sx={{
//                       m: 0,
//                       width: "100%",
//                     }}
//                   >
//                     <Box
//                       ref={donutContainerRef}
//                       sx={{
//                         width: "100%",
//                         aspectRatio: "1 / 1",
//                         position: "relative",
//                       }}
//                       role="img"
//                       aria-labelledby="military-heading"
//                       aria-describedby="military-desc mil-caption"
//                     >
//                       <Box aria-hidden="true" sx={{ position: "absolute", inset: 0 }}>
//                         <PieChart
//                           height={donutSize}
//                           series={[
//                             {
//                               innerRadius:50,
//                               outerRadius: 100,
//                               data: militaryData.map((m, i) => ({
//                                 id: m.name,
//                                 label: m.name,
//                                 value: m.value,
//                                 color: COLORS[i % COLORS.length],
//                               })),
//                             },
//                           ]}
//                           slotProps={{
//                             legend: { hidden: true },
//                             popper: {
//                               sx: {
//                                 p: 1,
//                                 "& .MuiChartsTooltip-table": { m: 0 },
//                               },
//                             },
//                           }}
//                         />
//                       </Box>
//                     </Box>

//                     {/* <Typography component="figcaption" id="mil-caption" variant="caption" sx={{ display: "block", mt: 1 }}>
//                       Donut chart with military values by country. A data table and legend follow.
//                     </Typography> */}

//                     <Box component="div" sx={visuallyHidden}>
//                       <table aria-label="Military power data table">
//                         <caption>Estimated military values by country</caption>
//                         <thead>
//                           <tr>
//                             <th scope="col">Country</th>
//                             <th scope="col">Value</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {militaryData.map((row) => (
//                             <tr key={row.name}>
//                               <th scope="row">{row.name}</th>
//                               <td>{row.value.toLocaleString()}</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </Box>
//                   </Box>
//                 </Box>

//                 {/* <Box
//                   sx={{
//                     width: "100%",
//                     "@media (min-width:768px)": {
//                       flex: "0 0 50%",
//                       maxWidth: "50%",
//                     },
//                   }}
//                 >
//                   <Typography variant="subtitle2" component="p" sx={{ mb: 1, fontWeight: 600 }}>
//                     Legend
//                   </Typography>
//                   <Divider sx={{ mb: 0.50 }} /> */}
//                   {/* <List aria-label="Military chart legend" role="list" dense>
//                     {militaryData.map((item, index) => (
//                       <ListItem key={item.name} disableGutters role="listitem" sx={{ py: 0.25 }}>
//                         <ListItemIcon sx={{ minWidth: 28 }}>
//                           <CircleIcon
//                             fontSize="small"
//                             htmlColor={COLORS[index % COLORS.length]}
//                             aria-hidden="true"
//                           />
//                         </ListItemIcon>
//                         <ListItemText
//                           primaryTypographyProps={{ variant: "body2" }}
//                           primary={`${item.name} — ${item.value.toLocaleString()}`}
//                         />
//                       </ListItem>
//                     ))}
//                   </List> */}
//                 {/* </Box> */}
//               </Stack>
//             </CardContent>
//           </Card>
//         </Stack>
//       </Container>
//     </>
//   );
// }
