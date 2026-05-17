// Change this in development to false, or set REACT_APP_PRODUCTION=true for real prod.
const IS_PROD = process.env.REACT_APP_PRODUCTION === "true";
const server = IS_PROD ?
    "https://apnacollegebackend.onrender.com" :
    "http://localhost:5000";

export default server;