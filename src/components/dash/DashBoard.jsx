
// // Dashboard.jsx
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import {
//   Box,
//   Card,
//   CardContent,
//   Container,
//   Grid,
//   Typography,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Divider,
//   Switch,
//   FormControlLabel,
//   useTheme,
//   Link as MUILink,
// } from "@mui/material";
// import { visuallyHidden } from "@mui/utils";
// import CircleIcon from "@mui/icons-material/Circle";
// import { BarChart, barElementClasses } from "@mui/x-charts/BarChart";
// import { PieChart } from "@mui/x-charts/PieChart";
// import Navbar from "../dash/DashBoard.jsx";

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

// export default function DashBoard() {
//   const theme = useTheme();
//   const mainHeadingRef = useRef(null);
//   const liveRegionRef = useRef(null);

//   // Respect user preference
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
//     // Reset to retrigger SR announcement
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
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     announce(announceEnabled ? "Announcements enabled." : "Announcements muted.");
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [announceEnabled]);

//   return (
//     <>
//     <Navbar />
//    <Container>
     
  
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
//         {/* </Box> */}

//         <Grid container spacing={3} sx={{ mt: 1 }}>
//           {/* GDP Bar Chart */}
//           <Grid item xs={12} md={7}>
//             <Card component="section" aria-labelledby="gdp-heading" elevation={3}>
//               <CardContent>
//                 <Typography
//                   id="gdp-heading"
//                   variant="h6"
//                   component="h2"
//                   tabIndex={-1}
//                   sx={{ mb: 1.5, fontWeight: 600 }}
//                 >
//                   GDP Comparison of India, Russia, China, UAE
//                 </Typography>

//                 <Typography id="gdp-desc" variant="body2" sx={{ mb: 2 }}>
//                   China has the highest GDP among the four, followed by Russia and India, while UAE is lowest.
//                 </Typography>

//                 <Box component="figure" sx={{ m: 0 }}>
//                   {/* Hide chart from SR; provide table alternative below */}
//                   <Box sx={{ width: "100%", height: 340 }} aria-hidden="true">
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
//                       height={320}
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

//                   <Typography component="figcaption" variant="caption" sx={{ display: "block", mt: 1 }}>
//                     Bar chart of GDP (in billions USD) by country. A data table follows.
//                   </Typography>

//                   {/* SR-accessible data table (visually hidden) */}
//                   <Box component="div" sx={visuallyHidden}>
//                     <table aria-label="GDP data table">
//                       <caption>GDP values in billions of US dollars</caption>
//                       <thead>
//                         <tr>
//                           <th scope="col">Country</th>
//                           <th scope="col">GDP (Billion USD)</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {gdpData.map((row) => (
//                           <tr key={row.country}>
//                             <th scope="row">{row.country}</th>
//                             <td>{row.gdp.toLocaleString()}</td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </Box>
//                 </Box>
//               </CardContent>
//             </Card>
//           </Grid>

//           {/* Military Donut Chart */}
//           <Grid item xs={12} md={5}>
//             <Card component="section" aria-labelledby="military-heading" elevation={3}>
//               <CardContent>
//                 <Typography
//                   id="military-heading"
//                   variant="h6"
//                   component="h2"
//                   tabIndex={-1}
//                   sx={{ mb: 1.5, fontWeight: 600 }}
//                 >
//                   Military Power Comparison
//                 </Typography>

//                 <Typography id="military-desc" variant="body2" sx={{ mb: 2 }}>
//                   China shows the highest value, followed by India, Russia, and then UAE.
//                 </Typography>

//                 <Grid container spacing={2}>
//                   <Grid item xs={12} sm={7}>
//                     <Box component="figure" sx={{ m: 0 }}>
//                       <Box sx={{ width: "100%", height: 280 }} aria-hidden="true">
//                         <PieChart
//                           height={260}
//                           series={[
//                             {
//                               innerRadius: 60,
//                               outerRadius: 100,
//                               arcLabel: (item) => `${item.label}: ${Number(item.value).toLocaleString()}`,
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

//                       <Typography component="figcaption" variant="caption" sx={{ display: "block", mt: 1 }}>
//                         Donut chart with military values by country. A data table and legend follow.
//                       </Typography>

//                       {/* SR-accessible data table (visually hidden) */}
//                       <Box component="div" sx={visuallyHidden}>
//                         <table aria-label="Military power data table">
//                           <caption>Estimated military values by country</caption>
//                           <thead>
//                             <tr>
//                               <th scope="col">Country</th>
//                               <th scope="col">Value</th>
//                             </tr>
//                           </thead>
//                           <tbody>
//                             {militaryData.map((row) => (
//                               <tr key={row.name}>
//                                 <th scope="row">{row.name}</th>
//                                 <td>{row.value.toLocaleString()}</td>
//                               </tr>
//                             ))}
//                           </tbody>
//                         </table>
//                       </Box>
//                     </Box>
//                   </Grid>

//                   <Grid item xs={12} sm={5}>
//                     <Typography variant="subtitle2" component="p" sx={{ mb: 1, fontWeight: 600 }}>
//                       Legend
//                     </Typography>
//                     <Divider sx={{ mb: 1 }} />
//                     <List aria-label="Military chart legend" role="list">
//                       {militaryData.map((item, index) => (
//                         <ListItem key={item.name} dense disableGutters role="listitem">
//                           <ListItemIcon sx={{ minWidth: 28 }}>
//                             <CircleIcon
//                               fontSize="small"
//                               htmlColor={COLORS[index % COLORS.length]}
//                               aria-hidden="true"
//                             />
//                           </ListItemIcon>
//                           <ListItemText
//                             primaryTypographyProps={{ variant: "body2" }}
//                             primary={`${item.name} — ${item.value.toLocaleString()}`}
//                           />
//                         </ListItem>
//                       ))}
//                     </List>
//                   </Grid>
//                 </Grid>
//               </CardContent>
//             </Card>
//           </Grid>
//         </Grid>
//       </Container>
//     </>
//   );
// }
