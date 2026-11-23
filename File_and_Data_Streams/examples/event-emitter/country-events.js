const axios = require('axios');
const EventEmitter = require('events');

const countryAPI = new EventEmitter();

countryAPI.fetchData = async function () {
  try {
    const response = await axios.get('https://restcountries.com/v3.1/all');
    countryAPI.emit('data', response.data);
  } catch (error) {
    countryAPI.emit('error', error);
  }
};

countryAPI.on('data', countries => console.log('Fetched Countries:', countries));
countryAPI.on('error', error => console.error('Error Fetching Data:', error.message));
countryAPI.fetchData();
