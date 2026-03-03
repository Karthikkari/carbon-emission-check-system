let calculationResults = null;
document.addEventListener("DOMContentLoaded", () => {

    const twoWheelerCard = document.getElementById("two-wheeler");
    const fourWheelerCard = document.getElementById("four-wheeler");
    const emissionFormSection = document.getElementById("emission-form");
    const vehicleTypeInput = document.getElementById("vehicle-type");
    const vehicleForm = document.getElementById("vehicle-form");

    const resultsSection = document.getElementById("results-section");
    const dailyEmission = document.getElementById("daily-emission");
    const monthlyEmission = document.getElementById("monthly-emission");
    const yearlyEmission = document.getElementById("yearly-emission");
    const oxygenRequired = document.getElementById("oxygen-required");
    const treesRequired = document.getElementById("trees-required");
    const impactDetails = document.getElementById("impact-details");
    const tipsList = document.getElementById("tips-list");

    const startOverBtn = document.getElementById("start-over");
    const saveResultsBtn = document.getElementById("save-results");
    const graphBtn = document.getElementById("Graph");
    // const usr=document.getElementById("usrname");
    const userName = localStorage.getItem('userName');
    if (!userName && !window.location.href.includes('userlogin.html')) {
        // Redirect to login if not logged in
        window.location.href = 'userlogin.html';
        return;
    }
    // --- Vehicle selection click handlers ---
    twoWheelerCard.addEventListener("click", () => {
        vehicleTypeInput.value = "two-wheeler";
        emissionFormSection.classList.remove("hidden");
        resultsSection.classList.add("hidden");
    });

    fourWheelerCard.addEventListener("click", () => {
        vehicleTypeInput.value = "four-wheeler";
        emissionFormSection.classList.remove("hidden");
        resultsSection.classList.add("hidden");
    });

    // --- Form submission handler ---
    vehicleForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const engineCC = parseFloat(document.getElementById("engine-cc").value);
        const distance = parseFloat(document.getElementById("distance").value);
        const vehicleAge = parseInt(document.getElementById("vehicle-age").value);
        const fuelType = document.getElementById("fuel-type").value;

        // Basic CO2 calculation logic (customize as needed)
        let emissionFactor;

        switch (fuelType) {
            case "petrol":
                if(engineCC < 100) {
                    if(vehicleAge < 1) {
                        emissionFactor = 0.12;
                    } else if(vehicleAge >= 2 && vehicleAge <= 6) {
                        emissionFactor = 0.14;
                    } else {
                        emissionFactor = 0.17;
                    }
                } else if(engineCC >= 100 && engineCC <= 500) {
                    if(vehicleAge < 1) {
                        emissionFactor = 0.150;
                    } else if(vehicleAge >= 2 && vehicleAge <= 6) {
                        emissionFactor = 0.170;
                    } else {
                        emissionFactor = 0.200;
                    }
                } else {
                    if(vehicleAge < 1) {
                        emissionFactor = 0.180;
                    } else if(vehicleAge >= 2 && vehicleAge <= 6) {
                        emissionFactor = 0.210;
                    } else {
                        emissionFactor = 0.250;
                    }
                }
                break;
            case "diesel":
                if(engineCC < 100) {
                    if(vehicleAge < 1) {
                        emissionFactor = 0.110;
                    } else if(vehicleAge >= 2 && vehicleAge <= 6) {
                        emissionFactor = 0.130;
                    } else {
                        emissionFactor = 0.160;
                    }
                } else if(engineCC >= 100 && engineCC <= 500) {
                    if(vehicleAge < 1) {
                        emissionFactor = 0.140;
                    } else if(vehicleAge >= 2 && vehicleAge <= 6) {
                        emissionFactor = 0.160;
                    } else {
                        emissionFactor = 0.190;
                    }
                } else {
                    if(vehicleAge < 1) {
                        emissionFactor = 0.170;
                    } else if(vehicleAge >= 2 && vehicleAge <= 6) {
                        emissionFactor = 0.200;
                    } else {
                        emissionFactor = 0.230;
                    }
                }
                break;
            case "cng":
                if(vehicleAge < 1) {
                    emissionFactor = 0.100;
                } else if(vehicleAge >= 2 && vehicleAge <= 6) {
                    emissionFactor = 0.115;
                } else {
                    emissionFactor = 0.130;
                }
                break;
            case "electric":
                emissionFactor = 0.0;
                break;
        }

        const dailyCO2 = (engineCC / 1000) * distance * emissionFactor;
        const monthlyCO2 = dailyCO2 * 30;
        const yearlyCO2 = dailyCO2 * 365;

        const oxygenPerKgCO2 = 2.67; // Approximate
        const oxygenNeeded = yearlyCO2 * oxygenPerKgCO2;

        const treesPerYear = 274; // 1 tree absorbs ~21.77 kg CO2/year
        const treesNeeded = yearlyCO2 / treesPerYear;
        
        // Store complete results for Firebase
        calculationResults = {
            vehicleType: vehicleTypeInput.value,
            engineCC: engineCC,
            distance: distance,
            // vehicleAge: vehicleAge,
            fuelType: fuelType,
            dailyCO2: dailyCO2,
            monthlyCO2: monthlyCO2,
            yearlyCO2: yearlyCO2,
            // oxygenNeeded: oxygenNeeded,
            treesNeeded: Math.ceil(treesNeeded),
            timestamp: new Date().toISOString()
        };

        // Update DOM
        dailyEmission.textContent = dailyCO2.toFixed(2);
        monthlyEmission.textContent = monthlyCO2.toFixed(2);
        yearlyEmission.textContent = yearlyCO2.toFixed(2);
        oxygenRequired.textContent = oxygenNeeded.toFixed(2);
        treesRequired.textContent = Math.ceil(treesNeeded);

        const vehicleEmm = [
            {
                level: "low",
                description: "Your vehicle's emissions are relatively low. However, all fossil fuel use contributes to climate change.",
                effects: [
                    "1) Contributes to global warming but at a lower level",
                    "2) Minimal air quality degradation in your local area",
                    "3) Small contribution to acid rain and smog formation"
                ]
            },
            {
                level: "medium",
                description: "Your vehicle's emissions are average but still contribute significantly to environmental problems.",
                effects: [
                    "1) Notable contribution to greenhouse gas levels",
                    "2) Contributes to reduced air quality in urban areas",
                    "3) Increases acid rain potential and contributes to respiratory issues",
                    "4) Affects biodiversity through habitat change over time"
                ]
            },
            {
                level: "high",
                description: "Your vehicle's emissions are high and have a substantial environmental impact.",
                effects: [
                    "1) Significant contribution to greenhouse gas levels and climate change",
                    "2) Substantial contribution to urban air pollution and smog",
                    "3) Higher levels of harmful particulates affecting respiratory health",
                    "4) Accelerates ocean acidification",
                    "5) Contributes to extreme weather events through climate change"
                ]
            },
            {
                level: "veryHigh",
                description: "Your vehicle's emissions are very high and have a severe environmental impact.",
                effects: [
                    "1) Major contribution to climate change and global warming",
                    "2) Severe local air pollution effects, impacting community health",
                    "3) Significantly increases respiratory and cardiovascular disease risks",
                    "4) Contributes to damage of buildings, monuments and infrastructure",
                    "5) Accelerates biodiversity loss and ecosystem damage",
                    "6) Substantial contribution to ocean acidification and coral reef destruction"
                ]
            }
        ];
        
        let impactLevel = "";
        if(yearlyCO2 < 500) {
            impactLevel = "low";
        } else if(yearlyCO2 >= 500 && yearlyCO2 <= 800) {
            impactLevel = "medium";
        } else if(yearlyCO2 > 800 && yearlyCO2 <= 1000) {
            impactLevel = "high";
        } else {
            impactLevel = "veryHigh";
        }
        
        const impactData = vehicleEmm.find(item => item.level === impactLevel);

        // Build impact details HTML properly
        impactDetails.innerHTML = `
            <p>${impactData.description}</p>
            <br>
            <ul>
                ${impactData.effects.map(effect => `<li>${effect}</li>`).join("")}
            </ul>
        `;
        
        const emissionReductionTips = [
            {
                category: "general",
                tips: [
                    "Maintain your vehicle regularly - proper maintenance ensures optimal fuel efficiency",
                    "Keep tires properly inflated to reduce fuel consumption",
                    "Remove excess weight from your vehicle",
                    "Use air conditioning sparingly as it increases fuel consumption",
                    "Plan routes efficiently to avoid traffic and minimize distance",
                    "Avoid idling for more than 30 seconds"
                ]
            },
            {
                category: "twoWheeler",
                tips: [
                    "Consider upgrading to an electric scooter for daily commuting",
                    "Ensure smooth acceleration and avoid sudden braking",
                    "Follow the recommended fuel type for your engine",
                    "Carpool or use public transport for longer journeys"
                ]
            },
            {
                category: "fourWheeler",
                tips: [
                    "Consider carpooling or ride-sharing to reduce per-person emissions",
                    "Combine errands to reduce the number of trips",
                    "Consider a hybrid or electric vehicle for your next purchase",
                    "Use cruise control on highways to maintain constant speed",
                    "Drive at moderate speeds - fuel efficiency decreases significantly above 80 km/h"
                ]
            },
            {
                category: "high",
                tips: [
                    "Consider using public transportation for daily commuting",
                    "Explore work-from-home options if available",
                    "Use bicycles or walk for short distances",
                    "Consider upgrading to a more fuel-efficient vehicle"
                ]
            }
        ];

        // Clear previous tips
        tipsList.innerHTML = "";

        // Get vehicle type for tips
        const category = vehicleTypeInput.value === "two-wheeler" ? "twoWheeler" : "fourWheeler";

        // Find tips based on category
        const tipsData = emissionReductionTips.find(t => t.category === category);

        if (tipsData) {
            // Add a line break before the list
            tipsList.appendChild(document.createElement("br"));

            // Create and append each tip
            tipsData.tips.forEach(tip => {
                const li = document.createElement("li");
                li.textContent = tip;
                tipsList.appendChild(li);
            });
        } else {
            const li = document.createElement("li");
            li.textContent = "No tips found for this category.";
            tipsList.appendChild(li);
        }
       
        resultsSection.classList.remove("hidden");
        emissionFormSection.classList.add("hidden");
    });

    // --- Start over button ---
    startOverBtn.addEventListener("click", () => {
        resultsSection.classList.add("hidden");
        emissionFormSection.classList.add("hidden");
        vehicleForm.reset();
        vehicleTypeInput.value = "";
    });
    
    // --- Save results button ---
    if (saveResultsBtn) {
        saveResultsBtn.addEventListener("click", saveDataToFirebase);
    }
    
});

function saveDataToFirebase() {
    // Check if results exist
    if (!calculationResults) {
        alert('No results to save!');
        return;
    }
    
    // Check if Firebase is available
    if (!window.db) {
        alert('Database connection not available');
        return;
    }
    
    // Generate a unique ID using timestamp
    const userName = localStorage.getItem('userName') || 'Anonymous User';
    
    // Generate a unique ID using timestamp
    const uniqueId = `${new Date().getTime()}`;
    
    // Save to Firebase under the user's name
    window.db.ref(`users/${userName}/${uniqueId}`).set(calculationResults)
        .then(() => {
            alert('Results saved to database successfully!');
        })
        .catch((error) => {
            alert('Error saving to database: ' + error.message);
            console.error('Firebase save error: ', error);
        });
}
// function saveDataToFirebase() {
//     if (!calculationResults) {
//         alert('No results to save!');
//         return;
//     }
    
//     if (!window.db) {
//         alert('Database connection not available');
//         return;
//     }
    
//     const userName = localStorage.getItem('userName') || 'Anonymous User';
    
//     // Add a timestamp if not already present
//     if (!calculationResults.timestamp) {
//         calculationResults.timestamp = new Date().toISOString();
//     }
    
//     window.db.ref(`users/${userName}`).set(calculationResults)
//         .then(() => {
//             alert('Results saved to database successfully!');
//         })
//         .catch((error) => {
//             alert('Error saving to database: ' + error.message);
//             console.error('Firebase save error: ', error);
//         });
// }