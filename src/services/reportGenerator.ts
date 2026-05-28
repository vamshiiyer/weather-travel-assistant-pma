import { jsPDF } from 'jspdf';
import {
  Document,
  Packer,
  Paragraph,
  Table,
  TableRow,
  TableCell,
  TextRun,
  AlignmentType,
  HeadingLevel,
  WidthType,
  BorderStyle,
} from 'docx';
import { WeatherData } from '../types/weather';

/**
 * Re-create simulated UV Index logic from WeatherDetails.tsx for consistency
 */
export function getSimulatedUV(temp: number, condition: string) {
  const isClear = condition.toLowerCase().includes('clear');
  const isClouds = condition.toLowerCase().includes('cloud');
  
  let baseUV = 1;
  if (temp > 35) baseUV = 10;
  else if (temp > 28) baseUV = 8;
  else if (temp > 20) baseUV = 5;
  else if (temp > 10) baseUV = 3;

  if (isClear) baseUV = Math.min(11, baseUV + 2);
  if (isClouds) baseUV = Math.max(1, baseUV - 2);
  if (condition.toLowerCase().includes('rain')) baseUV = 1;

  let rating = 'Low';
  let color = 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20';
  
  if (baseUV >= 8) {
    rating = 'Very High';
    color = 'text-red-300 bg-red-500/10 border-red-500/20';
  } else if (baseUV >= 6) {
    rating = 'High';
    color = 'text-orange-300 bg-orange-500/10 border-orange-500/20';
  } else if (baseUV >= 3) {
    rating = 'Moderate';
    color = 'text-amber-300 bg-amber-500/10 border-amber-500/20';
  }

  return { value: baseUV, rating, color };
}

/**
 * Generate standard format time (e.g. 6:12 AM) from timestamp
 */
export function formatTime(timestamp: number) {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

/**
 * Dynamic AI Weather Summary / Travel Advice Paragraph Generator
 */
export function generateWeatherSummary(weatherData: WeatherData, uvValue: number, uvRating: string): string {
  const temp = Math.round(weatherData.main.temp);
  const feelsLike = Math.round(weatherData.main.feels_like);
  const condition = weatherData.weather[0]?.main || 'Clear';
  const desc = weatherData.weather[0]?.description || 'clear sky';
  const humidity = weatherData.main.humidity;
  const windSpeed = Math.round(weatherData.wind.speed * 3.6); // km/h
  const city = weatherData.name;

  let advice = `The weather in ${city} is currently characterized by ${desc} with a temperature of ${temp}°C, which feels like ${feelsLike}°C. `;

  // Temperature advice
  if (temp > 30) {
    advice += `Expect hot conditions. We advise staying hydrated, seeking shaded areas, and planning indoor activities during peak afternoon hours. `;
  } else if (temp > 20) {
    advice += `The temperature is warm and highly comfortable, making it perfect for sightseeing, walking tours, and general outdoor recreation. `;
  } else if (temp > 10) {
    advice += `Conditions are mild but cool. A light jacket or sweater is recommended for outdoor walks, especially in the early morning or evening. `;
  } else {
    advice += `The weather is cold. We highly recommend dressing in heavy layers, wearing a warm coat, gloves, and planning short outdoor intervals paired with cozy indoor stops. `;
  }

  // Condition specific advice
  const condLower = condition.toLowerCase();
  if (condLower.includes('rain') || condLower.includes('drizzle')) {
    advice += `With active precipitation, outdoor tourism is less favorable. Consider exploring local museums, art galleries, or traditional dining spots, and remember to pack an umbrella or waterproof raincoat. `;
  } else if (condLower.includes('thunderstorm')) {
    advice += `Active thunderstorms pose safety risks for outdoor excursions. We advise staying indoors, avoiding high-ground areas, and monitoring local safety updates. `;
  } else if (condLower.includes('snow')) {
    advice += `Expect snowy conditions, which create beautiful landscapes but can impact travel logistics. Dress warmly, wear boots with good grip, and verify transit schedules. `;
  } else if (condLower.includes('cloud')) {
    advice += `Overcast skies provide soft lighting, ideal for photography and visiting historical landmarks without harsh solar glare. `;
  } else if (condLower.includes('clear')) {
    advice += `Beautiful clear skies offer maximum visibility and bright sunshine, perfect for high-altitude viewing platforms, parks, and coastal activities. `;
  }

  // UV index advice
  if (uvValue >= 8) {
    advice += `An extreme UV rating of ${uvValue} necessitates strict sun protection, including broad-spectrum SPF 50+, a wide-brimmed hat, and UV-blocking sunglasses. `;
  } else if (uvValue >= 6) {
    advice += `High UV levels are present. Apply sunscreen regularly and try to minimize direct exposure to the sun between 11 AM and 3 PM. `;
  } else if (uvValue >= 3) {
    advice += `Moderate UV radiation is active. Basic sun precaution is recommended for prolonged outdoor activities. `;
  }

  // Humidity & Wind advice
  if (humidity > 80 && temp > 25) {
    advice += `High humidity will make the air feel significantly warmer and stickier; slow down your pace and drink plenty of fluids. `;
  }
  if (windSpeed > 25) {
    advice += `Strong winds are active, which might cause flight or ferry delays and make high-altitude lookouts chilly. Hold onto loose items! `;
  }

  advice += `Overall, plan your itinerary to leverage the local conditions and enjoy your travel experience!`;

  return advice;
}

/**
 * 1. PREMIUM CLIENT-SIDE jsPDF VECTOR LAYOUT REPORT GENERATION
 */
export function generatePDFReport(weatherData: WeatherData) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });
  
  // Color Palette
  const primaryColor = [30, 41, 59];     // slate-800 (#1E293B)
  const secondaryColor = [100, 116, 139]; // slate-500 (#64748B)
  const accentColor = [99, 102, 241];     // indigo-500 (#6366F1)
  const cardFill = [248, 250, 252];       // slate-50 (#F8FAFC)
  const white = [255, 255, 255];
  const border = [226, 232, 240];         // slate-200 (#E2E8F0)

  // Layout Boundaries
  const width = doc.internal.pageSize.getWidth(); // 210
  const height = doc.internal.pageSize.getHeight(); // 297
  const margin = 15;
  const contentWidth = width - 2 * margin; // 180
  
  // Prepare dynamic data
  const date = new Date(weatherData.dt * 1000);
  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
  
  const sunrise = formatTime(weatherData.sys.sunrise);
  const sunset = formatTime(weatherData.sys.sunset);
  
  // Calculate simulated UV
  const condMain = weatherData.weather[0]?.main || 'Clear';
  const uv = getSimulatedUV(weatherData.main.temp, condMain);
  const summary = generateWeatherSummary(weatherData, uv.value, uv.rating);
  
  // 1. TOP HEADER BRANDING
  // Top indigo bar
  doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.rect(margin, 12, contentWidth, 1.5, 'F');
  
  // Title
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('Weather Travel Assistant', margin, 20);
  
  // Subtitle
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  doc.text('Technical Assessment Submission', margin, 25);
  
  // Right side header label
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.text('LIVE REPORT', width - margin, 20, { align: 'right' });
  doc.setFont('Helvetica', 'normal');
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, width - margin, 25, { align: 'right' });
  
  // 2. ACTIVE DASHBOARD HEADER CARD (ROUNDED BLOCK)
  const cardY = 30;
  const cardH = 38;
  // Draw card background
  doc.setFillColor(cardFill[0], cardFill[1], cardFill[2]);
  doc.roundedRect(margin, cardY, contentWidth, cardH, 4, 4, 'F');
  // Draw card border
  doc.setDrawColor(border[0], border[1], border[2]);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, cardY, contentWidth, cardH, 4, 4, 'S');
  
  // Location details inside card
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text(`${weatherData.name}, ${weatherData.sys.country}`, margin + 6, cardY + 9);
  
  // Active Date & Time
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  doc.text(formattedDate, margin + 6, cardY + 14);
  
  // Coordinates
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(`Coordinates: Lat ${weatherData.coord.lat.toFixed(4)}, Lon ${weatherData.coord.lon.toFixed(4)}`, margin + 6, cardY + 19);

  // Condition Badge Label
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  const condText = `${condMain} (${weatherData.weather[0]?.description})`;
  doc.text(condText.toUpperCase(), margin + 6, cardY + 27);
  
  // High & Low temp
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  doc.text(
    `High: ${Math.round(weatherData.main.temp_max)}°C   Low: ${Math.round(weatherData.main.temp_min)}°C`,
    margin + 6,
    cardY + 32
  );
  
  // Temperature huge text
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(38);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text(`${Math.round(weatherData.main.temp)}°C`, width - margin - 8, cardY + 20, { align: 'right' });
  
  // 3. TECHNICAL METRICS GRID (3x3 grid)
  const gridStartY = 74;
  const cardW = 56;
  const cardHeight = 24;
  const colSpacing = 6;
  const rowSpacing = 6;
  
  const windSpeedKmh = Math.round(weatherData.wind.speed * 3.6);
  
  const metrics = [
    { label: 'FEELS LIKE', value: `${Math.round(weatherData.main.feels_like)}°C`, desc: `Real temp: ${Math.round(weatherData.main.temp)}°C` },
    { label: 'HUMIDITY', value: `${weatherData.main.humidity}%`, desc: weatherData.main.humidity > 75 ? 'Humid & Sticky' : weatherData.main.humidity < 30 ? 'Dry Air' : 'Comfortable' },
    { label: 'WIND VELOCITY', value: `${windSpeedKmh} km/h`, desc: `Bearing: ${weatherData.wind.deg}°` },
    { label: 'UV RADIATION', value: `${uv.value} / 11`, desc: uv.rating },
    { label: 'VISIBILITY', value: `${(weatherData.visibility / 1000).toFixed(1)} km`, desc: weatherData.visibility >= 10000 ? 'Perfect' : 'Reduced' },
    { label: 'AIR PRESSURE', value: `${weatherData.main.pressure} hPa`, desc: weatherData.main.pressure > 1020 ? 'High' : weatherData.main.pressure < 1008 ? 'Low' : 'Normal' },
    { label: 'SUNRISE TIME', value: sunrise, desc: 'Solar Dawn' },
    { label: 'SUNSET TIME', value: sunset, desc: 'Solar Dusk' },
    { label: 'COORDINATES', value: `${weatherData.coord.lat.toFixed(2)}, ${weatherData.coord.lon.toFixed(2)}`, desc: 'Lat, Lon Grid' }
  ];
  
  metrics.forEach((metric, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = margin + col * (cardW + colSpacing);
    const y = gridStartY + row * (cardHeight + rowSpacing);
    
    // Grid box card fill
    doc.setFillColor(white[0], white[1], white[2]);
    doc.roundedRect(x, y, cardW, cardHeight, 2.5, 2.5, 'F');
    // Grid box card border
    doc.setDrawColor(border[0], border[1], border[2]);
    doc.setLineWidth(0.2);
    doc.roundedRect(x, y, cardW, cardHeight, 2.5, 2.5, 'S');
    
    // Metric Label
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.text(metric.label, x + 4, y + 5.5);
    
    // Metric Value
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(metric.value, x + 4, y + 13.5);
    
    // Metric Description
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.text(metric.desc, x + 4, y + 19.5);
  });
  
  // 4. METEOROLOGICAL TRAVEL INSIGHTS SECTION (BOTTOM ACCENTED CARD)
  const summaryStartY = 168;
  const summaryH = 50;
  
  // Left Indigo accent bar
  doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.rect(margin, summaryStartY, 2.5, summaryH, 'F');
  
  // Accent Card background
  doc.setFillColor(cardFill[0], cardFill[1], cardFill[2]);
  doc.rect(margin + 2.5, summaryStartY, contentWidth - 2.5, summaryH, 'F');
  
  // Accent Card border
  doc.setDrawColor(border[0], border[1], border[2]);
  doc.setLineWidth(0.3);
  doc.rect(margin + 2.5, summaryStartY, contentWidth - 2.5, summaryH, 'S');
  
  // Section Title
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.text('AI METEOROLOGICAL TRAVEL INSIGHTS', margin + 6, summaryStartY + 7);
  
  // Wrapped multi-line paragraph
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  const splitText = doc.splitTextToSize(summary, contentWidth - 12);
  doc.text(splitText, margin + 6, summaryStartY + 13.5, { baseline: 'top', lineHeightFactor: 1.35 });
  
  // 5. FOOTER BRANDING
  const footerY = 281;
  doc.setDrawColor(border[0], border[1], border[2]);
  doc.setLineWidth(0.2);
  doc.line(margin, footerY - 5, width - margin, footerY - 5);
  
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  doc.text('Built by Ayyavari Vamshi Krishna', margin, footerY);
  doc.text('PM Accelerator Assessment Project', width - margin, footerY, { align: 'right' });
  
  // Page number
  doc.text('Page 1 of 1', width / 2, footerY, { align: 'center' });
  
  // Save dynamic filename
  const fileName = `weather-report-${weatherData.name.toLowerCase().replace(/\s+/g, '-')}.pdf`;
  doc.save(fileName);
}

/**
 * 2. PREMIUM CLIENT-SIDE MICROSOFT WORD (.DOCX) GENERATION
 */
export async function generateDOCXReport(weatherData: WeatherData) {
  const date = new Date(weatherData.dt * 1000);
  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
  
  const sunrise = formatTime(weatherData.sys.sunrise);
  const sunset = formatTime(weatherData.sys.sunset);
  
  const condMain = weatherData.weather[0]?.main || 'Clear';
  const uv = getSimulatedUV(weatherData.main.temp, condMain);
  const summary = generateWeatherSummary(weatherData, uv.value, uv.rating);
  
  const windSpeedKmh = Math.round(weatherData.wind.speed * 3.6);
  
  // Define a nice professional table structure
  const metricsTable = new Table({
    width: {
      size: 100,
      type: WidthType.PERCENTAGE,
    },
    rows: [
      // Table Header
      new TableRow({
        children: [
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: "METRIC PARAMETER", bold: true, size: 16, color: "FFFFFF", font: "Arial" })] })],
            shading: { fill: "6366F1" },
            margins: { top: 120, bottom: 120, left: 160, right: 160 },
          }),
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: "VALUE", bold: true, size: 16, color: "FFFFFF", font: "Arial" })] })],
            shading: { fill: "6366F1" },
            margins: { top: 120, bottom: 120, left: 160, right: 160 },
          }),
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: "CONTEXT / THRESHOLD", bold: true, size: 16, color: "FFFFFF", font: "Arial" })] })],
            shading: { fill: "6366F1" },
            margins: { top: 120, bottom: 120, left: 160, right: 160 },
          }),
        ],
      }),
      
      // Rows
      ...[
        { p: "City Name", v: weatherData.name, c: "Reporting location" },
        { p: "Country", v: weatherData.sys.country, c: "Nation code" },
        { p: "Current Temperature", v: `${Math.round(weatherData.main.temp)}°C`, c: `High: ${Math.round(weatherData.main.temp_max)}°C, Low: ${Math.round(weatherData.main.temp_min)}°C` },
        { p: "Weather Condition", v: condMain, c: weatherData.weather[0]?.description || "" },
        { p: "Feels Like", v: `${Math.round(weatherData.main.feels_like)}°C`, c: `Real temp comparison` },
        { p: "Humidity", v: `${weatherData.main.humidity}%`, c: weatherData.main.humidity > 75 ? "Humid / Sticky" : weatherData.main.humidity < 30 ? "Dry Air" : "Comfortable" },
        { p: "Wind Speed", v: `${windSpeedKmh} km/h`, c: `Bearing: ${weatherData.wind.deg}°` },
        { p: "Visibility", v: `${(weatherData.visibility / 1000).toFixed(1)} km`, c: weatherData.visibility >= 10000 ? "Perfect clear path" : "Obscured path" },
        { p: "Pressure", v: `${weatherData.main.pressure} hPa`, c: weatherData.main.pressure > 1020 ? "High Pressure System" : "Low Pressure System" },
        { p: "UV Index", v: `${uv.value} / 11`, c: uv.rating },
        { p: "Sunrise", v: sunrise, c: "Solar dawn (standard time)" },
        { p: "Sunset", v: sunset, c: "Solar dusk (standard time)" },
        { p: "Coordinates", v: `Lat: ${weatherData.coord.lat.toFixed(4)}, Lon: ${weatherData.coord.lon.toFixed(4)}`, c: "Global coordinate index" },
        { p: "Date & Time", v: formattedDate, c: "Standard measurement timestamp" },
      ].map((row, idx) => {
        const bgFill = idx % 2 === 0 ? "F8FAFC" : "FFFFFF";
        return new TableRow({
          children: [
            new TableCell({
              children: [new Paragraph({ children: [new TextRun({ text: row.p, bold: true, size: 18, color: "1E293B", font: "Arial" })] })],
              shading: { fill: bgFill },
              margins: { top: 100, bottom: 100, left: 160, right: 160 },
              borders: {
                bottom: { style: BorderStyle.SINGLE, size: 4, color: "E2E8F0" },
                top: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE }
              }
            }),
            new TableCell({
              children: [new Paragraph({ children: [new TextRun({ text: row.v, size: 18, color: "1E293B", font: "Arial" })] })],
              shading: { fill: bgFill },
              margins: { top: 100, bottom: 100, left: 160, right: 160 },
              borders: {
                bottom: { style: BorderStyle.SINGLE, size: 4, color: "E2E8F0" },
                top: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE }
              }
            }),
            new TableCell({
              children: [new Paragraph({ children: [new TextRun({ text: row.c, size: 16, color: "64748B", font: "Arial", italics: true })] })],
              shading: { fill: bgFill },
              margins: { top: 100, bottom: 100, left: 160, right: 160 },
              borders: {
                bottom: { style: BorderStyle.SINGLE, size: 4, color: "E2E8F0" },
                top: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE }
              }
            }),
          ]
        });
      })
    ]
  });

  // Callout Quote Table for AI Meteorological travel insights
  const insightsCalloutTable = new Table({
    width: {
      size: 100,
      type: WidthType.PERCENTAGE,
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            children: [
              new Paragraph({
                spacing: { after: 100 },
                children: [
                  new TextRun({
                    text: "AI METEOROLOGICAL TRAVEL INSIGHTS",
                    bold: true,
                    size: 18,
                    color: "6366F1",
                    font: "Arial"
                  })
                ]
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: summary,
                    size: 18,
                    color: "334155",
                    font: "Arial",
                    italics: true
                  })
                ]
              })
            ],
            shading: { fill: "F8FAFC" },
            margins: { top: 200, bottom: 200, left: 240, right: 240 },
            borders: {
              left: { style: BorderStyle.SINGLE, size: 24, color: "6366F1" }, // Thick left accent bar
              top: { style: BorderStyle.NONE },
              right: { style: BorderStyle.NONE },
              bottom: { style: BorderStyle.NONE }
            }
          })
        ]
      })
    ]
  });

  // Construct Document
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          // Header branding section
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({ text: "Weather Travel Assistant", bold: true, size: 36, color: "1E293B", font: "Arial" }),
            ]
          }),
          new Paragraph({
            spacing: { after: 300 },
            children: [
              new TextRun({ text: "Technical Assessment Submission  |  Built by Ayyavari Vamshi Krishna", bold: true, size: 18, color: "64748B", font: "Arial" }),
            ]
          }),
          
          // Dashboard Title
          new Paragraph({
            spacing: { after: 200 },
            children: [
              new TextRun({ text: `Meteorological Insights Report for ${weatherData.name}, ${weatherData.sys.country}`, bold: true, size: 24, color: "6366F1", font: "Arial" }),
            ]
          }),
          
          // Primary Metrics Table
          metricsTable,
          
          // Subtitle spacer
          new Paragraph({ spacing: { before: 400, after: 150 } }),
          
          // Callout
          insightsCalloutTable,
          
          // Footer signature
          new Paragraph({ spacing: { before: 600 } }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: "PM Accelerator Technical Assessment Deliverable", bold: true, size: 16, color: "94A3B8", font: "Arial" })
            ]
          })
        ]
      }
    ]
  });

  // Pack and Download
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  
  const fileName = `weather-report-${weatherData.name.toLowerCase().replace(/\s+/g, '-')}.docx`;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}
