require("dotenv").config();
const express=require("express");
const app=express();

const PORT=8080;

const getToken=require("./services/authorize.js");
const getDepots=require("./services/depotservice.js");
const getVehicles=require("./services/vehicleservice.js");

const logger=require("./middleware/logger.js");

app.use(express.json());

app.use(logger);


app.get("/depots", async (req, res) => {
  try {
    const token = await getToken();
    const depots = await getDepots(token);
    res.json(depots);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

app.get("/vehicles", async (req, res) => {
  try {
    const token = await getToken();
    const vehicles = await getVehicles(token);
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});


app.listen(PORT,()=>{
    console.log("server is listening at 8080");
});

